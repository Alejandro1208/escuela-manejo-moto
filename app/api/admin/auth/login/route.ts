import { type NextRequest, NextResponse } from "next/server"

// Mock authentication - in production, use proper password hashing and JWT
const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "admin", // In production, this should be hashed
}

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()

    // Validate credentials
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      // In production, generate a proper JWT token
      const token = "mock-admin-token-" + Date.now()

      return NextResponse.json({
        success: true,
        token,
        user: {
          username,
          role: "admin",
        },
      })
    } else {
      return NextResponse.json({ success: false, message: "Credenciales inválidas" }, { status: 401 })
    }
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error del servidor" }, { status: 500 })
  }
}
