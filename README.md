# Mangodesk Summary

Minimal full-stack app: upload transcript, give prompt, generate editable summary, share via email.

## Tech stack
- Frontend: React (Vite)
- Backend: Node + Express
- DB: MongoDB (Mongoose)
- AI: Groq Chat Completions (via REST)
- Mail: nodemailer (SMTP)

## Setup

### Server
1. cd server
2. cp .env.example .env and fill values
3. npm install
4. npm run dev

### Client
1. cd client
2. npm install
3. npm run dev

Open client (default Vite port) and server at the `VITE_API_BASE` you configured.

## Notes
- Frontend is intentionally basic, focused on function.
- Replace `GROQ_API_KEY` and SMTP settings before using sharing.
- The server expects small text files; file size limited in middleware.

