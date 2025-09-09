from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # frontend dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# DB
users = [
    {"id": 1, "name": "John Doe", "email": "johndoe@example.com"}
]

# Models
class UserCreate(BaseModel):
    name: str
    email: str

# Routes
@app.get("/health")
async def health_check():
    return {"message": "FastAPI backend is running!"}

@app.get("/users")
async def get_users():
    return {"users": users}

@app.post("/users")
async def create_user(user: UserCreate):
    new_user = {"id": len(users) + 1, "name": user.name, "email": user.email}
    users.append(new_user)
    return {"user": new_user}
