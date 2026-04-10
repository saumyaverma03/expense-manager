// React core — we need useState to manage form field values
import { useState } from 'react';

// Material-UI components — pre-built, styled UI elements
import {
  Box,           // A div with MUI styling support
  Button,        // Styled button
  MenuItem,      // Option inside a Select dropdown
  Paper,         // A card-like container with shadow
  Select,        // Dropdown selector
  TextField,     // Styled text input
  Typography,    // Styled text (headings, paragraphs)
  InputLabel,    // Label for a form control
  FormControl,   // Wrapper that groups label + input together
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

// The list of categories — matches the enum in our backend Expense model
const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Health', 'Shopping', 'Utilities', 'Other'];

// ExpenseForm receives one prop: onAdd — a function to call when the form is submitted
// The parent (App.jsx) will pass this function and handle the actual API call
function ExpenseForm({ onAdd }) {
  // useState(initialValue) returns [currentValue, setterFunction]
  // Every time a setter is called, React re-renders the component with the new value

  const [amount, setAmount] = useState('');           // '' = empty string initially
  const [category, setCategory] = useState('Food');   // Default to first category
  const [date, setDate] = useState(
    new Date().toISOString().split('T')[0]             // Today's date as "YYYY-MM-DD"
  );
  const [description, setDescription] = useState('');

  // This function runs when the form is submitted
  const handleSubmit = (e) => {
    // e.preventDefault() stops the browser's default form behavior (which would reload the page)
    e.preventDefault();

    // Basic validation — don't submit if amount or category is missing
    if (!amount || !category) return;

    // Call the onAdd function the parent gave us, passing the new expense data as an object
    onAdd({ amount: parseFloat(amount), category, date, description });

    // Reset form fields back to defaults after successful submission
    setAmount('');
    setCategory('Food');
    setDate(new Date().toISOString().split('T')[0]);
    setDescription('');
  };

  return (
    // Paper gives us a white card with a subtle shadow — like a piece of paper on the screen
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      {/* Typography variant="h6" renders a styled heading */}
      <Typography variant="h6" gutterBottom>
        Add New Expense
      </Typography>

      {/* Box component="form" makes this a real HTML form
          onSubmit wires up our handleSubmit function
          sx is MUI's way of writing inline CSS using a theme-aware object */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
      >
        {/* Amount input — type="number" allows only numeric input */}
        <TextField
          label="Amount (Rupees)"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}  // Update state on every keystroke
          inputProps={{ min: 0, step: '0.01' }}        // Only positive numbers, 2 decimal places
          required
          fullWidth
        />

        {/* Category dropdown — FormControl + InputLabel + Select work together as a unit */}
        <FormControl fullWidth required>
          <InputLabel>Category</InputLabel>
          <Select
            value={category}
            label="Category"
            onChange={(e) => setCategory(e.target.value)}
          >
            {/* .map() transforms the CATEGORIES array into an array of MenuItem elements */}
            {CATEGORIES.map((cat) => (
              // key prop is required by React whenever you render a list — helps React track changes
              <MenuItem key={cat} value={cat}>{cat}</MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Date input — type="date" shows a native browser date picker */}
        <TextField
          label="Date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          InputLabelProps={{ shrink: true }}  // Keeps the label above the input (not overlapping)
          required
          fullWidth
        />

        {/* Description — optional, multi-line text area */}
        <TextField
          label="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          multiline
          rows={2}
          fullWidth
        />

        {/* Submit button — type="submit" triggers the form's onSubmit */}
        <Button
          type="submit"
          variant="contained"  // "contained" = filled/solid button style
          startIcon={<AddIcon />}
          size="large"
        >
          Add Expense
        </Button>
      </Box>
    </Paper>
  );
}

export default ExpenseForm;
