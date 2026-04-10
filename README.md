# Expense Manager

A full-stack MERN expense tracker built with MongoDB, Express, React (Vite), and Node.js.

## Features

- Add, edit, and delete expenses
- Filter expenses by category
- Monthly and all-time spending summary
- Category breakdown stats
- Responsive Material-UI design

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Database | MongoDB Atlas |
| Backend | Node.js + Express |
| Frontend | React (Vite) + Material-UI v7 |
| HTTP Client | Axios |
| ODM | Mongoose |

## Project Structure

```
expense-manager/
├── backend/
│   ├── models/
│   │   └── Expense.js       # Mongoose schema
│   ├── routes/
│   │   └── expenses.js      # REST API routes
│   ├── server.js            # Express server entry point
│   ├── seed.js              # Script to seed sample data
│   ├── .env                 # MongoDB connection string (not committed)
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ExpenseForm.jsx
    │   │   ├── ExpenseList.jsx
    │   │   ├── ExpenseStats.jsx
    │   │   └── CategoryFilter.jsx
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env                 # Vite API URL (not committed)
    └── package.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account

## Setup & Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd expense-manager
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:

```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/expense-manager?appName=Cluster0
PORT=5000
```

Seed the database with sample data:

```bash
npm run seed
```

Start the backend server:

```bash
npm run dev        # Development (auto-restarts on file changes)
# or
npm start          # Production
```

The API will be available at `http://localhost:5000`.

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend/` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend dev server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/expenses` | Fetch all expenses |
| POST | `/api/expenses` | Create a new expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

## Expense Schema

```json
{
  "_id": "ObjectId",
  "amount": 45.50,
  "category": "Food",
  "date": "2026-03-15T00:00:00.000Z",
  "description": "Grocery shopping",
  "createdAt": "...",
  "updatedAt": "..."
}
```

**Categories:** Food, Transport, Entertainment, Health, Shopping, Utilities, Other
