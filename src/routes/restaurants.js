const express = require('express');

function validateRestaurantPayload(payload = {}) {
  const errors = [];
  if (!payload.name) errors.push('name is required');
  if (!payload.cuisineType) errors.push('cuisineType is required');
  if (!payload.city) errors.push('city is required');
  if (!payload.country) errors.push('country is required');
  if (!payload.priceTier) errors.push('priceTier is required');
  return errors;
}

function formatRestaurant(store, restaurant) {
  const rankings = store.getRankingsForRestaurant(restaurant.id);
  const votes = rankings.length;
  const totalScore = rankings.reduce(
    (acc, ranking) => acc + (ranking.cuisineScore + ranking.priceScore + ranking.locationScore) / 3,
    0
  );
  const averageScore = votes ? Number((totalScore / votes).toFixed(2)) : null;

  return {
    ...restaurant,
    stats: {
      votes,
      averageScore
    }
  };
}

function createRestaurantRouter(store) {
  const router = express.Router();

  router.get('/', (req, res) => {
    const { city, country, cuisine, priceTier, search } = req.query;
    const restaurants = store.getRestaurants({ city, country, cuisine, priceTier, search }).map((restaurant) =>
      formatRestaurant(store, restaurant)
    );
    res.json({ restaurants });
  });

  router.get('/:id', (req, res) => {
    const restaurant = store.getRestaurantById(req.params.id);
    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    res.json({ restaurant: formatRestaurant(store, restaurant), rankings: store.getRankingsForRestaurant(req.params.id) });
  });

  router.post('/', (req, res) => {
    const errors = validateRestaurantPayload(req.body);
    if (errors.length) {
      return res.status(422).json({ error: 'Invalid restaurant payload', details: errors });
    }

    const restaurant = store.addRestaurant(req.body);
    res.status(201).json({ restaurant: formatRestaurant(store, restaurant) });
  });

  return router;
}

module.exports = {
  createRestaurantRouter
};
