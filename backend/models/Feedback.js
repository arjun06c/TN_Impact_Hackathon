const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  user: {
    type: String,
    default: 'Anonymous',
    trim: true,
  },
  message: {
    type: String,
    required: true,
    trim: true,
  },
  suggestion: {
    type: String,
    default: '',
    trim: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Feedback', feedbackSchema);
