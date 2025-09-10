import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

// GET /api/admin/categories - Get all categories
export async function GET() {
  try {
    const categories = await db.categories.findAll()
    return NextResponse.json({ success: true, data: categories })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error fetching categories" }, { status: 500 })
  }
}

// POST /api/admin/categories - Create new category
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, subtitle, requirements, display_order = 0, is_active = true } = body

    if (!title || !subtitle) {
      return NextResponse.json({ success: false, message: "Title and subtitle are required" }, { status: 400 })
    }

    const category = await db.categories.create({
      title,
      subtitle,
      requirements: requirements || "",
      display_order,
      is_active,
    })

    return NextResponse.json({ success: true, data: category }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error creating category" }, { status: 500 })
  }
}
