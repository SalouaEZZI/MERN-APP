const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  email: { type: String, required: true, unique: true }
}, {
  timestamps: true // Crée createdAt et updatedAt automatiquement
});

module.exports = mongoose.model('User', userSchema);
