import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

// GET /api/admin/categories/[id] - Get category by ID
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    const category = await db.categories.findById(id)

    if (!category) {
      return NextResponse.json({ success: false, message: "Category not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: category })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error fetching category" }, { status: 500 })
  }
}

// PUT /api/admin/categories/[id] - Update category
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    const body = await request.json()

    const category = await db.categories.update(id, body)

    if (!category) {
      return NextResponse.json({ success: false, message: "Category not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: category })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error updating category" }, { status: 500 })
  }
}

// DELETE /api/admin/categories/[id] - Delete category
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    const deleted = await db.categories.delete(id)

    if (!deleted) {
      return NextResponse.json({ success: false, message: "Category not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, message: "Category deleted" })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error deleting category" }, { status: 500 })
  }
}
