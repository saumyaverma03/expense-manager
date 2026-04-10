import { Box, Card, CardContent, Divider, Grid, Paper, Typography } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

// ExpenseStats receives all expenses and computes summary numbers from them
function ExpenseStats({ expenses }) {
  // Get the current month and year to filter "this month's" expenses
  const now = new Date();
  const currentMonth = now.getMonth(); // 0-based: 0=Jan, 11=Dec
  const currentYear = now.getFullYear();

  // .filter() returns a new array containing only items that pass the test
  const thisMonthExpenses = expenses.filter((e) => {
    const d = new Date(e.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  // .reduce() collapses an array into a single value (like summing all amounts)
  // (acc, e) => acc + e.amount  means: running total + current item's amount
  // 0 is the starting value for acc
  const totalThisMonth = thisMonthExpenses.reduce((acc, e) => acc + e.amount, 0);
  const totalAllTime = expenses.reduce((acc, e) => acc + e.amount, 0);

  // Build a category breakdown: { Food: 45.50, Transport: 30, ... }
  const byCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  // Convert the object into a sorted array of [category, total] pairs
  // Object.entries() → [['Food', 45.5], ['Transport', 30], ...]
  // .sort() with (b[1] - a[1]) sorts descending by amount
  const categorySorted = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);

  // Reusable mini stat card component (defined locally since it's only used here)
  // prefix controls what symbol shows before the value (default "$", can be "" for counts)
  const StatCard = ({ icon, label, value, color, prefix = '$', suffix = '' }) => (
    <Card elevation={2} sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          {/* Clone the icon and apply the desired color */}
          <Box sx={{ color }}>{icon}</Box>
          <Typography variant="body2" color="text.secondary">{label}</Typography>
        </Box>
        <Typography variant="h5" fontWeight="bold" color={color}>
          {prefix}{typeof value === 'number' && prefix === '$' ? value.toFixed(2) : value}{suffix}
        </Typography>
      </CardContent>
    </Card>
  );

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Summary
      </Typography>

      {/* Grid creates a responsive layout — on small screens it stacks, on large it's side by side */}
      {/* MUI v7 Grid: use size={{ xs, sm, md }} instead of the old item/xs/sm/md props */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {/* size={{ xs: 12, sm: 6, md: 4 }} means:
              on xs (mobile) → full width (12 of 12 columns)
              on sm (tablet) → half width (6 of 12)
              on md (desktop) → one third (4 of 12) */}
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <StatCard
            icon={<CalendarMonthIcon />}
            label="This Month"
            value={totalThisMonth}
            color="primary.main"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <StatCard
            icon={<AccountBalanceWalletIcon />}
            label="All Time Total"
            value={totalAllTime}
            color="success.main"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <StatCard
            icon={<TrendingUpIcon />}
            label="This Month (# of expenses)"
            value={thisMonthExpenses.length}
            color="warning.main"
            prefix=""
            suffix=" expenses"
          />
        </Grid>
      </Grid>

      {/* Category breakdown */}
      {categorySorted.length > 0 && (
        <>
          <Divider sx={{ mb: 2 }} />
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            By Category (All Time)
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {categorySorted.map(([cat, total]) => (
              <Box
                key={cat}
                sx={{
                  px: 2, py: 0.5,
                  borderRadius: 2,
                  backgroundColor: 'grey.100',
                  border: '1px solid',
                  borderColor: 'grey.300',
                }}
              >
                <Typography variant="body2">
                  <strong>{cat}:</strong> ${total.toFixed(2)}
                </Typography>
              </Box>
            ))}
          </Box>
        </>
      )}
    </Paper>
  );
}

export default ExpenseStats;
