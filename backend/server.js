require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const artistRoutes = require('./routes/artists');
const artworkRoutes = require('./routes/artworks');
const communityRoutes = require('./routes/community');

const app = express();

connectDB();

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Arthub API' });
});

app.get('/api/v1', (req, res) => {
  res.json({ 
    message: 'Arthub API v1', 
    status: 'running',
    endpoints: {
      auth: '/api/v1/auth',
      artists: '/api/v1/artists',
      artworks: '/api/v1/artworks',
      community: '/api/v1/community'
    }
  });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/artists', artistRoutes);
app.use('/api/v1/artworks', artworkRoutes);
app.use('/api/v1/community', communityRoutes);

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    message: 'Internal server error', 
    error: err.message 
  });
});

app.use((req, res) => {
  res.status(404).json({ 
    message: 'Route not found',
    path: req.url
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api/v1`);
  console.log('\nAvailable routes:');
  console.log(`  GET  http://localhost:${PORT}/`);
  console.log(`  GET  http://localhost:${PORT}/api/v1`);
  console.log(`  POST http://localhost:${PORT}/api/v1/auth/signup`);
  console.log(`  POST http://localhost:${PORT}/api/v1/auth/login`);
  console.log(`  POST http://localhost:${PORT}/api/v1/artists/profile`);
  console.log(`  GET  http://localhost:${PORT}/api/v1/artworks/search`);
});