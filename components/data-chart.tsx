"use client"

import { useEffect, useState } from "react"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface DataPoint {
  time: string
  value: number
  timestamp: number
}

interface DataChartProps {
  isConnected: boolean
}

export function DataChart({ isConnected }: DataChartProps) {
  const [data, setData] = useState<DataPoint[]>([])

  useEffect(() => {
    if (!isConnected) return

    const interval = setInterval(() => {
      const now = new Date()
      const newPoint: DataPoint = {
        time: now.toLocaleTimeString(),
        value: Math.floor(Math.random() * 100) + 20,
        timestamp: now.getTime(),
      }

      setData((prev) => {
        const updated = [...prev, newPoint]
        // Keep only last 20 points
        return updated.slice(-20)
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isConnected])

  if (!isConnected) {
    return (
      <div className="h-[300px] flex items-center justify-center text-gray-500">
        <div className="text-center">
          <div className="text-lg font-medium">No Data Connection</div>
          <div className="text-sm">Connect to start receiving real-time data</div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="time" tick={{ fontSize: 12 }} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            labelStyle={{ color: "#374151" }}
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "6px",
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#2563eb"
            strokeWidth={2}
            dot={{ fill: "#2563eb", strokeWidth: 2, r: 3 }}
            activeDot={{ r: 5, stroke: "#2563eb", strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
