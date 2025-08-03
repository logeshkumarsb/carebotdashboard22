"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Database, Users, Zap } from "lucide-react"

interface MetricsGridProps {
  dataPoints: number
  isConnected: boolean
}

export function MetricsGrid({ dataPoints, isConnected }: MetricsGridProps) {
  const metrics = [
    {
      title: "Total Data Points",
      value: dataPoints.toLocaleString(),
      change: "+12.5%",
      icon: Database,
      color: "text-blue-600",
    },
    {
      title: "Active Connections",
      value: isConnected ? "1" : "0",
      change: isConnected ? "Connected" : "Disconnected",
      icon: Users,
      color: "text-green-600",
    },
    {
      title: "Processing Rate",
      value: isConnected ? "5.2/sec" : "0/sec",
      change: isConnected ? "Real-time" : "Paused",
      icon: Zap,
      color: "text-purple-600",
    },
    {
      title: "Storage Growth",
      value: `${Math.floor(dataPoints / 1000)}MB`,
      change: "+8.3%",
      icon: TrendingUp,
      color: "text-orange-600",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
            <metric.icon className={`h-4 w-4 ${metric.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value}</div>
            <p className="text-xs text-muted-foreground">{metric.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
