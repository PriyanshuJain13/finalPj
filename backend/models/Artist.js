const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const artistSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  bio: {
    type: String,
    default: ''
  },
  portfolio: {
    type: String,
    default: ''
  },
  social_media_links: [{
    type: String
  }],
  profile_picture: {
    type: String,
    default: ''
  },
  role: {
    type: String,
    default: 'artist'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

artistSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

artistSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('Artist', artistSchema);