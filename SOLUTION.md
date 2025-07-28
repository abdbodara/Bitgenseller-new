# SOLUTION.md

## Overview

This project is a full-stack application with a Node.js + Express backend and a React frontend. The backend serves items from a JSON file, while the frontend displays them in a virtualized, searchable, and paginated list. This document outlines the changes made to improve performance, scalability, user experience, and testability across both the frontend and backend.

---

## Backend (Node.js)

### Refactored Blocking I/O

- **Problem:** `fs.readFileSync` was used in `src/routes/items.js`, causing the main thread to block.
- **Solution:** Replaced with `fs.promises.readFile()` and `writeFile()` to ensure non-blocking, asynchronous file access.

### Optimized /api/stats Performance

- **Problem:** Stats were recalculated on every `/api/stats` request.
- **Solution:**
  - Cached the results in memory after the first calculation.
  - Set up a `fs.watchFile()` on `items.json` to invalidate the cache on file change.
  - This reduces unnecessary computation and improves response time.

### Testing

- **Solution:**
  - Added unit tests using **Jest** and **Supertest** to cover all item routes:
    - `GET /api/items`
    - `GET /api/items/:id`
    - `POST /api/items`
  - Tests cover:
    - Happy paths
    - Edge cases (e.g., missing params, invalid ID, validation errors)
    - JSON seeding and cleanup before each test for isolation.

---

## Frontend (React)

### Fixed Memory Leak in Items.js

- **Problem:** Fetch call continued after component unmount, causing memory leaks or errors.
- **Solution:**
  - Used `AbortController` to cancel ongoing fetch requests if the component unmounts before completion.

### Pagination & Search

- **Problem:** The item list lacked pagination and full-text search.
- **Solution:**
  - Server-side search was implemented using `?q=` query param.
  - Pagination with `?limit=` and `?page=` was added on both backend and frontend.
  - Frontend uses controlled inputs and query parameters to support real-time filtering and navigation.

### Performance via Virtualization

- **Problem:** Large item lists degraded rendering performance.
- **Solution:**
  - Integrated `react-window` (FixedSizeList) to virtualize the item rendering.
  - Ensures smooth scrolling and lower memory usage even with large datasets.

### UI/UX Enhancements

- **Loading States:**
  - Added loading spinner while fetching items.
- **Accessibility:**
  - Used semantic HTML (`<nav>`, `<ul>`, ARIA roles).
- **Styling:**
  - Used custom CSS (no external component libraries) for performance and control.
  - Added hover effects, truncation for long names, and responsive layout.

---

## Trade-offs & Considerations

- JSON file storage is simple and fast for local dev, but not ideal for production scale (e.g., no concurrency control).
- Virtualization limits flexibility for variable height items.
- We avoided global state management (Redux) for simplicity, relying on local state and props.
- For caching `/api/stats`, a smarter strategy like memoization with TTL or Redis could be used at scale.

---

## How to Run & Test

```bash
# Backend
cd backend
npm install
npm test             # Runs Jest tests for routes

# Frontend
cd frontend
npm install
npm start            # Runs the React app
npm test             # Runs Jest + React Testing Library tests
```
