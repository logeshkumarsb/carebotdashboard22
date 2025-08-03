import { NextResponse } from "next/server"

// WebSocket endpoint for real-time data streaming
export async function GET() {
  return NextResponse.json({
    message: "WebSocket endpoint for real-time data streaming",
    endpoints: {
      connect: "/api/websocket/connect",
      subscribe: "/api/websocket/subscribe",
      unsubscribe: "/api/websocket/unsubscribe",
    },
  })
}
