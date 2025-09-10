import { type NextRequest, NextResponse } from "next/server"
import { validateToken, getTokenFromRequest, type AuthUser } from "./auth"

// Authentication middleware for API routes
export function withAuth(handler: (request: NextRequest, user: AuthUser) => Promise<NextResponse>) {
  return async (request: NextRequest) => {
    const token = getTokenFromRequest(request)

    if (!token) {
      return NextResponse.json({ success: false, message: "Authentication required" }, { status: 401 })
    }

    const user = validateToken(token)
    if (!user) {
      return NextResponse.json({ success: false, message: "Invalid token" }, { status: 401 })
    }

    return handler(request, user)
  }
}

// Role-based authorization middleware
export function withRole(requiredRole: "admin" | "editor" | "user") {
  return (handler: (request: NextRequest, user: AuthUser) => Promise<NextResponse>) =>
    withAuth(async (request: NextRequest, user: AuthUser) => {
      const roleHierarchy = { admin: 3, editor: 2, user: 1 }
      if (roleHierarchy[user.role] < roleHierarchy[requiredRole]) {
        return NextResponse.json({ success: false, message: "Insufficient permissions" }, { status: 403 })
      }

      return handler(request, user)
    })
}
