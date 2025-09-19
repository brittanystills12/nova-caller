const express = require('express');
const path = require('path');
const { createDataStore } = require('./src/data/store');
const { simpleCors } = require('./src/middleware/cors');
const { createUserRouter } = require('./src/routes/users');
const { createRestaurantRouter } = require('./src/routes/restaurants');
const { createGroupRouter } = require('./src/routes/groups');

const PORT = process.env.PORT || 3000;

const app = express();
const dataStore = createDataStore();

app.use(simpleCors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/users', createUserRouter(dataStore));
app.use('/api/restaurants', createRestaurantRouter(dataStore));
app.use('/api/groups', createGroupRouter(dataStore));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error('Unexpected server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`TasteBuds API server running on port ${PORT}`);
});
