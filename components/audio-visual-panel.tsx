"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Mic, Camera, Volume2 } from "lucide-react"
import { fetchCareBotData } from "@/lib/api"

interface AudioVisualPanelProps {
  isConnected: boolean
}

export function AudioVisualPanel({ isConnected }: AudioVisualPanelProps) {
  const [cryDetected, setCryDetected] = useState(false)
  const [cryType, setCryType] = useState<string | null>(null)
  const [dangerousObject, setDangerousObject] = useState(false)
  const [audioLevel, setAudioLevel] = useState(0)

  useEffect(() => {
    if (!isConnected) return

    const fetchData = async () => {
      const data = await fetchCareBotData()
      if (data && data.audioVisual) {
        const audioVisual = data.audioVisual

        if (audioVisual.cry_detected !== undefined) {
          setCryDetected(audioVisual.cry_detected)
        }

        if (audioVisual.cry_type) {
          setCryType(audioVisual.cry_type)
        } else if (!audioVisual.cry_detected) {
          setCryType(null)
        }

        if (audioVisual.dangerous_object_detected !== undefined) {
          setDangerousObject(audioVisual.dangerous_object_detected)
        }

        if (audioVisual.audio_level !== undefined) {
          setAudioLevel(audioVisual.audio_level)
        }
      }
    }

    // Fetch initial data
    fetchData()

    // Set up interval to fetch data every 4 seconds
    const interval = setInterval(fetchData, 4000)

    return () => clearInterval(interval)
  }, [isConnected])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Audio Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mic className="w-5 h-5" />
            Audio Analysis
          </CardTitle>
          <CardDescription>Real-time cry detection and audio monitoring</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Baby Cry Detected</span>
            <Badge variant={cryDetected ? "destructive" : "secondary"}>{cryDetected ? "Yes" : "No"}</Badge>
          </div>

          {cryDetected && cryType && (
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Type of Cry</span>
              <Badge variant="outline">{cryType}</Badge>
            </div>
          )}

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Audio Level</span>
              <span>{audioLevel}%</span>
            </div>
            <Progress value={audioLevel} className="h-2" />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <Volume2 className="w-6 h-6 mx-auto text-blue-600 mb-1" />
              <div className="text-sm font-medium">Ambient Noise</div>
              <div className="text-xs text-gray-600">32 dB</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <Mic className="w-6 h-6 mx-auto text-green-600 mb-1" />
              <div className="text-sm font-medium">Voice Activity</div>
              <div className="text-xs text-gray-600">Low</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Visual Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="w-5 h-5" />
            Visual Analysis
          </CardTitle>
          <CardDescription>AI-powered object detection and safety monitoring</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Dangerous Object Detected</span>
            <Badge variant={dangerousObject ? "destructive" : "secondary"}>{dangerousObject ? "Yes" : "No"}</Badge>
          </div>

          {dangerousObject && (
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Object Type</span>
              <Badge variant="destructive">Small Object</Badge>
            </div>
          )}

          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Face Detection</span>
              <Badge variant="default">Active</Badge>
            </div>
            <div className="flex justify-between text-sm">
              <span>Motion Detection</span>
              <Badge variant="default">Active</Badge>
            </div>
            <div className="flex justify-between text-sm">
              <span>Object Recognition</span>
              <Badge variant="default">Active</Badge>
            </div>
          </div>

          <div className="pt-4">
            <div className="text-sm font-medium mb-2">Recent Snapshots</div>
            <div className="grid grid-cols-3 gap-2">
              <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                <Camera className="w-4 h-4 text-gray-400" />
              </div>
              <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                <Camera className="w-4 h-4 text-gray-400" />
              </div>
              <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
                <Camera className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Processing Status */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>AI Processing Status</CardTitle>
          <CardDescription>Real-time analysis performance metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">98.5%</div>
              <div className="text-sm text-purple-600">Audio Accuracy</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">95.2%</div>
              <div className="text-sm text-blue-600">Visual Accuracy</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">45ms</div>
              <div className="text-sm text-green-600">Processing Latency</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">30fps</div>
              <div className="text-sm text-orange-600">Frame Rate</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
