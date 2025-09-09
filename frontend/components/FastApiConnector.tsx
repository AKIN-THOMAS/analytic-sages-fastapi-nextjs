"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Server, Plus, RefreshCw } from "lucide-react"

interface User {
  id: number
  name: string
  email: string
}

interface ApiResponse {
  message?: string
  users?: User[]
  user?: User
  error?: string
}

export default function FastAPIConnector() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [newUser, setNewUser] = useState({ name: "", email: "" })

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"

  const handleApiCall = async (endpoint: string, options: RequestInit = {}) => {
    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
        ...options,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data: ApiResponse = await response.json()
      return data
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred"
      setError(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
      const data = await handleApiCall("/users")
      if (data.users) {
        setUsers(data.users)
        setSuccess("Users fetched successfully!")
      }
    } catch (err) {
      console.error("Failed to fetch users:", err)
    }
  }

  const createUser = async () => {
    if (!newUser.name || !newUser.email) {
      setError("Please fill in both name and email")
      return
    }

    try {
      const data = await handleApiCall("/users", {
        method: "POST",
        body: JSON.stringify(newUser),
      })

      if (data.user) {
        setUsers((prev) => [...prev, data.user!])
        setNewUser({ name: "", email: "" })
        setSuccess("User created successfully!")
      }
    } catch (err) {
      console.error("Failed to create user:", err)
    }
  }

  const testConnection = async () => {
    try {
      const data = await handleApiCall("/health")
      setSuccess(data.message || "Connection successful!")
    } catch (err) {
      console.error("Connection test failed:", err)
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground"> Simple Next.js ↔ FastAPI Connector</h1>
        </div>

        {/* Connection Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="h-5 w-5" />
              Connection Test
            </CardTitle>
            <CardDescription>Test the connection to your FastAPI backend at: {API_BASE_URL}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={testConnection} disabled={loading} className="w-full">
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Server className="h-4 w-4 mr-2" />}
              Test Connection
            </Button>
          </CardContent>
        </Card>

        {/* Status Messages */}
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert>
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        {/* Create User Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Create New User
            </CardTitle>
            <CardDescription>Add a new user via POST request to /users</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={newUser.name}
                  onChange={(e) => setNewUser((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter user name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="Enter user email"
                />
              </div>
            </div>
            <Button onClick={createUser} disabled={loading} className="w-full">
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Plus className="h-4 w-4 mr-2" />}
              Create User
            </Button>
          </CardContent>
        </Card>

        {/* Users List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <RefreshCw className="h-5 w-5" />
                Users List
              </div>
              <Button variant="outline" onClick={fetchUsers} disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
              </Button>
            </CardTitle>
            <CardDescription>Fetch users via GET request to /users</CardDescription>
          </CardHeader>
          <CardContent>
            {users.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No users found. Click "Fetch Users" or create a new user.
              </p>
            ) : (
              <div className="space-y-3">
                {users.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                    <div className="text-sm text-muted-foreground">ID: {user.id}</div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* API Documentation
        <Card>
          <CardHeader>
            <CardTitle>Expected FastAPI Endpoints</CardTitle>
            <CardDescription>Your FastAPI backend should implement these endpoints:</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              readOnly
              value={`# FastAPI Backend Example

@app.get("/health")
async def health_check():
    return {"message": "FastAPI backend is running!"}

@app.get("/users")
async def get_users():
    return {"users": [{"id": 1, "name": "John Doe", "email": "john@example.com"}]}

@app.post("/users")
async def create_user(user: UserCreate):
    # Create user logic here
    return {"user": {"id": 2, "name": user.name, "email": user.email}}

# Don't forget to add CORS middleware:
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)`}
              className="font-mono text-sm h-64"
            />
          </CardContent>
        </Card> */}
      </div>
    </div>
  )
}
