import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

// GET /api/admin/courses - Get all courses
export async function GET() {
  try {
    const courses = await db.courses.findAll()
    return NextResponse.json({ success: true, data: courses })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error fetching courses" }, { status: 500 })
  }
}

// POST /api/admin/courses - Create new course
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      category_id,
      title,
      description,
      price,
      duration_hours,
      whatsapp_message,
      display_order = 0,
      is_active = true,
    } = body

    if (!category_id || !title || !description || price === undefined) {
      return NextResponse.json({ success: false, message: "Required fields missing" }, { status: 400 })
    }

    const course = await db.courses.create({
      category_id,
      title,
      description,
      price: Number.parseFloat(price),
      duration_hours: Number.parseInt(duration_hours) || 0,
      whatsapp_message: whatsapp_message || "",
      display_order,
      is_active,
    })

    return NextResponse.json({ success: true, data: course }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error creating course" }, { status: 500 })
  }
}
