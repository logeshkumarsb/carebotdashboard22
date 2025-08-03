"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Music, Play, Pause, SkipForward, Video, Volume2 } from "lucide-react"

interface EntertainmentPanelProps {
  isConnected: boolean
}

export function EntertainmentPanel({ isConnected }: EntertainmentPanelProps) {
  const [isLullabyPlaying, setIsLullabyPlaying] = useState(false)
  const [currentLullaby, setCurrentLullaby] = useState("Twinkle Twinkle Little Star")
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [screenMessage, setScreenMessage] = useState("")
  const [volume, setVolume] = useState(50)

  const lullabies = [
    "Twinkle Twinkle Little Star",
    "Brahms' Lullaby",
    "Rock-a-Bye Baby",
    "Hush Little Baby",
    "Golden Slumbers",
    "All Through the Night",
  ]

  const videos = ["Colorful Shapes", "Gentle Animals", "Floating Bubbles", "Nature Sounds", "Classical Music Visuals"]

  useEffect(() => {
    if (!isConnected) {
      setIsLullabyPlaying(false)
      setIsVideoPlaying(false)
      return
    }

    // Simulate automatic entertainment based on baby's state
    const interval = setInterval(() => {
      if (Math.random() < 0.1) {
        const messages = ["Sweet Dreams 💤", "You're Loved ❤️", "Sleep Tight 🌙", "Good Night ⭐", ""]
        setScreenMessage(messages[Math.floor(Math.random() * messages.length)])
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [isConnected])

  const toggleLullaby = () => {
    setIsLullabyPlaying(!isLullabyPlaying)
  }

  const nextLullaby = () => {
    const currentIndex = lullabies.indexOf(currentLullaby)
    const nextIndex = (currentIndex + 1) % lullabies.length
    setCurrentLullaby(lullabies[nextIndex])
  }

  const toggleVideo = () => {
    setIsVideoPlaying(!isVideoPlaying)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Audio Entertainment */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Music className="w-5 h-5" />
            Audio Entertainment
          </CardTitle>
          <CardDescription>Soothing sounds and lullabies for baby</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Lullaby Playing</span>
            <Badge variant={isLullabyPlaying ? "default" : "secondary"}>{isLullabyPlaying ? "Yes" : "No"}</Badge>
          </div>

          {isLullabyPlaying && (
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
                  <Music className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="font-medium text-blue-900">{currentLullaby}</div>
                  <div className="text-sm text-blue-600">Now Playing</div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <Button size="sm" variant="outline" onClick={toggleLullaby}>
                  <Pause className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={nextLullaby}>
                  <SkipForward className="w-4 h-4" />
                </Button>
                <div className="flex items-center gap-2 ml-auto">
                  <Volume2 className="w-4 h-4" />
                  <span className="text-sm">{volume}%</span>
                </div>
              </div>

              <div className="w-full bg-blue-200 rounded-full h-1">
                <div className="bg-blue-600 h-1 rounded-full" style={{ width: "35%" }}></div>
              </div>
            </div>
          )}

          {!isLullabyPlaying && (
            <div className="text-center py-6">
              <Button onClick={toggleLullaby} className="flex items-center gap-2">
                <Play className="w-4 h-4" />
                Start Lullaby
              </Button>
            </div>
          )}

          <div className="space-y-2">
            <h4 className="font-medium text-sm">Available Lullabies</h4>
            <div className="grid grid-cols-1 gap-1">
              {lullabies.map((lullaby, index) => (
                <div
                  key={index}
                  className={`text-xs p-2 rounded cursor-pointer transition-colors ${
                    lullaby === currentLullaby ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"
                  }`}
                  onClick={() => setCurrentLullaby(lullaby)}
                >
                  {lullaby}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Visual Entertainment */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="w-5 h-5" />
            Visual Entertainment
          </CardTitle>
          <CardDescription>Calming visuals and interactive content</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Video Distractor Playing</span>
            <Badge variant={isVideoPlaying ? "default" : "secondary"}>{isVideoPlaying ? "Yes" : "No"}</Badge>
          </div>

          <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center relative overflow-hidden">
            {isVideoPlaying ? (
              <>
                <img
                  src="/placeholder.svg?height=200&width=300"
                  alt="Baby entertainment video"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <div className="absolute bottom-2 left-2 text-white text-xs bg-black/50 px-2 py-1 rounded">
                  Colorful Shapes
                </div>
              </>
            ) : (
              <div className="text-center text-gray-400">
                <Video className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No video playing</p>
              </div>
            )}
          </div>

          <div className="flex justify-center">
            <Button onClick={toggleVideo} variant={isVideoPlaying ? "destructive" : "default"}>
              {isVideoPlaying ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Stop Video
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Start Video
                </>
              )}
            </Button>
          </div>

          {screenMessage && (
            <div className="p-4 bg-pink-50 rounded-lg text-center">
              <div className="text-lg font-medium text-pink-800">{screenMessage}</div>
              <div className="text-sm text-pink-600">Screen Message</div>
            </div>
          )}

          <div className="space-y-2">
            <h4 className="font-medium text-sm">Available Videos</h4>
            <div className="grid grid-cols-1 gap-1">
              {videos.map((video, index) => (
                <div key={index} className="text-xs p-2 rounded hover:bg-gray-100 cursor-pointer transition-colors">
                  {video}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Entertainment Controls */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Smart Entertainment Controls</CardTitle>
          <CardDescription>Automated entertainment based on baby's mood and activity</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium">Auto-Play Settings</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">When Crying</span>
                  <Badge variant="default">Lullaby</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">When Awake</span>
                  <Badge variant="default">Visuals</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Bedtime Mode</span>
                  <Badge variant="secondary">Disabled</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium">Volume Control</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Current Volume</span>
                  <Badge variant="outline">{volume}%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Auto-Adjust</span>
                  <Badge variant="default">Enabled</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Night Mode</span>
                  <Badge variant="secondary">Off</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium">Schedule</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Morning (6-12)</span>
                  <Badge variant="default">Active</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Afternoon (12-18)</span>
                  <Badge variant="default">Active</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Evening (18-22)</span>
                  <Badge variant="secondary">Quiet</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
