"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Volume2, Activity, AlertTriangle, Heart } from "lucide-react"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface HistoryPanelProps {
  isConnected: boolean
}

interface CryEvent {
  id: string
  timestamp: Date
  type: string
  duration: number
  resolved: boolean
}

interface MovementEvent {
  id: string
  timestamp: Date
  location: string
  activity: string
}

interface VitalReading {
  timestamp: string
  heartRate: number
  respiratoryRate: number
  temperature: number
}

interface AlertEvent {
  id: string
  timestamp: Date
  type: string
  severity: "low" | "medium" | "high"
  message: string
  resolved: boolean
}

export function HistoryPanel({ isConnected }: HistoryPanelProps) {
  const [cryHistory, setCryHistory] = useState<CryEvent[]>([])
  const [movementHistory, setMovementHistory] = useState<MovementEvent[]>([])
  const [vitalsHistory, setVitalsHistory] = useState<VitalReading[]>([])
  const [alertHistory, setAlertHistory] = useState<AlertEvent[]>([])

  useEffect(() => {
    // Initialize with sample historical data
    const now = new Date()

    // Sample cry events
    setCryHistory([
      {
        id: "1",
        timestamp: new Date(now.getTime() - 3600000),
        type: "Hungry",
        duration: 120,
        resolved: true,
      },
      {
        id: "2",
        timestamp: new Date(now.getTime() - 7200000),
        type: "Discomfort",
        duration: 45,
        resolved: true,
      },
      {
        id: "3",
        timestamp: new Date(now.getTime() - 10800000),
        type: "Sleepy",
        duration: 30,
        resolved: true,
      },
    ])

    // Sample movement events
    setMovementHistory([
      {
        id: "1",
        timestamp: new Date(now.getTime() - 1800000),
        location: "Crib",
        activity: "Rolling over",
      },
      {
        id: "2",
        timestamp: new Date(now.getTime() - 3600000),
        location: "Play area",
        activity: "Sitting up",
      },
      {
        id: "3",
        timestamp: new Date(now.getTime() - 5400000),
        location: "Crib",
        activity: "Sleeping",
      },
    ])

    // Sample vitals data
    const vitalsData = []
    for (let i = 23; i >= 0; i--) {
      vitalsData.push({
        timestamp: new Date(now.getTime() - i * 3600000).toLocaleTimeString(),
        heartRate: 110 + Math.floor(Math.random() * 20),
        respiratoryRate: 25 + Math.floor(Math.random() * 10),
        temperature: 36.5 + Math.random() * 0.8,
      })
    }
    setVitalsHistory(vitalsData)

    // Sample alert events
    setAlertHistory([
      {
        id: "1",
        timestamp: new Date(now.getTime() - 1800000),
        type: "Cry Alert",
        severity: "medium",
        message: "Baby crying detected - Hungry type",
        resolved: true,
      },
      {
        id: "2",
        timestamp: new Date(now.getTime() - 5400000),
        type: "Safety Alert",
        severity: "high",
        message: "Baby approaching unsafe area",
        resolved: true,
      },
      {
        id: "3",
        timestamp: new Date(now.getTime() - 7200000),
        type: "Movement Alert",
        severity: "low",
        message: "Unusual movement pattern detected",
        resolved: true,
      },
    ])
  }, [])

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="cry-log" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="cry-log">Cry Log</TabsTrigger>
          <TabsTrigger value="movement">Movement</TabsTrigger>
          <TabsTrigger value="vitals">Vitals Chart</TabsTrigger>
          <TabsTrigger value="alerts">Alert History</TabsTrigger>
        </TabsList>

        <TabsContent value="cry-log" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Volume2 className="w-5 h-5" />
                Cry Log with Timestamps
              </CardTitle>
              <CardDescription>Detailed history of crying episodes and their resolution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {cryHistory.map((event) => (
                  <div key={event.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                        <Volume2 className="w-6 h-6 text-pink-600" />
                      </div>
                      <div>
                        <div className="font-medium">{event.type} Cry</div>
                        <div className="text-sm text-gray-600">{event.timestamp.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">Duration: {event.duration} seconds</div>
                      </div>
                    </div>
                    <Badge variant={event.resolved ? "default" : "destructive"}>
                      {event.resolved ? "Resolved" : "Active"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="movement" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Movement Tracking Timeline
              </CardTitle>
              <CardDescription>Baby's movement patterns and location history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {movementHistory.map((event) => (
                  <div key={event.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Activity className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{event.activity}</div>
                      <div className="text-sm text-gray-600">Location: {event.location}</div>
                      <div className="text-sm text-gray-500">{event.timestamp.toLocaleString()}</div>
                    </div>
                    <Badge variant="outline">{event.location}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vitals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5" />
                Vitals History Chart
              </CardTitle>
              <CardDescription>24-hour trend of baby's vital signs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={vitalsHistory}>
                    <XAxis dataKey="timestamp" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "6px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="heartRate"
                      stroke="#ef4444"
                      strokeWidth={2}
                      name="Heart Rate (BPM)"
                    />
                    <Line
                      type="monotone"
                      dataKey="respiratoryRate"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      name="Respiratory Rate (BrPM)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <div className="text-lg font-bold text-red-600">
                    {Math.round(vitalsHistory.reduce((sum, v) => sum + v.heartRate, 0) / vitalsHistory.length)}
                  </div>
                  <div className="text-sm text-red-600">Avg Heart Rate</div>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">
                    {Math.round(vitalsHistory.reduce((sum, v) => sum + v.respiratoryRate, 0) / vitalsHistory.length)}
                  </div>
                  <div className="text-sm text-blue-600">Avg Respiratory</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-lg font-bold text-green-600">
                    {(vitalsHistory.reduce((sum, v) => sum + v.temperature, 0) / vitalsHistory.length).toFixed(1)}°C
                  </div>
                  <div className="text-sm text-green-600">Avg Temperature</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Alert History
                  </CardTitle>
                  <CardDescription>Last 5 alert events and their resolution status</CardDescription>
                </div>
                <Button size="sm" variant="outline">
                  Export Log
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {alertHistory.map((alert) => (
                  <div key={alert.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        alert.severity === "high"
                          ? "bg-red-100"
                          : alert.severity === "medium"
                            ? "bg-yellow-100"
                            : "bg-blue-100"
                      }`}
                    >
                      <AlertTriangle
                        className={`w-6 h-6 ${
                          alert.severity === "high"
                            ? "text-red-600"
                            : alert.severity === "medium"
                              ? "text-yellow-600"
                              : "text-blue-600"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{alert.type}</span>
                        <Badge variant={getSeverityColor(alert.severity)}>{alert.severity}</Badge>
                        <Badge variant={alert.resolved ? "default" : "destructive"}>
                          {alert.resolved ? "Resolved" : "Active"}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{alert.message}</p>
                      <p className="text-xs text-gray-500">{alert.timestamp.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
