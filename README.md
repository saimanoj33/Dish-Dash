# 🍽️ Dish Dashboard — MERN Stack

A full-stack application to manage and display dish information with real-time updates.

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React.js, Axios, CSS3               |
| Backend   | Node.js, Express.js                 |
| Database  | MongoDB + Mongoose ODM              |
| Real-time | Server-Sent Events (SSE)            |

---

## Project Structure

```
dish-dashboard/
├── backend/
│   ├── models/
│   │   └── Dish.js          # Mongoose schema
│   ├── routes/
│   │   └── dishes.js        # API routes + SSE endpoint
│   ├── server.js            # Express app entry point
│   ├── seed.js              # DB seeder script
│   └── .env                 # Environment variables
├── frontend/
│   └── src/
│       ├── App.js           # Main component
│       ├── App.css          # All styles
│       ├── DishCard.js      # Dish card component
│       ├── api.js           # Axios + SSE service
│       └── index.js         # React entry point
└── README.md
```

---

## Setup & Run

### Prerequisites
- Node.js (v16+)
- MongoDB running locally on port 27017

### 1. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure environment

Edit `backend/.env`:
```
MONGO_URI=mongodb://localhost:27017/dish_dashboard
PORT=5000
```

### 3. Seed the database

```bash
cd backend
npm run seed
```

### 4. Start the backend

```bash
cd backend
npm start
# Running on http://localhost:5000
```

### 5. Start the frontend (new terminal)

```bash
cd frontend
npm start
# Running on http://localhost:3000
```

---

## API Endpoints

| Method | Endpoint                        | Description                        |
|--------|---------------------------------|------------------------------------|
| GET    | `/api/dishes`                   | Fetch all dishes                   |
| PATCH  | `/api/dishes/:dishId/toggle`    | Toggle `isPublished` for a dish    |
| GET    | `/api/dishes/events`            | SSE stream for real-time updates   |

### Example responses

**GET /api/dishes**
```json
{
  "success": true,
  "data": [
    {
      "dishId": "1",
      "dishName": "Margherita Pizza",
      "imageUrl": "https://...",
      "isPublished": true
    }
  ]
}
```

**PATCH /api/dishes/1/toggle**
```json
{
  "success": true,
  "data": {
    "dishId": "1",
    "dishName": "Margherita Pizza",
    "imageUrl": "https://...",
    "isPublished": false
  }
}
```

---

## Features

- ✅ View all dishes in a responsive card grid
- ✅ Toggle published/unpublished status per dish
- ✅ Filter dishes by All / Published / Unpublished
- ✅ Stats bar showing totals
- ✅ Toast notifications on status change
- ✅ **Bonus: Real-time updates via SSE** — if a dish is toggled directly via API (e.g., Postman/curl), the dashboard updates instantly without a page refresh

## Real-Time Demo

To test real-time updates without using the dashboard UI:

```bash
curl -X PATCH http://localhost:5000/api/dishes/2/toggle
```

The dashboard will automatically reflect the change and show a notification.
