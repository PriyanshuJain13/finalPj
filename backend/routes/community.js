const express = require('express');
const router = express.Router();
const Connection = require('../models/Connection');
const User = require('../models/User');
const Artist = require('../models/Artist');
const auth = require('../middleware/auth');

router.get('/users', auth, async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.user._id } }).select('name email role');
    const artists = await Artist.find({ _id: { $ne: req.user._id } }).select('name email role bio');

    const allUsers = [
      ...users.map(u => ({ ...u.toObject(), userType: 'User' })),
      ...artists.map(a => ({ ...a.toObject(), userType: 'Artist' }))
    ];

    res.json({ users: allUsers });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { user_id } = req.body;

    if (!user_id) {
      return res.status(400).json({ message: 'User ID is required' });
    }

    if (user_id === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot connect with yourself' });
    }

    const existingConnection = await Connection.findOne({
      $or: [
        { requester: req.user._id, recipient: user_id },
        { requester: user_id, recipient: req.user._id }
      ]
    });

    if (existingConnection) {
      return res.status(400).json({ message: 'Connection already exists' });
    }

    let recipientModel = 'User';
    let recipient = await User.findById(user_id);
    
    if (!recipient) {
      recipient = await Artist.findById(user_id);
      recipientModel = 'Artist';
    }

    if (!recipient) {
      return res.status(404).json({ message: 'User not found' });
    }

    const connection = new Connection({
      requester: req.user._id,
      requesterModel: req.user.role === 'artist' ? 'Artist' : 'User',
      recipient: user_id,
      recipientModel: recipientModel,
      status: 'accepted'
    });

    await connection.save();

    res.status(201).json({ message: 'Connection request sent successfully', connection });
  } catch (error) {
    console.error('Connect error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const connections = await Connection.find({
      $or: [
        { requester: req.user._id },
        { recipient: req.user._id }
      ]
    });

    const populatedConnections = await Promise.all(
      connections.map(async (conn) => {
        let requesterData = null;
        let recipientData = null;

        if (conn.requesterModel === 'Artist') {
          requesterData = await Artist.findById(conn.requester).select('name email role');
        } else {
          requesterData = await User.findById(conn.requester).select('name email role');
        }

        if (conn.recipientModel === 'Artist') {
          recipientData = await Artist.findById(conn.recipient).select('name email role');
        } else {
          recipientData = await User.findById(conn.recipient).select('name email role');
        }

        return {
          _id: conn._id,
          requester: requesterData,
          recipient: recipientData,
          status: conn.status,
          createdAt: conn.createdAt
        };
      })
    );

    res.json({ connections: populatedConnections });
  } catch (error) {
    console.error('Get connections error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;