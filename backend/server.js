// dotenv.config() reads the .env file and adds all variables to process.env
// This MUST be called first, before anything else uses process.env
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import our expense routes (the file we created in routes/expenses.js)
const expenseRoutes = require('./routes/expenses');

// ─────────────────────────────────────────────
// Create the Express app
// ─────────────────────────────────────────────
// express() returns an application object — this is the core of our server.
// We attach middleware and routes to it.
const app = express();

// ─────────────────────────────────────────────
// Middleware
// ─────────────────────────────────────────────
// Middleware = functions that run on EVERY request before it reaches your routes.
// Think of it as a pipeline — request goes through each middleware in order.

// cors() allows requests from other origins (like React on port 3000).
// Without this, the browser would block the request with a "CORS error".
app.use(cors());

// express.json() parses incoming requests with JSON bodies.
// Without this, req.body would be undefined when the frontend sends data.
app.use(express.json());

// ─────────────────────────────────────────────
// Routes
// ─────────────────────────────────────────────
// app.use('/api/expenses', expenseRoutes) means:
//   Any request to /api/expenses/* gets forwarded to our expenseRoutes router.
//   Inside that router, routes are defined relative to this base path.
//   So router.get('/') handles GET /api/expenses
//   And router.delete('/:id') handles DELETE /api/expenses/64abc123
app.use('/api/expenses', expenseRoutes);

// ─────────────────────────────────────────────
// Health check route
// ─────────────────────────────────────────────
// A simple GET / route so you can confirm the server is running in the browser
app.get('/', (req, res) => {
  res.json({ message: 'Expense Manager API is running!' });
});

// ─────────────────────────────────────────────
// Connect to MongoDB and Start Server
// ─────────────────────────────────────────────
// process.env.MONGO_URI reads the value from your .env file
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// mongoose.connect() returns a Promise.
// We use .then() to start the server ONLY after the DB connection succeeds.
// If the DB connection fails, .catch() logs the error.
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB Atlas');
    // app.listen(PORT, callback) starts the HTTP server on the given port.
    // The callback runs once the server is ready.
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1); // Exit the process with a failure code
  });
