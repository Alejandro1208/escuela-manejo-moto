import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

// GET /api/admin/courses/[id] - Get course by ID
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    const course = await db.courses.findById(id)

    if (!course) {
      return NextResponse.json({ success: false, message: "Course not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: course })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error fetching course" }, { status: 500 })
  }
}

// PUT /api/admin/courses/[id] - Update course
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    const body = await request.json()

    // Convert numeric fields
    if (body.price !== undefined) body.price = Number.parseFloat(body.price)
    if (body.duration_hours !== undefined) body.duration_hours = Number.parseInt(body.duration_hours)

    const course = await db.courses.update(id, body)

    if (!course) {
      return NextResponse.json({ success: false, message: "Course not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: course })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error updating course" }, { status: 500 })
  }
}

// DELETE /api/admin/courses/[id] - Delete course
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    const deleted = await db.courses.delete(id)

    if (!deleted) {
      return NextResponse.json({ success: false, message: "Course not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, message: "Course deleted" })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error deleting course" }, { status: 500 })
  }
}
