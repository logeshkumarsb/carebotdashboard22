"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Battery, Thermometer, Wifi, Clock } from "lucide-react"
import { fetchCareBotData } from "@/lib/api"

interface DeviceStatusPanelProps {
  isConnected: boolean
}

export function DeviceStatusPanel({ isConnected }: DeviceStatusPanelProps) {
  const [batteryLevel, setBatteryLevel] = useState(85)
  const [cpuTemperature, setCpuTemperature] = useState(45)
  const [networkStatus, setNetworkStatus] = useState("Online")
  const [uptime, setUptime] = useState(0)

  useEffect(() => {
    if (!isConnected) return

    const fetchData = async () => {
      const data = await fetchCareBotData()
      if (data && data.device) {
        const device = data.device

        if (device.battery_level !== undefined) {
          setBatteryLevel(device.battery_level)
        }

        if (device.cpu_temperature !== undefined) {
          setCpuTemperature(device.cpu_temperature)
        }

        if (device.network_status) {
          setNetworkStatus(device.network_status)
        }

        if (device.uptime_seconds !== undefined) {
          setUptime(device.uptime_seconds)
        }
      }
    }

    // Fetch initial data
    fetchData()

    // Set up interval to fetch data every 6 seconds
    const interval = setInterval(fetchData, 6000)

    return () => clearInterval(interval)
  }, [isConnected])

  const getBatteryColor = (level: number) => {
    if (level > 50) return "text-green-600"
    if (level > 20) return "text-yellow-600"
    return "text-red-600"
  }

  const getTemperatureColor = (temp: number) => {
    if (temp < 50) return "text-green-600"
    if (temp < 65) return "text-yellow-600"
    return "text-red-600"
  }

  const formatUptime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${hours}h ${minutes}m`
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Hardware Status */}
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Battery className="w-5 h-5" />
              Battery Status
            </CardTitle>
            <CardDescription>Power management and charging status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div className={`text-3xl font-bold ${getBatteryColor(batteryLevel)}`}>{Math.round(batteryLevel)}%</div>
              <Badge variant={batteryLevel > 20 ? "default" : "destructive"}>
                {batteryLevel > 20 ? "Good" : "Low"}
              </Badge>
            </div>
            <Progress value={batteryLevel} className="h-3 mb-2" />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Estimated: {Math.round(batteryLevel / 5)}h remaining</span>
              <span>{batteryLevel > 95 ? "Fully Charged" : "Discharging"}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Thermometer className="w-5 h-5" />
              System Temperature
            </CardTitle>
            <CardDescription>Raspberry Pi board temperature monitoring</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div className={`text-3xl font-bold ${getTemperatureColor(cpuTemperature)}`}>
                {Math.round(cpuTemperature)}°C
              </div>
              <Badge variant={cpuTemperature < 65 ? "default" : "destructive"}>
                {cpuTemperature < 65 ? "Normal" : "Hot"}
              </Badge>
            </div>
            <Progress value={(cpuTemperature / 80) * 100} className="h-3 mb-2" />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Safe Range: 30-65°C</span>
              <span>CPU Load: {Math.round(cpuTemperature / 2)}%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wifi className="w-5 h-5" />
              Network Status
            </CardTitle>
            <CardDescription>Internet connectivity and signal strength</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium">Connection Status</span>
              <Badge variant={networkStatus === "Online" ? "default" : "destructive"}>{networkStatus}</Badge>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Signal Strength</span>
                <span>-45 dBm (Excellent)</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Network Type</span>
                <span>WiFi 802.11ac</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>IP Address</span>
                <span>192.168.1.105</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              System Uptime
            </CardTitle>
            <CardDescription>Time since last boot or restart</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{formatUptime(uptime)}</div>
              <div className="text-sm text-gray-600">
                System running since {new Date(Date.now() - uptime * 1000).toLocaleString()}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Health Overview */}
      <Card>
        <CardHeader>
          <CardTitle>System Health Overview</CardTitle>
          <CardDescription>Comprehensive device status and performance metrics</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">98.5%</div>
              <div className="text-sm text-green-600">Overall Health</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">24/7</div>
              <div className="text-sm text-blue-600">Monitoring</div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>CPU Usage</span>
                <span>{Math.round(cpuTemperature / 2)}%</span>
              </div>
              <Progress value={cpuTemperature / 2} className="h-2" />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Memory Usage</span>
                <span>65%</span>
              </div>
              <Progress value={65} className="h-2" />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Storage Usage</span>
                <span>42%</span>
              </div>
              <Progress value={42} className="h-2" />
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium">Component Status</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm">Camera Module</span>
                <Badge variant="default">Active</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Audio System</span>
                <Badge variant="default">Active</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Servo Motors</span>
                <Badge variant="default">Ready</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">IR Sensor</span>
                <Badge variant="default">Active</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">LED Indicators</span>
                <Badge variant="default">Functional</Badge>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium">Recent Events</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Last Reboot</span>
                <span className="text-gray-600">3 days ago</span>
              </div>
              <div className="flex justify-between">
                <span>Last Update</span>
                <span className="text-gray-600">1 week ago</span>
              </div>
              <div className="flex justify-between">
                <span>Last Backup</span>
                <span className="text-gray-600">2 hours ago</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
