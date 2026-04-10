// useState — stores data that changes over time (causes re-renders)
// useEffect — runs side-effects (like API calls) after the component renders
import { useState, useEffect } from 'react';

// axios is our HTTP client — it's like a smarter version of fetch()
// It automatically parses JSON responses and throws errors on non-2xx status codes
import axios from 'axios';

// Material-UI layout components
import {
  Alert,
  AppBar,
  Box,
  CircularProgress,  // Spinning loading indicator
  Container,         // Centers content with max-width and padding
  Snackbar,          // Toast notification that appears briefly
  Toolbar,
  Typography,
} from '@mui/material';
import SavingsIcon from '@mui/icons-material/Savings';

// Our own components
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseStats from './components/ExpenseStats';
import CategoryFilter from './components/CategoryFilter';

// Read the API base URL from the .env file
// import.meta.env is Vite's way of accessing environment variables
// (CRA used process.env instead)
const API = import.meta.env.VITE_API_URL;

function App() {
  // ─── State ─────────────────────────────────────
  // expenses: the full array of expenses loaded from the backend
  const [expenses, setExpenses] = useState([]);
  // categoryFilter: which category to show ('All' means show everything)
  const [categoryFilter, setCategoryFilter] = useState('All');
  // loading: show a spinner while data is being fetched
  const [loading, setLoading] = useState(true);
  // snackbar: controls the toast notification (message + color)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // ─── Side Effects ──────────────────────────────
  // useEffect(fn, []) — the function runs ONCE after the component first mounts (appears on screen)
  // The empty array [] means "only run this when the component first loads"
  // If we put [expenses] in the array, it would re-run every time expenses changes
  useEffect(() => {
    fetchExpenses();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ─── API Functions ─────────────────────────────

  // Fetch all expenses from the backend
  const fetchExpenses = async () => {
    try {
      setLoading(true);
      // axios.get(url) makes a GET request and returns a response object
      // response.data contains the parsed JSON body
      const response = await axios.get(`${API}/expenses`);
      setExpenses(response.data);
    } catch (err) {
      showSnackbar('Failed to load expenses', 'error');
    } finally {
      // finally always runs — whether success or error — good for cleanup like hiding loaders
      setLoading(false);
    }
  };

  // Create a new expense
  const handleAdd = async (expenseData) => {
    try {
      // axios.post(url, data) makes a POST request with expenseData as the JSON body
      const response = await axios.post(`${API}/expenses`, expenseData);
      // Add the new expense to the front of the array (it comes back with its _id from MongoDB)
      // [...existing, new] is the spread operator — creates a NEW array (never mutate state directly)
      setExpenses([response.data, ...expenses]);
      showSnackbar('Expense added!', 'success');
    } catch (err) {
      showSnackbar(err.response?.data?.message || 'Failed to add expense', 'error');
    }
  };

  // Delete an expense by ID
  const handleDelete = async (id) => {
    try {
      // axios.delete(url) makes a DELETE request
      await axios.delete(`${API}/expenses/${id}`);
      // .filter() returns a new array with the deleted expense removed
      setExpenses(expenses.filter((e) => e._id !== id));
      showSnackbar('Expense deleted', 'info');
    } catch (err) {
      showSnackbar('Failed to delete expense', 'error');
    }
  };

  // Update an existing expense
  const handleUpdate = async (id, updatedData) => {
    try {
      // axios.put(url, data) makes a PUT request
      const response = await axios.put(`${API}/expenses/${id}`, updatedData);
      // .map() replaces only the updated expense in the array, leaving all others unchanged
      setExpenses(expenses.map((e) => (e._id === id ? response.data : e)));
      showSnackbar('Expense updated!', 'success');
    } catch (err) {
      showSnackbar('Failed to update expense', 'error');
    }
  };

  // Helper to show the toast notification
  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  // ─── Filtering ─────────────────────────────────
  // Compute the filtered list. This runs on every render but is cheap.
  // If 'All' is selected, show everything; otherwise filter by category.
  const filteredExpenses =
    categoryFilter === 'All'
      ? expenses
      : expenses.filter((e) => e.category === categoryFilter);

  // ─── Render ────────────────────────────────────
  return (
    // Box with minHeight makes the app fill the full browser window height
    <Box sx={{ minHeight: '100vh', backgroundColor: 'grey.50' }}>

      {/* AppBar is the top navigation bar */}
      <AppBar position="static" elevation={2}>
        <Toolbar>
          <SavingsIcon sx={{ mr: 1 }} />
          <Typography variant="h6" component="h1" fontWeight="bold">
            Expense Manager
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Container centers content, maxWidth="lg" caps it at ~1280px */}
      <Container maxWidth="lg" sx={{ py: 4 }}>

        {/* Stats summary at the top */}
        <ExpenseStats expenses={expenses} />

        {/* Form to add new expenses */}
        <ExpenseForm onAdd={handleAdd} />

        {/* Filter dropdown */}
        <CategoryFilter value={categoryFilter} onChange={setCategoryFilter} />

        {/* Conditional rendering:
            If loading is true → show spinner
            Else → show the expense table */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
            <CircularProgress />
          </Box>
        ) : (
          <ExpenseList
            expenses={filteredExpenses}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        )}
      </Container>

      {/* Snackbar = toast notification — appears briefly at the bottom of the screen */}
      {/* autoHideDuration={3000} means it disappears after 3 seconds */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        {/* Alert inside Snackbar gives it a colored background based on severity */}
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default App;
