const express = require('express');
const { generateGroupRecommendations } = require('../utils/recommendations');

function validateGroupPayload(payload = {}) {
  const errors = [];
  if (!payload.name) errors.push('name is required');
  if (!payload.city) errors.push('city is required');
  if (!payload.country) errors.push('country is required');
  if (!payload.creatorId) errors.push('creatorId is required');
  return errors;
}

function validateRankingPayload(payload = {}) {
  const errors = [];
  if (!payload.groupId) errors.push('groupId is required');
  if (!payload.userId) errors.push('userId is required');
  if (!payload.restaurantId) errors.push('restaurantId is required');
  ['cuisineScore', 'priceScore', 'locationScore'].forEach((field) => {
    const value = payload[field];
    if (value === undefined || value === null) {
      errors.push(`${field} is required`);
    } else if (typeof value !== 'number' || value < 1 || value > 5) {
      errors.push(`${field} must be a number between 1 and 5`);
    }
  });
  return errors;
}

function formatGroup(store, group) {
  const members = group.memberIds
    .map((memberId) => store.getUserById(memberId))
    .filter(Boolean);
  const leaderboard = store.getGroupLeaderboard(group.id).slice(0, 3);

  return {
    ...group,
    memberCount: members.length,
    members,
    topRestaurants: leaderboard
  };
}

function createGroupRouter(store) {
  const router = express.Router();

  router.get('/', (req, res) => {
    const groups = store.getGroups().map((group) => formatGroup(store, group));
    res.json({ groups });
  });

  router.get('/:id', (req, res) => {
    const group = store.getGroupById(req.params.id);
    if (!group) {
      return res.status(404).json({ error: 'Group not found' });
    }

    const leaderboard = store.getGroupLeaderboard(group.id);
    const recommendations = generateGroupRecommendations(store, group.id);

    res.json({
      group: formatGroup(store, group),
      leaderboard,
      recommendations: recommendations?.recommendations || null
    });
  });

  router.post('/', (req, res) => {
    const errors = validateGroupPayload(req.body);
    if (errors.length) {
      return res.status(422).json({ error: 'Invalid group payload', details: errors });
    }

    const group = store.addGroup(req.body);
    res.status(201).json({ group: formatGroup(store, group) });
  });

  router.post('/:id/members', (req, res) => {
    const { userId } = req.body;
    if (!userId) {
      return res.status(422).json({ error: 'userId is required' });
    }

    const group = store.addMemberToGroup(req.params.id, userId);
    if (!group) {
      return res.status(404).json({ error: 'Group or user not found' });
    }

    res.json({ group: formatGroup(store, group) });
  });

  router.delete('/:id/members/:userId', (req, res) => {
    const group = store.removeMemberFromGroup(req.params.id, req.params.userId);
    if (!group) {
      return res.status(404).json({ error: 'Group not found' });
    }

    res.json({ group: formatGroup(store, group) });
  });

  router.get('/:id/leaderboard', (req, res) => {
    const group = store.getGroupById(req.params.id);
    if (!group) {
      return res.status(404).json({ error: 'Group not found' });
    }

    res.json({ leaderboard: store.getGroupLeaderboard(group.id) });
  });

  router.post('/:id/rankings', (req, res) => {
    const payload = { ...req.body, groupId: req.params.id };
    const errors = validateRankingPayload(payload);
    if (errors.length) {
      return res.status(422).json({ error: 'Invalid ranking payload', details: errors });
    }

    const ranking = store.addRanking(payload);
    if (!ranking) {
      return res.status(400).json({ error: 'Unable to record ranking. Ensure the user and restaurant exist and the user belongs to the group.' });
    }

    res.status(201).json({ ranking });
  });

  router.delete('/:id/rankings/:rankingId', (req, res) => {
    const success = store.removeRanking(req.params.rankingId);
    if (!success) {
      return res.status(404).json({ error: 'Ranking not found' });
    }

    res.status(204).send();
  });

  router.get('/:id/recommendations', (req, res) => {
    const recommendations = generateGroupRecommendations(store, req.params.id);
    if (!recommendations) {
      return res.status(404).json({ error: 'Group not found' });
    }

    res.json(recommendations);
  });

  return router;
}

module.exports = {
  createGroupRouter
};
