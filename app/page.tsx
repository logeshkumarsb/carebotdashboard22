"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Baby, AlertTriangle, Activity, Wifi, WifiOff, RefreshCw } from "lucide-react"
import { AudioVisualPanel } from "../components/audio-visual-panel"
import { MovementPanel } from "../components/movement-panel"
import { VitalsPanel } from "../components/vitals-panel"
import { GeofencingPanel } from "../components/geofencing-panel"
import { EntertainmentPanel } from "../components/entertainment-panel"
import { DeviceStatusPanel } from "../components/device-status-panel"
import { HistoryPanel } from "../components/history-panel"
import { AlertsOverview } from "../components/alerts-overview"
import { LiveFeedPanel } from "../components/live-feed-panel"
import { refreshApiData, getCyclingStatus } from "@/lib/api"

export default function CareBotDashboard() {
  const [isConnected, setIsConnected] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState<"connecting" | "connected" | "disconnected" | "error">(
    "connecting",
  )
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)
  const [activeAlerts, setActiveAlerts] = useState(0)
  const [dataSource, setDataSource] = useState<string>("")
  const [cyclingStatus, setCyclingStatus] = useState<any>({})

  useEffect(() => {
    const checkConnection = async () => {
      try {
        setConnectionStatus("connecting")

        // First try the test endpoint for basic connectivity
        const testResponse = await fetch("/api/test-connection")
        if (testResponse.ok) {
          const testResult = await testResponse.json()
          console.log("Connection test results:", testResult)
        }

        // Then try the main data endpoint
        const response = await fetch("/api/carebot-data")

        if (response.ok) {
          const result = await response.json()
          setIsConnected(true)
          setConnectionStatus("connected")
          setLastUpdate(new Date())
          setDataSource(result.source || "unknown")

          // Count alerts if any
          if (result.data?.alerts && Array.isArray(result.data.alerts)) {
            setActiveAlerts(result.data.alerts.length)
          }

          // Log connection info
          console.log("Connection successful:", {
            source: result.source,
            message: result.message,
            hasData: !!result.data,
            timestamp: result.timestamp,
            currentIndex: result.currentIndex,
            totalItems: result.totalItems,
          })
        } else {
          const errorText = await response.text()
          console.error("API response not OK:", response.status, errorText)
          throw new Error(`HTTP ${response.status}: ${errorText}`)
        }
      } catch (error) {
        console.error("Connection check failed:", error)
        setIsConnected(false)
        setConnectionStatus("error")
        setDataSource("")

        // Show more specific error information
        if (error instanceof TypeError && error.message.includes("fetch")) {
          console.log("Network fetch error - likely environment restriction")
        }
      }
    }

    // Check connection initially
    checkConnection()

    // Check connection every 15 seconds
    const interval = setInterval(checkConnection, 15000)

    return () => clearInterval(interval)
  }, [])

  // Update cycling status display
  useEffect(() => {
    if (!isConnected) return

    const updateStatus = () => {
      const status = getCyclingStatus()
      setCyclingStatus(status)
    }

    updateStatus()
    const statusInterval = setInterval(updateStatus, 1000)
    return () => clearInterval(statusInterval)
  }, [isConnected])

  const toggleConnection = async () => {
    if (isConnected) {
      setIsConnected(false)
      setConnectionStatus("disconnected")
    } else {
      setConnectionStatus("connecting")
      // Trigger a connection check
      try {
        const response = await fetch("/api/carebot-data")
        if (response.ok) {
          setIsConnected(true)
          setConnectionStatus("connected")
          setLastUpdate(new Date())
        } else {
          setConnectionStatus("error")
        }
      } catch (error) {
        setConnectionStatus("error")
      }
    }
  }

  const handleRefreshData = async () => {
    try {
      await refreshApiData()
      console.log("API data refreshed")
    } catch (error) {
      console.error("Failed to refresh API data:", error)
    }
  }

  const getConnectionIcon = () => {
    switch (connectionStatus) {
      case "connected":
        return <Wifi className="w-4 h-4 text-green-600" />
      case "connecting":
        return <Activity className="w-4 h-4 text-yellow-600 animate-spin" />
      default:
        return <WifiOff className="w-4 h-4 text-red-600" />
    }
  }

  const getConnectionText = () => {
    switch (connectionStatus) {
      case "connected":
        return `Connected ${dataSource === "mock_fallback" ? "(Mock Data)" : "(Live Data)"}`
      case "connecting":
        return "Connecting..."
      case "error":
        return "Connection Error"
      default:
        return "Disconnected"
    }
  }

  const getConnectionBadgeVariant = () => {
    switch (connectionStatus) {
      case "connected":
        return dataSource === "mock_fallback" ? "secondary" : "default"
      case "connecting":
        return "outline"
      default:
        return "destructive"
    }
  }

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000)
    return `${seconds}s`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
              <Baby className="w-8 h-8 text-pink-600" />
              CareBot Monitoring System
            </h1>
            <p className="text-gray-600 mt-1">Real-time baby monitoring with AI-powered insights</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              {getConnectionIcon()}
              <Badge variant={getConnectionBadgeVariant()}>{getConnectionText()}</Badge>
            </div>
            {lastUpdate && <span className="text-xs text-gray-500">Last: {lastUpdate.toLocaleTimeString()}</span>}
            {activeAlerts > 0 && (
              <Badge variant="destructive" className="flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                {activeAlerts} Alert{activeAlerts > 1 ? "s" : ""}
              </Badge>
            )}
            {cyclingStatus.totalItems > 1 && (
              <Badge variant="outline" className="flex items-center gap-1">
                <RefreshCw className="w-3 h-3" />
                {cyclingStatus.currentIndex + 1}/{cyclingStatus.totalItems}
              </Badge>
            )}
            <Button
              onClick={handleRefreshData}
              variant="outline"
              size="sm"
              className="flex items-center gap-2 bg-transparent"
              disabled={connectionStatus === "connecting"}
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
            <Button
              onClick={toggleConnection}
              variant={isConnected ? "destructive" : "default"}
              className="flex items-center gap-2"
              disabled={connectionStatus === "connecting"}
            >
              <Activity className="w-4 h-4" />
              {connectionStatus === "connecting" ? "Connecting..." : isConnected ? "Disconnect" : "Connect"}
            </Button>
          </div>
        </div>

        {/* Connection Status Alert */}
        {connectionStatus === "error" && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <div>
                <h3 className="font-medium text-red-800">Connection Error</h3>
                <p className="text-sm text-red-600">
                  Unable to connect to the CareBot API. Using mock data for demonstration.
                </p>
              </div>
            </div>
          </div>
        )}

        {dataSource === "mock_fallback" && connectionStatus === "connected" && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <div>
                <h3 className="font-medium text-yellow-800">Using Mock Data</h3>
                <p className="text-sm text-yellow-600">
                  External API is unavailable. Displaying simulated data for demonstration purposes.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Data Cycling Status */}
        {cyclingStatus.totalItems > 1 && isConnected && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-blue-600" />
                <div>
                  <h3 className="font-medium text-blue-800">Data Cycling Active</h3>
                  <p className="text-sm text-blue-600">
                    Showing item {cyclingStatus.currentIndex + 1} of {cyclingStatus.totalItems} from API array. Next
                    update in {formatTime(cyclingStatus.timeUntilNext || 0)}.
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{Math.round(cyclingStatus.progress || 0)}%</div>
                <div className="text-xs text-blue-600">Progress</div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Status Overview */}
        <AlertsOverview isConnected={isConnected} activeAlerts={activeAlerts} />

        {/* Main Content */}
        <Tabs defaultValue="live" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 lg:w-full">
            <TabsTrigger value="live">Live Feed</TabsTrigger>
            <TabsTrigger value="audio-visual">Audio/Visual</TabsTrigger>
            <TabsTrigger value="movement">Movement</TabsTrigger>
            <TabsTrigger value="vitals">Vitals</TabsTrigger>
            <TabsTrigger value="geofencing">Safety</TabsTrigger>
            <TabsTrigger value="entertainment">Entertainment</TabsTrigger>
            <TabsTrigger value="device">Device</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="live" className="space-y-6">
            <LiveFeedPanel isConnected={isConnected} />
          </TabsContent>

          <TabsContent value="audio-visual" className="space-y-6">
            <AudioVisualPanel isConnected={isConnected} />
          </TabsContent>

          <TabsContent value="movement" className="space-y-6">
            <MovementPanel isConnected={isConnected} />
          </TabsContent>

          <TabsContent value="vitals" className="space-y-6">
            <VitalsPanel isConnected={isConnected} />
          </TabsContent>

          <TabsContent value="geofencing" className="space-y-6">
            <GeofencingPanel isConnected={isConnected} />
          </TabsContent>

          <TabsContent value="entertainment" className="space-y-6">
            <EntertainmentPanel isConnected={isConnected} />
          </TabsContent>

          <TabsContent value="device" className="space-y-6">
            <DeviceStatusPanel isConnected={isConnected} />
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <HistoryPanel isConnected={isConnected} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
