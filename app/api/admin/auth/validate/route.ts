import { type NextRequest, NextResponse } from "next/server"
import { validateToken, getTokenFromRequest } from "@/lib/auth"

// GET /api/admin/auth/validate - Validate authentication token
export async function GET(request: NextRequest) {
  try {
    const token = getTokenFromRequest(request)

    if (!token) {
      return NextResponse.json({ success: false, message: "No token provided" }, { status: 401 })
    }

    const user = validateToken(token)
    if (!user) {
      return NextResponse.json({ success: false, message: "Invalid token" }, { status: 401 })
    }

    return NextResponse.json({
      success: true,
      user,
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Token validation failed" }, { status: 500 })
  }
}
