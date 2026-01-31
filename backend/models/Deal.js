const mongoose = require('mongoose');

const DealSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  company: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['software', 'marketing', 'design', 'finance', 'legal', 'hosting', 'productivity', 'other']
  },
  originalPrice: {
    type: Number,
    required: true
  },
  discountedPrice: {
    type: Number,
    required: true
  },
  discountPercentage: {
    type: Number,
    required: true
  },
  validUntil: {
    type: Date,
    required: true
  },
  eligibilityConditions: [{
    type: String
  }],
  claimInstructions: {
    type: String,
    required: true
  },
  partnerInfo: {
    website: String,
    contactEmail: String,
    logo: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  claimedBy: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    claimedAt: {
      type: Date,
      default: Date.now
    }
  }],
  totalClaims: {
    type: Number,
    default: 0
  },
  maxClaims: {
    type: Number,
    default: null // null means unlimited
  }
}, {
  timestamps: true
});

// Virtual for savings amount
DealSchema.virtual('savingsAmount').get(function() {
  return this.originalPrice - this.discountedPrice;
});

// Virtual for checking if deal is expired
DealSchema.virtual('isExpired').get(function() {
  return new Date() > this.validUntil;
});

// Virtual for checking if deal is available
DealSchema.virtual('isAvailable').get(function() {
  if (!this.isActive || this.isExpired) return false;
  if (this.maxClaims && this.totalClaims >= this.maxClaims) return false;
  return true;
});

module.exports = mongoose.model('Deal', DealSchema);