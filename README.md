# Personal Expense Tracker

Full-stack Personal Expense Tracker built for the university final lab exam (**Option C**).

- **Student:** Haris Suhail
- **Roll No:** 2522-4CS-011
- **Tech Stack:** React (Vite) · Node.js + Express · MongoDB Atlas (Mongoose) · Deployed on Vercel

## Project Structure

```text
011_Haris_Suhail_Final/
├── backend/
│   ├── config/db.js
│   ├── controllers/expenseController.js
│   ├── middleware/errorHandler.js
│   ├── models/Expense.js
│   ├── routes/expenseRoutes.js
│   ├── server.js
│   ├── seed.js
│   ├── .env.example
│   ├── vercel.json
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── SummaryCards.jsx
│   │   │   ├── ExpenseForm.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   ├── ExpenseList.jsx
│   │   │   └── ExpenseItem.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── vercel.json
│   ├── .env.example
│   └── package.json
├── Personal_Expense_Tracker.postman_collection.json
├── .gitignore
└── README.md
```

## API Endpoints

| Method | Endpoint | Success | Errors |
|--------|----------|---------|--------|
| GET | `/api/expenses` | 200 | 500 |
| GET | `/api/expenses/:id` | 200 | 404, 500 |
| POST | `/api/expenses` | 201 | 400, 500 |
| PUT | `/api/expenses/:id` | 200 | 400, 404, 500 |
| DELETE | `/api/expenses/:id` | 200 | 404, 500 |

## How to Run Locally

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit backend/.env and paste your MongoDB Atlas URI in MONGODB_URI
npm run seed   # Optional: inserts 5 sample records
npm run dev    # Runs on http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env
# VITE_API_URL should be http://localhost:5000/api
npm run dev    # Runs on http://localhost:5173
```

## Deployment (Vercel)

Both `backend` and `frontend` are deployed as separate Vercel projects:

1. **Backend:** Root directory `backend`, set `MONGODB_URI` and `CLIENT_URL` in Vercel Environment Variables.
2. **Frontend:** Root directory `frontend`, set `VITE_API_URL` to `<live-backend-url>/api`.
3. Update `CLIENT_URL` on the backend project to `<live-frontend-url>` and redeploy.
