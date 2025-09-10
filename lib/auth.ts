// Authentication utilities and middleware
import type { NextRequest } from "next/server"

export interface AuthUser {
  id: number
  username: string
  email: string
  role: "admin" | "editor" | "user"
}

// Mock JWT token validation - in production, use proper JWT library
export function validateToken(token: string): AuthUser | null {
  try {
    // Mock validation - in production, verify JWT signature
    if (token.startsWith("mock-admin-token-")) {
      return {
        id: 1,
        username: "admin",
        email: "admin@motoscuela.com",
        role: "admin",
      }
    }
    return null
  } catch {
    return null
  }
}

// Extract token from request headers
export function getTokenFromRequest(request: NextRequest): string | null {
  const authHeader = request.headers.get("authorization")
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.substring(7)
  }

  // Also check cookies for browser requests
  const tokenCookie = request.cookies.get("admin_token")
  return tokenCookie?.value || null
}

// Verify if user has required role
export function hasRole(user: AuthUser, requiredRole: "admin" | "editor" | "user"): boolean {
  const roleHierarchy = { admin: 3, editor: 2, user: 1 }
  return roleHierarchy[user.role] >= roleHierarchy[requiredRole]
}

// Generate mock token - in production, use proper JWT
export function generateToken(user: AuthUser): string {
  return `mock-admin-token-${user.id}-${Date.now()}`
}
