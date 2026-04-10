import { useState } from 'react';
import {
  Box,
  Chip,               // Small colored label — great for categories
  IconButton,         // A button that only shows an icon, no text
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,     // Wraps a table to make it scrollable on small screens
  TableHead,
  TableRow,
  Typography,
  Dialog,             // Modal popup overlay
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Health', 'Shopping', 'Utilities', 'Other'];

// A color map so each category gets its own chip color
const CATEGORY_COLORS = {
  Food: 'success',
  Transport: 'info',
  Entertainment: 'secondary',
  Health: 'error',
  Shopping: 'warning',
  Utilities: 'primary',
  Other: 'default',
};

// ExpenseList receives:
//   expenses  — array of expense objects from MongoDB
//   onDelete  — function to call when user clicks delete (App.jsx handles the API call)
//   onUpdate  — function to call when user saves an edit
function ExpenseList({ expenses, onDelete, onUpdate }) {
  // State for the edit modal dialog
  const [editOpen, setEditOpen] = useState(false);       // Is the dialog visible?
  const [editExpense, setEditExpense] = useState(null);  // Which expense is being edited?

  // Opens the edit dialog and pre-fills it with the selected expense's data
  const handleEditOpen = (expense) => {
    // Spread operator {...expense} creates a shallow copy so we don't mutate the original
    setEditExpense({ ...expense, date: expense.date.split('T')[0] });
    setEditOpen(true);
  };

  const handleEditClose = () => {
    setEditOpen(false);
    setEditExpense(null);
  };

  // Called when user clicks Save in the edit dialog
  const handleEditSave = () => {
    onUpdate(editExpense._id, {
      amount: parseFloat(editExpense.amount),
      category: editExpense.category,
      date: editExpense.date,
      description: editExpense.description,
    });
    handleEditClose();
  };

  // Helper to format a date string like "2026-03-15T00:00:00.000Z" → "Mar 15, 2026"
  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric',
    });

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Expenses ({expenses.length})
      </Typography>

      {/* Show a message if there are no expenses to display */}
      {expenses.length === 0 ? (
        <Typography color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
          No expenses found. Add one above!
        </Typography>
      ) : (
        // TableContainer makes the table horizontally scrollable on small screens
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: 'grey.100' }}>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell><strong>Description</strong></TableCell>
                {/* align="right" right-aligns the Amount column (numbers look better right-aligned) */}
                <TableCell align="right"><strong>Amount</strong></TableCell>
                <TableCell align="center"><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {/* .map() turns each expense object into a <TableRow> */}
              {expenses.map((expense) => (
                // key={expense._id} is the unique MongoDB ID — React uses this to track rows
                <TableRow key={expense._id} hover>
                  <TableCell>{formatDate(expense.date)}</TableCell>
                  <TableCell>
                    {/* Chip shows the category as a colored badge */}
                    <Chip
                      label={expense.category}
                      color={CATEGORY_COLORS[expense.category] || 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{expense.description || '—'}</TableCell>
                  <TableCell align="right">
                    <strong>${expense.amount.toFixed(2)}</strong>
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                      {/* Edit button — opens the edit dialog */}
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleEditOpen(expense)}
                        title="Edit expense"
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>

                      {/* Delete button — calls onDelete immediately (no confirmation dialog) */}
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => onDelete(expense._id)}
                        title="Delete expense"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* ─── Edit Dialog ──────────────────────────────── */}
      {/* Dialog is a modal popup. "open" prop controls visibility. */}
      <Dialog open={editOpen} onClose={handleEditClose} fullWidth maxWidth="sm">
        <DialogTitle>Edit Expense</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          {/* Only render the form fields if editExpense is not null */}
          {editExpense && (
            <>
              <TextField
                label="Amount ($)"
                type="number"
                value={editExpense.amount}
                onChange={(e) => setEditExpense({ ...editExpense, amount: e.target.value })}
                inputProps={{ min: 0, step: '0.01' }}
                fullWidth
              />
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={editExpense.category}
                  label="Category"
                  onChange={(e) => setEditExpense({ ...editExpense, category: e.target.value })}
                >
                  {CATEGORIES.map((cat) => (
                    <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                label="Date"
                type="date"
                value={editExpense.date}
                onChange={(e) => setEditExpense({ ...editExpense, date: e.target.value })}
                InputLabelProps={{ shrink: true }}
                fullWidth
              />
              <TextField
                label="Description"
                value={editExpense.description}
                onChange={(e) => setEditExpense({ ...editExpense, description: e.target.value })}
                multiline
                rows={2}
                fullWidth
              />
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEditClose}>Cancel</Button>
          <Button onClick={handleEditSave} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}

export default ExpenseList;
