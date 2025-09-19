const PRICE_ORDER = ['casual', 'midrange', 'premium', 'luxury'];

function priceIndex(value) {
  const index = PRICE_ORDER.indexOf(value);
  return index === -1 ? PRICE_ORDER.indexOf('midrange') : index;
}

function normalizeScore(score, min = 1, max = 5) {
  return Number(Math.min(max, Math.max(min, score)).toFixed(2));
}

function matchCuisine(preferences = [], cuisineType = '') {
  const normalizedCuisine = cuisineType.toLowerCase();
  return preferences.some((pref) => normalizedCuisine.includes(pref.toLowerCase()));
}

function computeCuisineAffinity(rankings = [], restaurants) {
  const cuisineScores = new Map();

  rankings.forEach((ranking) => {
    const restaurant = restaurants.find((item) => item.id === ranking.restaurantId);
    if (!restaurant) {
      return;
    }

    const key = restaurant.cuisineType;
    const entry = cuisineScores.get(key) || { total: 0, votes: 0 };
    entry.total += ranking.cuisineScore;
    entry.votes += 1;
    cuisineScores.set(key, entry);
  });

  const averages = new Map();
  cuisineScores.forEach((value, key) => {
    averages.set(key, value.total / value.votes);
  });

  return averages;
}

function predictGroupAffinity(restaurant, members, rankings, restaurants) {
  if (!members.length) {
    return 0;
  }

  const cuisineAverages = computeCuisineAffinity(rankings, restaurants);
  const cuisineBoost = cuisineAverages.get(restaurant.cuisineType) || 3;

  const aggregateScore = members.reduce((total, member) => {
    let score = 3; // baseline

    if (matchCuisine(member.favoriteCuisines || [], restaurant.cuisineType)) {
      score += 1.4;
    } else if (restaurant.tags?.some((tag) => matchCuisine(member.favoriteCuisines || [], tag))) {
      score += 0.7;
    }

    const preferredIndex = priceIndex(member.pricePreference || 'midrange');
    const restaurantIndex = priceIndex(restaurant.priceTier);
    const priceDelta = Math.abs(preferredIndex - restaurantIndex);

    if (priceDelta === 0) {
      score += 1;
    } else if (priceDelta === 1) {
      score += 0.25;
    } else {
      score -= 0.5 * priceDelta;
    }

    if (member.location && restaurant.city && member.location.toLowerCase().includes(restaurant.city.toLowerCase())) {
      score += 0.3;
    }

    const cuisineDifference = cuisineBoost - 3;
    score += cuisineDifference * 0.4;

    return total + normalizeScore(score);
  }, 0);

  return normalizeScore(aggregateScore / members.length);
}

function buildRecommendation(restaurant, reason, stats = {}) {
  if (!restaurant) {
    return null;
  }

  return {
    restaurant,
    reason,
    stats
  };
}

function generateGroupRecommendations(store, groupId) {
  const group = store.getGroupById(groupId);
  if (!group) {
    return null;
  }

  const members = group.memberIds
    .map((memberId) => store.getUserById(memberId))
    .filter(Boolean);

  const rankings = store.getRankingsForGroup(groupId);
  const leaderboard = store.getGroupLeaderboard(groupId);
  const visitedRestaurantIds = new Set(rankings.map((ranking) => ranking.restaurantId));
  const allRestaurants = store.getRestaurants();

  const localRestaurants = store.getRestaurants({ city: group.city, country: group.country });
  const unvisitedLocal = localRestaurants.filter((restaurant) => !visitedRestaurantIds.has(restaurant.id));

  const scoredUnvisited = unvisitedLocal.map((restaurant) => {
    const predictedScore = predictGroupAffinity(restaurant, members, rankings, allRestaurants);
    return {
      restaurant,
      predictedScore
    };
  });

  scoredUnvisited.sort((a, b) => b.predictedScore - a.predictedScore || new Date(b.restaurant.createdAt) - new Date(a.restaurant.createdAt));

  const newExperienceCandidate = scoredUnvisited[0];

  const stapleCandidate = leaderboard.find((entry) => {
    const coverage = members.length ? entry.votes / members.length : 0;
    return coverage >= 0.66 && entry.averageScore >= 4;
  });

  const trustedPickCandidate = leaderboard.find((entry) => {
    const coverage = members.length ? entry.votes / members.length : 0;
    return coverage < 0.66 && entry.averageScore >= 4;
  });

  const backupRecommendations = leaderboard.filter((entry) => entry.averageScore >= 4).slice(0, 3);

  return {
    group,
    members,
    leaderboard,
    recommendations: {
      newExperience: newExperienceCandidate
        ? buildRecommendation(newExperienceCandidate.restaurant, 'Nobody in the group has visited yet, but it aligns with your collective preferences.', {
            predictedScore: newExperienceCandidate.predictedScore
          })
        : null,
      staple: stapleCandidate
        ? buildRecommendation(stapleCandidate.restaurant, 'A consistent group favorite with high scores from most members.', {
            averageScore: stapleCandidate.averageScore,
            votes: stapleCandidate.votes
          })
        : null,
      trustedPick: trustedPickCandidate
        ? buildRecommendation(trustedPickCandidate.restaurant, 'A spot beloved by a few members that the AI predicts the rest will enjoy.', {
            averageScore: trustedPickCandidate.averageScore,
            votes: trustedPickCandidate.votes
          })
        : null,
      backup: backupRecommendations.map((entry) =>
        buildRecommendation(entry.restaurant, 'High-performing option based on recent group ratings.', {
          averageScore: entry.averageScore,
          votes: entry.votes
        })
      )
    }
  };
}

module.exports = {
  generateGroupRecommendations,
  predictGroupAffinity
};
