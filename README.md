# Book Explorer

A full-stack web application that scrapes books from **https://books.toscrape.com**,
stores them in **MongoDB**, exposes a clean **REST API** via **Express.js**, and displays
a searchable, filterable, paginated UI built in **React (Vite)**.

## Monorepo Structure

```
book-explorer/
├── scraper/        # Web scraper: axios + cheerio + mongoose
├── backend/        # Express.js API: pagination, filters, search
└── frontend/       # React + Vite UI
```

## Quick Start

### 1) Prerequisites
- Node.js 18+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### 2) Environment Variables
Create `.env` files based on `.env.example` in the relevant folders.

- **scraper/.env**
  - `MONGODB_URI=mongodb+srv://<user>:<pass>@cluster/dbname`
- **backend/.env**
  - `PORT=4000`
  - `MONGODB_URI=mongodb+srv://<user>:<pass>@cluster/dbname`
  - `REFRESH_TOKEN=changeme`  # used for POST /api/refresh
- **frontend/.env**
  - `VITE_API_BASE_URL=http://localhost:4000`

### 3) Install Dependencies
```bash
cd scraper && npm i && cd ..
cd backend && npm i && cd ..
cd frontend && npm i && cd ..
```

### 4) Run the Scraper (initial load)
```bash
cd scraper
node scraper.js
```

### 5) Start Backend
```bash
cd backend
npm run dev
```

### 6) Start Frontend
```bash
cd frontend
npm run dev
```

Open the printed local URL (typically http://localhost:5173).

## Deployment
- **Backend**: Render / Railway / Fly.io / Heroku
- **Frontend**: Netlify / Vercel
- **DB**: MongoDB Atlas

See each subfolder README for more details.
