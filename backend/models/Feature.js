const mongoose = require('mongoose');

const featureSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    default: '',
    trim: true,
  },
  priority: {
    type: String,
    enum: ['Must Have', 'Should Have', 'Could Have', "Won't Have"],
    default: 'Must Have',
  },
  status: {
    type: String,
    enum: ['To Do', 'In Progress', 'Done'],
    default: 'To Do',
  },
  estimatedTime: {
    type: String,
    default: '2 days',
  },
  dependencies: {
    type: String,
    default: 'None',
  }
}, { timestamps: true });

module.exports = mongoose.model('Feature', featureSchema);
