# Backend (Express)

## Endpoints

- `GET /api/books`
  - Query params:
    - `page` (default 1), `limit` (default 20)
    - `q` (search by title, case-insensitive)
    - `rating` (1-5 or comma-separated list)
    - `minPrice`, `maxPrice`
    - `inStock` (true/false)
- `GET /api/books/:id`
- `POST /api/refresh` (requires header `x-refresh-token` == `REFRESH_TOKEN` from `.env`)

Run:
```bash
npm i
npm run dev
```
