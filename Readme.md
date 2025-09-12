# Workshop Project — Main Branch
#### Please do not try pushing to this branch. Thank you!

This repository contains a full-stack workshop project demonstrating how to connect a FastAPI backend to a Next.js frontend. The `main` branch is the canonical copy of the project (up-to-date with both frontend and backend).

## Branches
- `final` — The finished product (complete backend + frontend).
- `starter` — Starter frontend (UI present) for students to implement the API-consuming logic during the session.

## Quick Start (developers / maintainers)
> Run backend and frontend locally for testing

### 1. Backend (FastAPI)
```bash
cd backend

pip install -r requirements.txt
python -m uvicorn main:app --reload
```

### 2. Frontend (Next(TypeScript))
```bash
cd frontend
npm install
# Add .env.local with:
# NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
npm run dev
```

# Work with branches
```bash
git checkout starter    # for workshop / student use
git checkout final      # to view the finished product
git checkout main       # canonical repo
