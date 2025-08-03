import { NextResponse } from "next/server"

// Simulate real-time data endpoint
export async function GET() {
  const data = {
    timestamp: new Date().toISOString(),
    value: Math.floor(Math.random() * 100) + 20,
    source: "api-endpoint",
    status: "active",
  }

  return NextResponse.json(data)
}

export async function POST(request: Request) {
  const body = await request.json()

  // Simulate storing data to cloud database
  console.log("Storing data to cloud:", body)

  return NextResponse.json({
    success: true,
    id: Math.random().toString(36).substr(2, 9),
    stored_at: new Date().toISOString(),
  })
}
