const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const Artist = require('../models/Artist');
const Artwork = require('../models/Artwork');
const auth = require('../middleware/auth');

const { sendArtistProfileCreatedEmail } = require('../services/emailService');

router.post('/profile', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('bio').notEmpty().withMessage('Bio is required'),
  body('portfolio').notEmpty().withMessage('Portfolio is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, bio, portfolio, social_media_links, profile_picture } = req.body;

    const existingArtist = await Artist.findOne({ email });
    if (existingArtist) {
      return res.status(400).json({ message: 'Artist already exists with this email' });
    }

    const artist = new Artist({
      name,
      email,
      password,
      bio,
      portfolio,
      social_media_links: social_media_links || [],
      profile_picture: profile_picture || ''
    });

    await artist.save();
    await sendArtistProfileCreatedEmail(email, name);

    const token = jwt.sign(
      { id: artist._id, role: artist.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.status(201).json({ 
      message: 'Artist profile created successfully',
      token,
      artist: {
        id: artist._id,
        name: artist.name,
        email: artist.email,
        role: artist.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.post('/login', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const artist = await Artist.findOne({ email });
    if (!artist) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await artist.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: artist._id, role: artist.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.json({ 
      token,
      user: {
        id: artist._id,
        name: artist.name,
        email: artist.email,
        role: artist.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.get('/inventory', auth, async (req, res) => {
  try {
    if (req.user.role !== 'artist') {
      return res.status(403).json({ message: 'Access denied. Artists only.' });
    }

    const artworks = await Artwork.find({ artist: req.user._id });

    res.json({ artworks });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.get('/profile/:id', auth, async (req, res) => {
  try {
    const artist = await Artist.findById(req.params.id).select('-password');

    if (!artist) {
      return res.status(404).json({ message: 'Artist not found' });
    }

    if (req.user._id.toString() !== req.params.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this profile' });
    }

    res.json({ artist });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});
module.exports = router;