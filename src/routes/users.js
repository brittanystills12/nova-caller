const express = require('express');

function validateUserPayload(payload = {}) {
  const errors = [];
  if (!payload.name) errors.push('name is required');
  if (!payload.username) errors.push('username is required');
  if (!payload.email) errors.push('email is required');
  return errors;
}

function createUserRouter(store) {
  const router = express.Router();

  router.get('/', (req, res) => {
    const users = store.getUsers();
    res.json({ users });
  });

  router.get('/:id', (req, res) => {
    const user = store.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user });
  });

  router.post('/', (req, res) => {
    const errors = validateUserPayload(req.body);
    if (errors.length) {
      return res.status(422).json({ error: 'Invalid user payload', details: errors });
    }

    const user = store.addUser(req.body);
    res.status(201).json({ user });
  });

  router.patch('/:id', (req, res) => {
    const user = store.updateUser(req.params.id, req.body);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  });

  router.post('/:id/follow', (req, res) => {
    const { targetUserId } = req.body;
    if (!targetUserId) {
      return res.status(422).json({ error: 'targetUserId is required' });
    }

    const user = store.followUser(req.params.id, targetUserId);
    if (!user) {
      return res.status(404).json({ error: 'User or target user not found' });
    }

    res.json({ user });
  });

  router.delete('/:id/follow/:targetUserId', (req, res) => {
    const user = store.unfollowUser(req.params.id, req.params.targetUserId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  });

  return router;
}

module.exports = {
  createUserRouter
};
