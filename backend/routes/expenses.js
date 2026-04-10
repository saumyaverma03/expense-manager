// express.Router() creates a mini-app that handles routes.
// We define all expense-related routes here, then "mount" them in server.js.
const express = require('express');
const router = express.Router();

// Import the Expense model so we can query/write to the MongoDB collection
const Expense = require('../models/Expense');

// ─────────────────────────────────────────────
// POST /api/expenses  →  Create a new expense
// ─────────────────────────────────────────────
// req (request)  = the incoming HTTP request (contains the form data in req.body)
// res (response) = what we send back to the client (React frontend)
router.post('/', async (req, res) => {
  try {
    // Destructure the fields we expect from the request body
    const { amount, category, date, description } = req.body;

    // Create a new Expense document using our Mongoose model.
    // new Expense({...}) does NOT save to DB yet — it just creates the object in memory.
    const expense = new Expense({ amount, category, date, description });

    // .save() actually writes the document to MongoDB and returns the saved document
    const saved = await expense.save();

    // 201 = HTTP status "Created" — send the saved document back as JSON
    res.status(201).json(saved);
  } catch (err) {
    // 400 = "Bad Request" — something was wrong with the data the client sent
    res.status(400).json({ message: err.message });
  }
});

// ─────────────────────────────────────────────
// GET /api/expenses  →  Fetch all expenses
// ─────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    // Expense.find({}) fetches ALL documents from the expenses collection.
    // .sort({ date: -1 }) sorts them newest-first (-1 = descending)
    const expenses = await Expense.find({}).sort({ date: -1 });

    // 200 = HTTP "OK" — send the array of expenses as JSON
    res.status(200).json(expenses);
  } catch (err) {
    // 500 = "Internal Server Error" — something went wrong on our side
    res.status(500).json({ message: err.message });
  }
});

// ─────────────────────────────────────────────
// PUT /api/expenses/:id  →  Update one expense
// ─────────────────────────────────────────────
// :id is a URL parameter — e.g. if the URL is /api/expenses/64abc123
// then req.params.id === "64abc123"
router.put('/:id', async (req, res) => {
  try {
    // findByIdAndUpdate(id, newData, options)
    // { new: true }      → return the UPDATED document (not the old one)
    // { runValidators: true } → re-run the schema validations on the new data
    const updated = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ─────────────────────────────────────────────
// DELETE /api/expenses/:id  →  Delete one expense
// ─────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    // findByIdAndDelete finds the document by _id and removes it in one step
    const deleted = await Expense.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    // 200 with a message confirming deletion
    res.status(200).json({ message: 'Expense deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Export the router so server.js can use it
module.exports = router;
