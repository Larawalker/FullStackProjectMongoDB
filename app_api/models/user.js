const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  name: {
    type: String,
    required: true
  },
  hash: {
    type: String,
    required: true
  }
});

// Helper to set password
userSchema.methods.setPassword = async function (password) {
  const salt = await bcrypt.genSalt(10);
  this.hash = await bcrypt.hash(password, salt);
};

// Helper to validate password
userSchema.methods.validatePassword = function (password) {
  return bcrypt.compare(password, this.hash);
};

mongoose.model('User', userSchema);
