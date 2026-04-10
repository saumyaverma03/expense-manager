// mongoose is the library that connects Node.js to MongoDB
const mongoose = require('mongoose');

// A "Schema" is a blueprint that defines the shape of documents in MongoDB.
// Think of it like defining the columns of a database table.
const ExpenseSchema = new mongoose.Schema(
  {
    // The amount spent — must be a number and is required
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
    },

    // Category of expense — must be one of these exact values (dropdown options)
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Food', 'Transport', 'Entertainment', 'Health', 'Shopping', 'Utilities', 'Other'],
    },

    // The date of the expense — defaults to today if not provided
    date: {
      type: Date,
      default: Date.now,
    },

    // A short description of what the expense was for
    description: {
      type: String,
      trim: true, // removes extra whitespace from both ends
      default: '',
    },
  },
  {
    // timestamps: true automatically adds two fields:
    //   createdAt — when the document was first saved
    //   updatedAt — when the document was last modified
    timestamps: true,
  }
);

// mongoose.model() compiles the schema into a Model.
// The first argument 'Expense' becomes the MongoDB collection name 'expenses' (lowercase + plural).
// The second argument is the schema we just defined.
module.exports = mongoose.model('Expense', ExpenseSchema);
