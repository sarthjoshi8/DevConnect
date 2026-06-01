const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, select: false },
  googleId: String,
  avatar: { type: String, default: '' },
  bio: { type: String, maxlength: 300 },
  title: String,
  location: String,
  githubUsername: String,
  skills: [{ type: String }],
  connections: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  pendingRequests: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  website: String,
  linkedIn: String,
}, { timestamps: true });

userSchema.index({ skills: 1 });
userSchema.index({ name: 'text', bio: 'text', skills: 'text' });

module.exports = mongoose.model('User', userSchema);
