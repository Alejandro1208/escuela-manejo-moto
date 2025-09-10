import { NextResponse } from "next/server"
import { db } from "@/lib/db"

// GET /api/settings - Get public site settings
export async function GET() {
  try {
    const settings = await db.settings.findAll()

    // Convert to key-value object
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
