const express = require('express');
const { body, validationResult } = require('express-validator');
const Deal = require('../models/Deal');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/deals
// @desc    Get all deals with filters
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, search, page = 1, limit = 12 } = req.query;
    
    let query = { isActive: true };
    
    // Add category filter
    if (category && category !== 'all') {
      query.category = category;
    }
    
    // Add search filter
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } }
      ];
    }
    
    const deals = await Deal.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Deal.countDocuments(query);
    
    res.json({
      deals,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/deals/:id
// @desc    Get single deal
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);
    
    if (!deal) {
      return res.status(404).json({ message: 'Deal not found' });
    }
    
    res.json(deal);
  } catch (error) {
    console.error(error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Deal not found' });
    }
    res.status(500).send('Server error');
  }
});

// @route   POST /api/deals/:id/claim
// @desc    Claim a deal
// @access  Private
router.post('/:id/claim', auth, async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);
    
    if (!deal) {
      return res.status(404).json({ message: 'Deal not found' });
    }
    
    // Check if deal is available
    if (!deal.isActive || new Date() > deal.validUntil) {
      return res.status(400).json({ message: 'Deal is no longer available' });
    }
    
    // Check if user already claimed this deal
    const user = await User.findById(req.user.id);
    const alreadyClaimed = user.claimedDeals.some(
      claim => claim.deal.toString() === deal._id.toString()
    );
    
    if (alreadyClaimed) {
      return res.status(400).json({ message: 'You have already claimed this deal' });
    }
    
    // Check max claims limit
    if (deal.maxClaims && deal.totalClaims >= deal.maxClaims) {
      return res.status(400).json({ message: 'Deal claim limit reached' });
    }
    
    // Add claim to user
    user.claimedDeals.push({
      deal: deal._id,
      status: 'pending'
    });
    
    // Add user to deal's claimed list
    deal.claimedBy.push({
      user: user._id
    });
    
    deal.totalClaims += 1;
    
    await user.save();
    await deal.save();
    
    res.json({ message: 'Deal claimed successfully', deal });
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
});

// @route   POST /api/deals
// @desc    Create a deal (Admin only - for seeding)
// @access  Private
router.post('/', [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('company').notEmpty().withMessage('Company is required'),
  body('category').isIn(['software', 'marketing', 'design', 'finance', 'legal', 'hosting', 'productivity', 'other']).withMessage('Invalid category'),
  body('originalPrice').isNumeric().withMessage('Original price must be a number'),
  body('discountedPrice').isNumeric().withMessage('Discounted price must be a number'),
  body('validUntil').isISO8601().withMessage('Valid until must be a valid date')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      title,
      description,
      company,
      category,
      originalPrice,
      discountedPrice,
      validUntil,
      eligibilityConditions,
      claimInstructions,
      partnerInfo,
      maxClaims
    } = req.body;

    const discountPercentage = Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);

    const deal = new Deal({
      title,
      description,
      company,
      category,
      originalPrice,
      discountedPrice,
      discountPercentage,
      validUntil,
      eligibilityConditions,
      claimInstructions,
      partnerInfo,
      maxClaims
    });

    await deal.save();
    res.status(201).json(deal);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;