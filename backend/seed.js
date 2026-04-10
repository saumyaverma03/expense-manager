// This script is run ONCE manually with: npm run seed
// It clears existing data and inserts 5 sample expenses into MongoDB.
require('dotenv').config();
const mongoose = require('mongoose');
const Expense = require('./models/Expense');

// 5 sample expenses covering different categories
const sampleExpenses = [
  {
    amount: 45.50,
    category: 'Food',
    date: new Date('2026-03-15'),
    description: 'Grocery shopping at Walmart',
  },
  {
    amount: 120.00,
    category: 'Utilities',
    date: new Date('2026-03-10'),
    description: 'Electricity bill for March',
  },
  {
    amount: 30.00,
    category: 'Transport',
    date: new Date('2026-03-12'),
    description: 'Uber rides this week',
  },
  {
    amount: 15.99,
    category: 'Entertainment',
    date: new Date('2026-03-14'),
    description: 'Netflix subscription',
  },
  {
    amount: 60.00,
    category: 'Health',
    date: new Date('2026-03-08'),
    description: 'Pharmacy — vitamins and medicine',
  },
];

// async IIFE (Immediately Invoked Function Expression) — runs right away
(async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // deleteMany({}) removes ALL existing expense documents — fresh start
    await Expense.deleteMany({});
    console.log('🗑️  Cleared existing expenses');

    // insertMany([]) saves all 5 sample expenses in one database call
    const inserted = await Expense.insertMany(sampleExpenses);
    console.log(`🌱 Seeded ${inserted.length} sample expenses`);

    // Print each one so we can confirm what was inserted
    inserted.forEach((e) => {
      console.log(`   - ${e.category}: $${e.amount} — "${e.description}"`);
    });
  } catch (err) {
    console.error('❌ Seed error:', err.message);
  } finally {
    // Always disconnect from MongoDB when done, whether success or failure
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
})();
