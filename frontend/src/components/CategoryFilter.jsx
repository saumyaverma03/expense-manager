import { Box, FormControl, InputLabel, MenuItem, Select, Typography } from '@mui/material';

const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Health', 'Shopping', 'Utilities', 'Other'];

// CategoryFilter receives:
//   value    — the currently selected category ('All' or a specific category)
//   onChange — function to call when user picks a different category
function CategoryFilter({ value, onChange }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3, flexWrap: 'wrap' }}>
      <Typography variant="body1" fontWeight="bold" sx={{ minWidth: 60 }}>
        Filter:
      </Typography>

      <FormControl sx={{ minWidth: 200 }} size="small">
        <InputLabel>Category</InputLabel>
        <Select
          value={value}
          label="Category"
          // When the user selects a new option, call the onChange function
          // with the new value. The parent (App.jsx) will update its state.
          onChange={(e) => onChange(e.target.value)}
        >
          {/* 'All' is a special option that shows all expenses unfiltered */}
          <MenuItem value="All">All Categories</MenuItem>

          {/* Divider line between "All" and the real categories */}
          <MenuItem disabled sx={{ opacity: 0.4, fontSize: '0.75rem' }}>
            ── Categories ──
          </MenuItem>

          {CATEGORIES.map((cat) => (
            <MenuItem key={cat} value={cat}>{cat}</MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}

export default CategoryFilter;
