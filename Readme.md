
---

# `README` for **final** branch

```md
# Workshop Project — Final (Finished Product)

This branch contains the finished, working example that demonstrates:
- A FastAPI backend with implemented endpoints:
  - `GET /health`
  - `GET /users`
  - `POST /users`
- A Next.js frontend (App Router) that consumes those endpoints and a polished UI.
``` 


## Run locally (final)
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
