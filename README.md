# CodeSync frontend

Run: `npm install`, copy `.env.example` to `.env`, `npm run dev`.

Demo mode (default): any valid email + 8 character password. Code is not executed.

Collaboration: run `npx -p y-websocket@2.1.0 y-websocket` (port 1234), set `VITE_WS_URL=ws://localhost:1234`, restart, open the same workspace in two tabs. Files are kept per browser; only contents of files with matching IDs sync (the two starter files).

Spring Boot (set `VITE_DEMO_MODE=false`):
- POST /api/auth/register `{name,email,password}` and /api/auth/login `{email,password}`, both returning `{token}`. Hash passwords with BCrypt.
- POST /api/code/execute `{language,code,input}` returning `{output}`. Run code in an isolated sandbox.
- Allow CORS for http://localhost:5173 with the Authorization header.
- WebSocket must speak the y-websocket binary protocol (not STOMP) and authenticate users per room.

Auth: the JWT is in sessionStorage, or localStorage with "Remember me". Both are readable by injected scripts; prefer HttpOnly cookies in production.
