const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/users/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select('-password')
      .populate('claimedDeals.deal');
    
    res.json(user);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, company } = req.body;
    
    const user = await User.findById(req.user.id);
    
    if (name) user.name = name;
    if (company) user.company = company;
    
    await user.save();
    
    const updatedUser = await User.findById(req.user.id)
      .select('-password')
      .populate('claimedDeals.deal');
    
    res.json(updatedUser);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/users/claimed-deals
// @desc    Get user's claimed deals
// @access  Private
router.get('/claimed-deals', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select('claimedDeals')
      .populate('claimedDeals.deal');
    
    res.json(user.claimedDeals);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;