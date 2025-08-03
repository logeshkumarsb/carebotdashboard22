"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield, AlertTriangle, MapPin, Bell } from "lucide-react"
import { fetchCareBotData } from "@/lib/api"

interface GeofencingPanelProps {
  isConnected: boolean
}

interface Alert {
  id: string
  type: string
  message: string
  timestamp: Date
  severity: "low" | "medium" | "high"
}

export function GeofencingPanel({ isConnected }: GeofencingPanelProps) {
  const [isInSafeZone, setIsInSafeZone] = useState(true)
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [lastAlertTime, setLastAlertTime] = useState<Date | null>(null)

  useEffect(() => {
    if (!isConnected) return

    const fetchData = async () => {
      const data = await fetchCareBotData()

      // Update safe zone status from movement data
      if (data && data.movement && data.movement.in_safe_zone !== undefined) {
        setIsInSafeZone(data.movement.in_safe_zone)
      }

      // Process alerts
      if (data && data.alerts && Array.isArray(data.alerts)) {
        const newAlerts = data.alerts
          .filter((alert) => alert.alert_type && alert.message)
          .map((alert) => ({
            id: Math.random().toString(36).substr(2, 9),
            type: alert.alert_type!,
            message: alert.message!,
            timestamp: alert.timestamp ? new Date(alert.timestamp) : new Date(),
            severity: (alert.severity || "medium") as "low" | "medium" | "high",
          }))

        if (newAlerts.length > 0) {
          setAlerts((prev) => [...newAlerts, ...prev].slice(0, 10))
          setLastAlertTime(new Date())
        }
      }
    }

    // Fetch initial data
    fetchData()

    // Set up interval to fetch data every 5 seconds
    const interval = setInterval(fetchData, 5000)

    return () => clearInterval(interval)
  }, [isConnected])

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

  const clearAlerts = () => {
    setAlerts([])
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Safe Zone Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Geo-Fencing Status
          </CardTitle>
          <CardDescription>Real-time safety zone monitoring</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Baby in Safe Zone</span>
            <Badge variant={isInSafeZone ? "default" : "destructive"}>{isInSafeZone ? "Yes" : "No"}</Badge>
          </div>

          <div className="relative w-full h-48 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300">
            {/* Safe zone boundary */}
            <div className="absolute inset-4 border-2 border-green-400 rounded bg-green-50/50">
              <div className="absolute top-2 left-2 text-xs text-green-600 font-medium">Safe Zone</div>
            </div>

            {/* Warning zone */}
            <div className="absolute inset-2 border-2 border-yellow-400 rounded bg-yellow-50/30">
              <div className="absolute top-1 left-1 text-xs text-yellow-600 font-medium">Warning Zone</div>
            </div>

            {/* Baby position indicator */}
            <div
              className={`absolute w-3 h-3 rounded-full border-2 border-white shadow-lg transition-all duration-500 ${
                isInSafeZone ? "bg-green-500" : "bg-red-500"
              }`}
              style={{
                left: isInSafeZone ? "60%" : "15%",
                top: "50%",
                transform: "translate(-50%, -50%)",
              }}
            ></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <MapPin className="w-5 h-5 mx-auto text-green-600 mb-1" />
              <div className="text-sm font-medium">Zone Status</div>
              <div className="text-xs text-gray-600">{isInSafeZone ? "Safe" : "Alert"}</div>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <Shield className="w-5 h-5 mx-auto text-blue-600 mb-1" />
              <div className="text-sm font-medium">Boundary Type</div>
              <div className="text-xs text-gray-600">Rectangular</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alert Management */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Alert Management
              </CardTitle>
              <CardDescription>Recent alerts and notifications</CardDescription>
            </div>
            {alerts.length > 0 && (
              <Button size="sm" variant="outline" onClick={clearAlerts}>
                Clear All
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {lastAlertTime && (
            <div className="mb-4 p-3 bg-blue-50 rounded-lg">
              <div className="text-sm font-medium">Last Alert</div>
              <div className="text-xs text-gray-600">{lastAlertTime.toLocaleString()}</div>
            </div>
          )}

          <div className="space-y-3 max-h-64 overflow-y-auto">
            {alerts.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Shield className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No active alerts</p>
                <p className="text-xs">System monitoring normally</p>
              </div>
            ) : (
              alerts.map((alert) => (
                <div key={alert.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <AlertTriangle
                    className={`w-4 h-4 mt-0.5 ${
                      alert.severity === "high"
                        ? "text-red-500"
                        : alert.severity === "medium"
                          ? "text-yellow-500"
                          : "text-blue-500"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">{alert.type}</span>
                      <Badge variant={getSeverityColor(alert.severity)} className="text-xs">
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-1">{alert.message}</p>
                    <p className="text-xs text-gray-400">{alert.timestamp.toLocaleTimeString()}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Alert Configuration */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Alert Configuration</CardTitle>
          <CardDescription>Customize alert types and sensitivity levels</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium">Cry Detection</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Sensitivity</span>
                  <Badge variant="outline">High</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Auto-Response</span>
                  <Badge variant="default">Enabled</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium">Movement Alerts</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Zone Breach</span>
                  <Badge variant="default">Enabled</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Unusual Activity</span>
                  <Badge variant="default">Enabled</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium">Safety Alerts</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Object Detection</span>
                  <Badge variant="default">Enabled</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Posture Alerts</span>
                  <Badge variant="default">Enabled</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
