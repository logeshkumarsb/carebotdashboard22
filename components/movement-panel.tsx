"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Navigation, RotateCcw } from "lucide-react"
import { fetchCareBotData } from "@/lib/api"

interface MovementPanelProps {
  isConnected: boolean
}

export function MovementPanel({ isConnected }: MovementPanelProps) {
  const [babyLocation, setBabyLocation] = useState({ x: 150, y: 100 })
  const [robotLocation, setRobotLocation] = useState({ x: 200, y: 150 })
  const [babyPosture, setBabyPosture] = useState("Sleeping")
  const [neckAngle, setNeckAngle] = useState(0)
  const [robotStatus, setRobotStatus] = useState("Following baby")

  useEffect(() => {
    if (!isConnected) return

    const fetchData = async () => {
      const data = await fetchCareBotData()
      if (data && data.movement) {
        const movement = data.movement

        if (movement.baby_location_x !== undefined && movement.baby_location_y !== undefined) {
          setBabyLocation({
            x: movement.baby_location_x,
            y: movement.baby_location_y,
          })
        }

        if (movement.robot_location_x !== undefined && movement.robot_location_y !== undefined) {
          setRobotLocation({
            x: movement.robot_location_x,
            y: movement.robot_location_y,
          })
        }

        if (movement.baby_posture) {
          setBabyPosture(movement.baby_posture)
        }

        if (movement.neck_orientation_angle !== undefined) {
          setNeckAngle(movement.neck_orientation_angle)
        }

        if (movement.robot_status) {
          setRobotStatus(movement.robot_status)
        }
      }
    }

    // Fetch initial data
    fetchData()

    // Set up interval to fetch data every 3 seconds
    const interval = setInterval(fetchData, 3000)

    return () => clearInterval(interval)
  }, [isConnected])

  const getPostureBadgeVariant = (posture: string) => {
    switch (posture) {
      case "Face Down":
        return "destructive"
      case "Not Detected":
        return "secondary"
      default:
        return "default"
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Room Map */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Room Layout & Positioning
          </CardTitle>
          <CardDescription>Real-time location tracking within the room</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative w-full h-64 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 overflow-hidden">
            {/* Room boundaries */}
            <div className="absolute inset-4 border-2 border-blue-300 rounded bg-blue-50/30">
              <div className="absolute top-2 left-2 text-xs text-blue-600 font-medium">Safe Zone</div>
            </div>

            {/* Crib */}
            <div className="absolute top-8 right-8 w-16 h-12 bg-brown-200 border border-brown-400 rounded">
              <div className="text-xs text-center mt-1 text-brown-700">Crib</div>
            </div>

            {/* Baby position */}
            {isConnected && (
              <div
                className="absolute w-4 h-4 bg-pink-500 rounded-full border-2 border-white shadow-lg transition-all duration-500"
                style={{
                  left: `${babyLocation.x}px`,
                  top: `${babyLocation.y}px`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-pink-600 whitespace-nowrap">
                  Baby
                </div>
              </div>
            )}

            {/* Robot position */}
            {isConnected && (
              <div
                className="absolute w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg transition-all duration-500"
                style={{
                  left: `${robotLocation.x}px`,
                  top: `${robotLocation.y}px`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-blue-600 whitespace-nowrap">
                  Robot
                </div>
              </div>
            )}

            {/* Coordinates display */}
            <div className="absolute bottom-2 left-2 text-xs text-gray-600 bg-white px-2 py-1 rounded">
              Baby: ({Math.round(babyLocation.x)}, {Math.round(babyLocation.y)})
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Movement Details */}
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Baby Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Posture</span>
              <Badge variant={getPostureBadgeVariant(babyPosture)}>{babyPosture}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Location</span>
              <Badge variant="secondary">Room Center</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Movement</span>
              <Badge variant="default">Minimal</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <RotateCcw className="w-4 h-4" />
              Camera Control
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Neck Orientation</span>
              <Badge variant="outline">{Math.round(neckAngle)}°</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Servo Position</span>
              <Badge variant="secondary">Center</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Auto-Track</span>
              <Badge variant="default">Enabled</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Navigation className="w-4 h-4" />
              Robot Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Current Mode</span>
              <Badge variant="default">{robotStatus}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Distance to Baby</span>
              <Badge variant="outline">
                {Math.round(
                  Math.sqrt(
                    Math.pow(babyLocation.x - robotLocation.x, 2) + Math.pow(babyLocation.y - robotLocation.y, 2),
                  ),
                )}
                cm
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
