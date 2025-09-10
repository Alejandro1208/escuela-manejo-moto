import { NextResponse } from "next/server"
import { db } from "@/lib/db"

// GET /api/courses - Get all active courses with categories (public endpoint)
export async function GET() {
  try {
    const [categories, courses] = await Promise.all([db.categories.findAll(), db.courses.findAll()])

    // Filter active items and group courses by category
    const activeCategories = categories
      .filter((cat) => cat.is_active)
      .map((category) => ({
        ...category,
        courses: courses
          .filter((course) => course.category_id === category.id && course.is_active)
          .sort((a, b) => a.display_order - b.display_order),
      }))
      .sort((a, b) => a.display_order - b.display_order)

    return NextResponse.json({ success: true, data: activeCategories })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error fetching courses" }, { status: 500 })
  }
}
