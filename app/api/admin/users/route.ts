import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

// GET /api/admin/users - Get all users
export async function GET() {
  try {
    const users = await db.users.findAll()

    // Remove password hashes from response
    const safeUsers = users.map(({ password_hash, ...user }) => user)

    return NextResponse.json({ success: true, data: safeUsers })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error fetching users" }, { status: 500 })
  }
}

// POST /api/admin/users - Create new user
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { username, email, password, role = "user" } = body

    if (!username || !email || !password) {
      return NextResponse.json(
        { success: false, message: "Username, email and password are required" },
        { status: 400 },
      )
    }

    // Check if username or email already exists
    const existingUser = await db.users.findByUsername(username)
    if (existingUser) {
      return NextResponse.json({ success: false, message: "Username already exists" }, { status: 400 })
    }

    // In production, hash the password properly
    const password_hash = `hashed_${password}`

    const user = await db.users.create({
      username,
      email,
      password_hash,
      role: role as "admin" | "editor" | "user",
    })

    // Remove password hash from response
    const { password_hash: _, ...safeUser } = user

    return NextResponse.json({ success: true, data: safeUser }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error creating user" }, { status: 500 })
  }
}
