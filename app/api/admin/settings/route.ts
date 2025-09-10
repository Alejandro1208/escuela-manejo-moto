import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

// GET /api/admin/settings - Get all settings
export async function GET() {
  try {
    const settings = await db.settings.findAll()

    // Convert to key-value object for easier frontend consumption
    const settingsObject = settings.reduce(
      (acc, setting) => {
        acc[setting.setting_key] = setting.setting_value
        return acc
      },
      {} as Record<string, string>,
    )

    return NextResponse.json({ success: true, data: settingsObject })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error fetching settings" }, { status: 500 })
  }
}

// POST /api/admin/settings - Update multiple settings
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Update each setting
    const promises = Object.entries(body).map(([key, value]) => {
      const type = key.includes("color") ? "color" : key.includes("image") || key.includes("logo") ? "image" : "text"
      return db.settings.upsert(key, value as string, type)
    })

    await Promise.all(promises)

    return NextResponse.json({ success: true, message: "Settings updated" })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error updating settings" }, { status: 500 })
  }
}
