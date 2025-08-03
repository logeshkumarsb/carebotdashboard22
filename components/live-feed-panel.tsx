"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Camera, Video, Volume2, AlertTriangle, Shield } from "lucide-react"

interface LiveFeedPanelProps {
  isConnected: boolean
}

export function LiveFeedPanel({ isConnected }: LiveFeedPanelProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Live Video Feed */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="w-5 h-5" />
            Live Video Feed
          </CardTitle>
          <CardDescription>Real-time camera view of baby's room</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center relative overflow-hidden">
            {isConnected ? (
              <>
                <img
                  src="/placeholder.svg?height=400&width=600"
                  alt="Live baby monitor feed"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge variant="destructive" className="bg-red-600">
                    ● LIVE
                  </Badge>
                  <Badge variant="secondary">HD 1080p</Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="default" className="bg-green-600">
                    Baby Detected
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4 text-white text-sm bg-black/50 px-2 py-1 rounded">
                  {new Date().toLocaleTimeString()}
                </div>
              </>
            ) : (
              <div className="text-center text-gray-400">
                <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Camera feed unavailable</p>
                <p className="text-sm">Connect to view live feed</p>
              </div>
            )}
          </div>
          <div className="flex justify-between items-center mt-4">
            <div className="flex gap-2">
              <Button size="sm" variant="outline">
                <Video className="w-4 h-4 mr-2" />
                Record
              </Button>
              <Button size="sm" variant="outline">
                <Camera className="w-4 h-4 mr-2" />
                Snapshot
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4" />
              <span className="text-sm">Audio: ON</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Status */}
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Current Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Baby Detected</span>
              <Badge variant="default">Yes</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Posture</span>
              <Badge variant="secondary">Sleeping</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Cry Status</span>
              <Badge variant="secondary">No</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Safe Zone</span>
              <Badge variant="default">Inside</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isConnected ? (
              <div className="text-center py-4">
                <Shield className="w-8 h-8 mx-auto text-green-600 mb-2" />
                <p className="text-sm text-green-600 font-medium">All Clear</p>
                <p className="text-xs text-gray-500">No active alerts</p>
              </div>
            ) : (
              <div className="text-center py-4">
                <AlertTriangle className="w-8 h-8 mx-auto text-red-600 mb-2" />
                <p className="text-sm text-red-600 font-medium">Connection Lost</p>
                <p className="text-xs text-gray-500">Unable to monitor</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
