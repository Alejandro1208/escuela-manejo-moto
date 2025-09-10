import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

// POST /api/contact - Submit contact form
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, message: "Name, email and message are required" }, { status: 400 })
    }

    const submission = await db.contactSubmissions.create({
      name,
      email,
      subject: subject || "",
      message,
      is_read: false,
    })

    return NextResponse.json(
      {
        success: true,
        message: "Mensaje enviado correctamente",
        data: submission,
      },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error sending message" }, { status: 500 })
  }
}
