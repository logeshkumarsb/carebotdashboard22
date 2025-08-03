"use client"

import { Badge } from "@/components/ui/badge"
import { Wifi, WifiOff } from "lucide-react"

interface RealtimeStatusProps {
  isConnected: boolean
  lastUpdate: Date | null
}

export function RealtimeStatus({ isConnected, lastUpdate }: RealtimeStatusProps) {
  return (
    <div className="flex items-center gap-2">
      {isConnected ? (
        <>
          <Wifi className="w-4 h-4 text-green-600" />
          <Badge variant="default" className="bg-green-600">
            Connected
          </Badge>
        </>
      ) : (
        <>
          <WifiOff className="w-4 h-4 text-red-600" />
          <Badge variant="destructive">Disconnected</Badge>
        </>
      )}
      {lastUpdate && <span className="text-xs text-gray-500">Last: {lastUpdate.toLocaleTimeString()}</span>}
    </div>
  )
}
