# Lumibyte Backend (Production-ready structure)

## Notes
- Express API with modular routes
- In-memory mock sessions (replace with DB for persistence)

## Run (dev)
1. cd backend
2. npm install
3. npm run dev

## API endpoints
- POST /api/sessions  -> create session { id }
- GET /api/sessions   -> list sessions
- GET /api/sessions/:id -> session history
- POST /api/ask { sessionId, question } -> mocked answer (table + text)
