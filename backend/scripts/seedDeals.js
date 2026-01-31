const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const Deal = require('../models/Deal');

const sampleDeals = [
  {
    title: "Notion Pro - 6 Months Free",
    description: "Get 6 months of Notion Pro absolutely free. Perfect for organizing your startup's documentation, project management, and team collaboration. Includes unlimited blocks, file uploads, and advanced permissions.",
    company: "Notion",
    category: "productivity",
    originalPrice: 480,
    discountedPrice: 0,
    discountPercentage: 100,
    validUntil: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days from now
    eligibilityConditions: [
      "Must be a registered startup (less than 2 years old)",
      "Team size under 50 people",
      "First-time Notion Pro users only"
    ],
    claimInstructions: "Click claim to get your unique promo code. Apply it during Notion Pro signup to get 6 months free.",
    partnerInfo: {
      website: "https://notion.so",
      contactEmail: "startups@notion.so"
    },
    maxClaims: 1000
  },
  {
    title: "Figma Professional - 50% Off First Year",
    description: "Design better products with Figma Professional. Get advanced design systems, unlimited version history, and team libraries at half the price for your first year.",
    company: "Figma",
    category: "design",
    originalPrice: 1440,
    discountedPrice: 720,
    discountPercentage: 50,
    validUntil: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    eligibilityConditions: [
      "Startup founded within the last 3 years",
      "Annual revenue under $1M",
      "Design team of 5 or fewer"
    ],
    claimInstructions: "Use the provided discount code during Figma Professional checkout to receive 50% off your first year.",
    partnerInfo: {
      website: "https://figma.com",
      contactEmail: "startups@figma.com"
    },
    maxClaims: 500
  },
  {
    title: "AWS Activate Credits - $5,000",
    description: "Kickstart your cloud infrastructure with $5,000 in AWS credits. Perfect for hosting, databases, machine learning, and scaling your startup's technical infrastructure.",
    company: "Amazon Web Services",
    category: "hosting",
    originalPrice: 5000,
    discountedPrice: 0,
    discountPercentage: 100,
    validUntil: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000),
    eligibilityConditions: [
      "Startup less than 10 years old",
      "Not previously received AWS Activate credits",
      "Must have a business email address"
    ],
    claimInstructions: "Apply through the AWS Activate program with your startup details. Credits will be applied to your AWS account within 5-7 business days.",
    partnerInfo: {
      website: "https://aws.amazon.com/activate",
      contactEmail: "activate@amazon.com"
    },
    maxClaims: 2000
  },
  {
    title: "Stripe Atlas - Free Company Formation",
    description: "Incorporate your startup in Delaware with Stripe Atlas at no cost. Includes EIN, bank account setup, and legal templates to get your business started properly.",
    company: "Stripe",
    category: "legal",
    originalPrice: 500,
    discountedPrice: 0,
    discountPercentage: 100,
    validUntil: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
    eligibilityConditions: [
      "First-time entrepreneurs",
      "Planning to incorporate in the US",
      "Commit to using Stripe for payments"
    ],
    claimInstructions: "Complete the Stripe Atlas application with promo code. Formation process typically takes 1-2 weeks.",
    partnerInfo: {
      website: "https://stripe.com/atlas",
      contactEmail: "atlas@stripe.com"
    },
    maxClaims: 300
  },
  {
    title: "Mailchimp Standard - 12 Months Free",
    description: "Grow your audience with Mailchimp's marketing automation platform. Get advanced segmentation, A/B testing, and detailed analytics for free for one year.",
    company: "Mailchimp",
    category: "marketing",
    originalPrice: 1200,
    discountedPrice: 0,
    discountPercentage: 100,
    validUntil: new Date(Date.now() + 75 * 24 * 60 * 60 * 1000),
    eligibilityConditions: [
      "Startup with under 10,000 contacts",
      "New Mailchimp customers only",
      "Must verify startup status"
    ],
    claimInstructions: "Sign up for Mailchimp Standard and apply the provided promo code to get 12 months free.",
    partnerInfo: {
      website: "https://mailchimp.com",
      contactEmail: "startups@mailchimp.com"
    },
    maxClaims: 800
  },
  {
    title: "GitHub Enterprise - 90% Off First Year",
    description: "Advanced collaboration and security features for your development team. Includes advanced security, insights, and enterprise-grade support.",
    company: "GitHub",
    category: "software",
    originalPrice: 2520,
    discountedPrice: 252,
    discountPercentage: 90,
    validUntil: new Date(Date.now() + 100 * 24 * 60 * 60 * 1000),
    eligibilityConditions: [
      "Development team of 10 or fewer",
      "Startup less than 5 years old",
      "Currently using GitHub Free or Pro"
    ],
    claimInstructions: "Contact GitHub sales with your startup information and discount code to upgrade to Enterprise.",
    partnerInfo: {
      website: "https://github.com/enterprise",
      contactEmail: "startups@github.com"
    },
    maxClaims: 600
  },
  {
    title: "Slack Pro - 6 Months Free",
    description: "Enhance team communication with Slack Pro features including unlimited message history, guest access, and advanced security controls.",
    company: "Slack",
    category: "productivity",
    originalPrice: 480,
    discountedPrice: 0,
    discountPercentage: 100,
    validUntil: new Date(Date.now() + 80 * 24 * 60 * 60 * 1000),
    eligibilityConditions: [
      "Team size under 25 people",
      "Startup founded within last 2 years",
      "New Slack Pro customers"
    ],
    claimInstructions: "Upgrade to Slack Pro and enter the provided promo code to get 6 months free.",
    partnerInfo: {
      website: "https://slack.com",
      contactEmail: "startups@slack.com"
    },
    maxClaims: 1200
  },
  {
    title: "Canva Pro - 45% Off Annual Plan",
    description: "Create professional designs with Canva Pro. Access premium templates, brand kit, background remover, and team collaboration features.",
    company: "Canva",
    category: "design",
    originalPrice: 120,
    discountedPrice: 66,
    discountPercentage: 45,
    validUntil: new Date(Date.now() + 55 * 24 * 60 * 60 * 1000),
    eligibilityConditions: [
      "Small business or startup",
      "Team of 5 or fewer designers",
      "Annual subscription commitment"
    ],
    claimInstructions: "Subscribe to Canva Pro annual plan and apply discount code at checkout for 45% off.",
    partnerInfo: {
      website: "https://canva.com/pro",
      contactEmail: "business@canva.com"
    },
    maxClaims: 1500
  },
  {
    title: "HubSpot Startup Program - 90% Off",
    description: "Get HubSpot's complete CRM, marketing, and sales platform at 90% off for qualified startups. Includes contact management, email marketing, and analytics.",
    company: "HubSpot",
    category: "marketing",
    originalPrice: 4800,
    discountedPrice: 480,
    discountPercentage: 90,
    validUntil: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    eligibilityConditions: [
      "Startup less than 2 years old",
      "Less than $2M in funding",
      "Fewer than 100 employees"
    ],
    claimInstructions: "Apply through HubSpot for Startups program with your company details and funding information.",
    partnerInfo: {
      website: "https://hubspot.com/startups",
      contactEmail: "startups@hubspot.com"
    },
    maxClaims: 500
  },
  {
    title: "Airtable Pro - 12 Months Free",
    description: "Organize anything with Airtable Pro. Get advanced features like Gantt charts, calendar view, and custom fields for project management and data organization.",
    company: "Airtable",
    category: "productivity",
    originalPrice: 1200,
    discountedPrice: 0,
    discountPercentage: 100,
    validUntil: new Date(Date.now() + 70 * 24 * 60 * 60 * 1000),
    eligibilityConditions: [
      "Early-stage startup",
      "Team size under 20",
      "New Airtable Pro users"
    ],
    claimInstructions: "Sign up for Airtable Pro and apply the startup discount code during checkout.",
    partnerInfo: {
      website: "https://airtable.com",
      contactEmail: "startups@airtable.com"
    },
    maxClaims: 750
  },
  {
    title: "Webflow Professional - 6 Months Free",
    description: "Build professional websites without code using Webflow. Get advanced interactions, CMS capabilities, and hosting included.",
    company: "Webflow",
    category: "design",
    originalPrice: 960,
    discountedPrice: 0,
    discountPercentage: 100,
    validUntil: new Date(Date.now() + 85 * 24 * 60 * 60 * 1000),
    eligibilityConditions: [
      "Startup or small business",
      "First-time Webflow Professional users",
      "Must have a business website need"
    ],
    claimInstructions: "Apply for Webflow's startup program and receive 6 months of Professional plan free.",
    partnerInfo: {
      website: "https://webflow.com",
      contactEmail: "startups@webflow.com"
    },
    maxClaims: 400
  },
  {
    title: "Intercom Startup Program - $1000 Credit",
    description: "Customer messaging platform with live chat, help desk, and marketing automation. Perfect for customer support and engagement.",
    company: "Intercom",
    category: "software",
    originalPrice: 1000,
    discountedPrice: 0,
    discountPercentage: 100,
    validUntil: new Date(Date.now() + 95 * 24 * 60 * 60 * 1000),
    eligibilityConditions: [
      "Startup less than 3 years old",
      "Less than $1M ARR",
      "New Intercom customers"
    ],
    claimInstructions: "Apply through Intercom's startup program with your company information and receive $1000 in credits.",
    partnerInfo: {
      website: "https://intercom.com/startups",
      contactEmail: "startups@intercom.com"
    },
    maxClaims: 300
  },
  {
    title: "DigitalOcean Startup Credits - $1000",
    description: "Cloud infrastructure credits for hosting, databases, and scaling your applications. Perfect for developers and technical teams.",
    company: "DigitalOcean",
    category: "hosting",
    originalPrice: 1000,
    discountedPrice: 0,
    discountPercentage: 100,
    validUntil: new Date(Date.now() + 110 * 24 * 60 * 60 * 1000),
    eligibilityConditions: [
      "Startup or small business",
      "New DigitalOcean customers",
      "Valid business email required"
    ],
    claimInstructions: "Sign up for DigitalOcean and apply the startup credit code to receive $1000 in hosting credits.",
    partnerInfo: {
      website: "https://digitalocean.com",
      contactEmail: "startups@digitalocean.com"
    },
    maxClaims: 1000
  }
];

async function seedDeals() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/startup-benefits');
    console.log('Connected to MongoDB');

    // Clear existing deals
    await Deal.deleteMany({});
    console.log('Cleared existing deals');

    // Calculate discount percentages and insert deals
    const dealsWithCalculatedDiscounts = sampleDeals.map(deal => ({
      ...deal,
      discountPercentage: Math.round(((deal.originalPrice - deal.discountedPrice) / deal.originalPrice) * 100)
    }));

    // Insert sample deals
    const insertedDeals = await Deal.insertMany(dealsWithCalculatedDiscounts);
    console.log(`Inserted ${insertedDeals.length} deals`);

    console.log('Seed data inserted successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seedDeals();