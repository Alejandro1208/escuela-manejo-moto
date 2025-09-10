import { NextResponse } from "next/server"

// POST /api/admin/auth/logout - Logout user
export async function POST() {
  try {
    // In production, you might want to blacklist the token
    // For now, we just return success and let the client handle token removal

    return NextResponse.json({
      success: true,
      message: "Logged out successfully",
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Logout failed" }, { status: 500 })
  }
}
