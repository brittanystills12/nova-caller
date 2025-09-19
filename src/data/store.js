const fs = require('fs');
const path = require('path');
const { randomUUID } = require('crypto');
const seedData = require('./seed-data');

const STORAGE_PATH = path.join(__dirname, 'storage.json');

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

class DataStore {
  constructor() {
    this.storagePath = STORAGE_PATH;
    this.data = this._load();
  }

  _load() {
    if (fs.existsSync(this.storagePath)) {
      try {
        const file = fs.readFileSync(this.storagePath, 'utf-8');
        const parsed = JSON.parse(file);
        return {
          users: parsed.users || deepClone(seedData.users),
          restaurants: parsed.restaurants || deepClone(seedData.restaurants),
          groups: parsed.groups || deepClone(seedData.groups),
          rankings: parsed.rankings || deepClone(seedData.rankings)
        };
      } catch (error) {
        console.warn('Failed to parse storage file. Falling back to seed data.', error);
      }
    }

    const seeded = {
      users: deepClone(seedData.users),
      restaurants: deepClone(seedData.restaurants),
      groups: deepClone(seedData.groups),
      rankings: deepClone(seedData.rankings)
    };
    this._persist(seeded);
    return seeded;
  }

  _persist(data = this.data) {
    fs.writeFileSync(this.storagePath, JSON.stringify(data, null, 2), 'utf-8');
  }

  _set(data) {
    this.data = data;
    this._persist();
  }

  _findIndex(collection, id) {
    return collection.findIndex((item) => item.id === id);
  }

  getUsers() {
    return deepClone(this.data.users);
  }

  getUserById(id) {
    return deepClone(this.data.users.find((user) => user.id === id) || null);
  }

  addUser(payload) {
    const id = `u-${randomUUID()}`;
    const user = {
      id,
      name: payload.name,
      username: payload.username,
      email: payload.email,
      location: payload.location || null,
      favoriteCuisines: payload.favoriteCuisines || [],
      pricePreference: payload.pricePreference || 'midrange',
      bio: payload.bio || '',
      following: [],
      createdAt: new Date().toISOString()
    };

    this.data.users.push(user);
    this._persist();
    return deepClone(user);
  }

  updateUser(id, updates) {
    const index = this._findIndex(this.data.users, id);
    if (index === -1) {
      return null;
    }

    const existing = this.data.users[index];
    const updated = {
      ...existing,
      ...deepClone(updates),
      id: existing.id,
      following: updates.following ? Array.from(new Set(updates.following)) : existing.following,
      favoriteCuisines: updates.favoriteCuisines || existing.favoriteCuisines
    };

    this.data.users[index] = updated;
    this._persist();
    return deepClone(updated);
  }

  followUser(userId, targetUserId) {
    const userIdx = this._findIndex(this.data.users, userId);
    const targetExists = this.data.users.some((user) => user.id === targetUserId);
    if (userIdx === -1 || !targetExists || userId === targetUserId) {
      return null;
    }

    const following = new Set(this.data.users[userIdx].following || []);
    following.add(targetUserId);
    this.data.users[userIdx].following = Array.from(following);
    this._persist();
    return deepClone(this.data.users[userIdx]);
  }

  unfollowUser(userId, targetUserId) {
    const userIdx = this._findIndex(this.data.users, userId);
    if (userIdx === -1) {
      return null;
    }

    this.data.users[userIdx].following = (this.data.users[userIdx].following || []).filter(
      (id) => id !== targetUserId
    );
    this._persist();
    return deepClone(this.data.users[userIdx]);
  }

  getRestaurants(filters = {}) {
    const { city, country, cuisine, priceTier, search } = filters;
    return this.data.restaurants
      .filter((restaurant) => {
        if (city && restaurant.city.toLowerCase() !== city.toLowerCase()) {
          return false;
        }
        if (country && restaurant.country.toLowerCase() !== country.toLowerCase()) {
          return false;
        }
        if (cuisine && restaurant.cuisineType.toLowerCase() !== cuisine.toLowerCase()) {
          return false;
        }
        if (priceTier && restaurant.priceTier !== priceTier) {
          return false;
        }
        if (search) {
          const haystack = `${restaurant.name} ${restaurant.description} ${restaurant.tags.join(' ')}`.toLowerCase();
          if (!haystack.includes(search.toLowerCase())) {
            return false;
          }
        }
        return true;
      })
      .map((restaurant) => deepClone(restaurant));
  }

  getRestaurantById(id) {
    return deepClone(this.data.restaurants.find((restaurant) => restaurant.id === id) || null);
  }

  addRestaurant(payload) {
    const id = `r-${randomUUID()}`;
    const restaurant = {
      id,
      name: payload.name,
      cuisineType: payload.cuisineType,
      city: payload.city,
      country: payload.country,
      priceTier: payload.priceTier,
      averageSpend: payload.averageSpend || null,
      imageUrl: payload.imageUrl || null,
      tags: payload.tags || [],
      description: payload.description || '',
      createdAt: new Date().toISOString()
    };

    this.data.restaurants.push(restaurant);
    this._persist();
    return deepClone(restaurant);
  }

  getGroups() {
    return deepClone(this.data.groups);
  }

  getGroupById(id) {
    return deepClone(this.data.groups.find((group) => group.id === id) || null);
  }

  addGroup(payload) {
    const id = `g-${randomUUID()}`;
    const members = Array.from(new Set([payload.creatorId, ...(payload.memberIds || [])].filter(Boolean)));
    const group = {
      id,
      name: payload.name,
      description: payload.description || '',
      city: payload.city,
      country: payload.country,
      creatorId: payload.creatorId,
      memberIds: members,
      createdAt: new Date().toISOString()
    };

    this.data.groups.push(group);
    this._persist();
    return deepClone(group);
  }

  addMemberToGroup(groupId, userId) {
    const groupIdx = this._findIndex(this.data.groups, groupId);
    const userExists = this.data.users.some((user) => user.id === userId);
    if (groupIdx === -1 || !userExists) {
      return null;
    }

    const members = new Set(this.data.groups[groupIdx].memberIds || []);
    members.add(userId);
    this.data.groups[groupIdx].memberIds = Array.from(members);
    this._persist();
    return deepClone(this.data.groups[groupIdx]);
  }

  removeMemberFromGroup(groupId, userId) {
    const groupIdx = this._findIndex(this.data.groups, groupId);
    if (groupIdx === -1) {
      return null;
    }

    this.data.groups[groupIdx].memberIds = (this.data.groups[groupIdx].memberIds || []).filter(
      (id) => id !== userId
    );
    this._persist();
    return deepClone(this.data.groups[groupIdx]);
  }

  getRankingsForGroup(groupId) {
    return this.data.rankings
      .filter((ranking) => ranking.groupId === groupId)
      .map((ranking) => deepClone(ranking));
  }

  getRankingsForRestaurant(restaurantId) {
    return this.data.rankings
      .filter((ranking) => ranking.restaurantId === restaurantId)
      .map((ranking) => deepClone(ranking));
  }

  addRanking(payload) {
    const { groupId, userId, restaurantId } = payload;
    const group = this.data.groups.find((item) => item.id === groupId);
    const user = this.data.users.find((item) => item.id === userId);
    const restaurant = this.data.restaurants.find((item) => item.id === restaurantId);

    if (!group || !user || !restaurant) {
      return null;
    }

    if (!group.memberIds.includes(userId)) {
      return null;
    }

    const id = `rank-${randomUUID()}`;
    const ranking = {
      id,
      groupId,
      userId,
      restaurantId,
      cuisineScore: payload.cuisineScore,
      priceScore: payload.priceScore,
      locationScore: payload.locationScore,
      comment: payload.comment || '',
      visitDate: payload.visitDate || null,
      createdAt: new Date().toISOString()
    };

    this.data.rankings.push(ranking);
    this._persist();
    return deepClone(ranking);
  }

  removeRanking(rankingId) {
    const idx = this._findIndex(this.data.rankings, rankingId);
    if (idx === -1) {
      return false;
    }

    this.data.rankings.splice(idx, 1);
    this._persist();
    return true;
  }

  getGroupLeaderboard(groupId) {
    const rankings = this.getRankingsForGroup(groupId);
    const tally = new Map();

    rankings.forEach((ranking) => {
      const current = tally.get(ranking.restaurantId) || {
        restaurantId: ranking.restaurantId,
        totalScore: 0,
        votes: 0,
        cuisineScore: 0,
        priceScore: 0,
        locationScore: 0
      };

      current.totalScore += (ranking.cuisineScore + ranking.priceScore + ranking.locationScore) / 3;
      current.cuisineScore += ranking.cuisineScore;
      current.priceScore += ranking.priceScore;
      current.locationScore += ranking.locationScore;
      current.votes += 1;
      tally.set(ranking.restaurantId, current);
    });

    const leaderboard = Array.from(tally.values())
      .map((entry) => {
        const restaurant = this.getRestaurantById(entry.restaurantId);
        return {
          restaurant,
          averageScore: entry.votes ? Number((entry.totalScore / entry.votes).toFixed(2)) : 0,
          cuisineAverage: entry.votes ? Number((entry.cuisineScore / entry.votes).toFixed(2)) : 0,
          priceAverage: entry.votes ? Number((entry.priceScore / entry.votes).toFixed(2)) : 0,
          locationAverage: entry.votes ? Number((entry.locationScore / entry.votes).toFixed(2)) : 0,
          votes: entry.votes
        };
      })
      .sort((a, b) => b.averageScore - a.averageScore);

    return leaderboard;
  }
}

function createDataStore() {
  return new DataStore();
}

module.exports = {
  createDataStore
};
