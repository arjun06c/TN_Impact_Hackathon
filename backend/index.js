const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const Feature = require('./models/Feature');
const Feedback = require('./models/Feedback');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ─── Mock Data Fallback ───────────────────────────────────────────────────────
let mockFeatures = [
  { _id: '1', name: 'User Authentication', description: 'Basic login/signup functionality', priority: 'Must Have', status: 'In Progress', estimatedTime: '3 days', dependencies: 'Database Setup' },
  { _id: '2', name: 'Project Dashboard', description: 'Main view for project management', priority: 'Must Have', status: 'To Do', estimatedTime: '5 days', dependencies: 'Auth, API' },
  { _id: '3', name: 'Payment Integration', description: 'Stripe or PayPal integration', priority: 'Should Have', status: 'To Do', estimatedTime: '4 days', dependencies: 'User Account' },
  { _id: '4', name: 'Dark Mode', description: 'Aesthetics and user preference', priority: 'Could Have', status: 'Done', estimatedTime: '1 day', dependencies: 'None' },
  { _id: '5', name: 'AI Assistant', description: 'Smart suggestions for MVP', priority: "Won't Have", status: 'To Do', estimatedTime: '7 days', dependencies: 'OpenAI API' },
];

let mockFeedback = [
  { _id: '1', user: 'Alex', message: 'The MVP works well. Add notification support in the next release.', suggestion: 'Notifications' },
  { _id: '2', user: 'Sarah', message: 'I love the clean UI. Maybe add team collaboration features?', suggestion: 'Team Chat' },
];

let useMock = false;

// ─── MongoDB Connection ───────────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB Atlas');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    console.log('⚠️ SWITCHING TO IN-MEMORY FALLBACK FOR DEMO PURPOSES');
    useMock = true;
  });

// ─── AI Suggest MVP Endpoint ──────────────────────────────────────────────────
app.post('/api/ai/suggest', (req, res) => {
  const { idea } = req.body;
  
  // Simple heuristic for prototype
  let suggestions = [];
  if (idea.toLowerCase().includes('food') || idea.toLowerCase().includes('delivery')) {
    suggestions = ['User Login', 'Restaurant Listing', 'Order Placement', 'Payment Gateway'];
  } else if (idea.toLowerCase().includes('ecommerce') || idea.toLowerCase().includes('shop')) {
    suggestions = ['Product Catalog', 'Shopping Cart', 'Checkout Process', 'Order History'];
  } else {
    suggestions = ['User Profiles', 'Core Business Logic', 'Dashboard View', 'Secure Payments'];
  }
  
  res.json({ suggestions });
});

// ─── Feature Routes ───────────────────────────────────────────────────────────
app.get('/api/features', async (req, res) => {
  try {
    if (useMock) return res.json(mockFeatures);
    const features = await Feature.find().sort({ createdAt: -1 });
    res.json(features);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/features', async (req, res) => {
  try {
    if (useMock) {
      const newFeature = { _id: Date.now().toString(), ...req.body };
      mockFeatures.push(newFeature);
      return res.status(201).json(newFeature);
    }
    const feature = new Feature(req.body);
    const saved = await feature.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put('/api/features/:id', async (req, res) => {
  try {
    if (useMock) {
      const index = mockFeatures.findIndex(f => f._id === req.params.id);
      if (index !== -1) {
        mockFeatures[index] = { ...mockFeatures[index], ...req.body };
        return res.json(mockFeatures[index]);
      }
      return res.status(404).json({ message: 'Feature not found' });
    }
    const updated = await Feature.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Feature not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete('/api/features/:id', async (req, res) => {
  try {
    if (useMock) {
      mockFeatures = mockFeatures.filter(f => f._id !== req.params.id);
      return res.json({ message: 'Feature deleted' });
    }
    const deleted = await Feature.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Feature not found' });
    res.json({ message: 'Feature deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── Feedback Routes ──────────────────────────────────────────────────────────
app.get('/api/feedback', async (req, res) => {
  try {
    if (useMock) return res.json(mockFeedback);
    const feedback = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedback);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/feedback', async (req, res) => {
  try {
    if (useMock) {
      const newFB = { _id: Date.now().toString(), ...req.body };
      mockFeedback.unshift(newFB);
      return res.status(201).json(newFB);
    }
    const feedback = new Feedback(req.body);
    const saved = await feedback.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
