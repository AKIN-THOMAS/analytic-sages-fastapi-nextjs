
---

# `README` for **starter** branch

```md
# Workshop Project — Starter (Student Version)

This branch is for the hands-on vibe-coding session. It **keeps the frontend UI** but intentionally stubs the network helper so students must implement the logic that consumes the FastAPI backend.

> Instructor plan: students clone this branch, run the UI (which will show error messages for network calls), then implement `handleApiCall()` to make the UI work with the existing backend.

## Goal for the session
Implement the frontend network logic so the following flows work:
1. `Test Connection` → calls `GET /health`
2. `Fetch Users` → calls `GET /users` and shows the list
3. `Create User` → calls `POST /users` and appends the returned user to the list

## Quick start (students)
1. Clone and checkout the starter branch:
```bash
git clone <repo-url>
cd workshop-project
git checkout starter

cd backend
#install the dependencies
pip install -r requirements.txt
python -m uvicorn main:app --reload
# Backend runs at http://127.0.0.1:8000

cd ../frontend
npm install
# Create .env.local with:
# NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
npm run dev
# Open http://localhost:3000



