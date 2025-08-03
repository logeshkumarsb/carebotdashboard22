export interface ApiVitalsData {
  heart_rate?: number
  respiratory_rate?: number
  body_temperature?: number
  emotion_score?: string
  comfort_level?: string
  activity_level?: string
  timestamp?: string
}

export interface ApiMovementData {
  baby_location_x?: number
  baby_location_y?: number
  baby_posture?: string
  neck_orientation_angle?: number
  robot_location_x?: number
  robot_location_y?: number
  robot_status?: string
  in_safe_zone?: boolean
  timestamp?: string
}

export interface ApiAudioVisualData {
  cry_detected?: boolean
  cry_type?: string
  cry_duration?: number
  dangerous_object_detected?: boolean
  object_type?: string
  audio_level?: number
  timestamp?: string
}

export interface ApiDeviceData {
  battery_level?: number
  cpu_temperature?: number
  network_status?: string
  uptime_seconds?: number
  cpu_usage?: number
  memory_usage?: number
  storage_usage?: number
  timestamp?: string
}

export interface ApiAlertData {
  alert_type?: string
  severity?: "low" | "medium" | "high"
  message?: string
  baby_outside_safe_zone?: boolean
  resolved?: boolean
  timestamp?: string
}

export interface CareBotData {
  vitals?: ApiVitalsData
  movement?: ApiMovementData
  audioVisual?: ApiAudioVisualData
  device?: ApiDeviceData
  alerts?: ApiAlertData[]
}

export interface ApiResponse {
  success: boolean
  data: CareBotData
  timestamp: string
  source: "external_api" | "mock_fallback"
  message?: string
  apiError?: string
  error?: string
  currentIndex?: number
  totalItems?: number
  nextIndex?: number
}

// 🔄 Global state for cycling through API data
let currentDataIndex = 0
let totalDataItems = 1
let lastIndexUpdate = 0
const INDEX_UPDATE_INTERVAL = 30000 // 30 seconds - VALUES WILL CHANGE EVERY 30 SECONDS!

// Test the API connection
export async function testApiConnection(): Promise<any> {
  try {
    const response = await fetch("/api/carebot-data?test=true", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`Test request failed: ${response.status}`)
    }

    const result = await response.json()
    return result
  } catch (error) {
    console.error("API test failed:", error)
    return { success: false, error: error instanceof Error ? error.message : "Unknown error" }
  }
}

// 🔄 Fetch CareBot data with cycling through array items - THIS IS WHERE VALUES CHANGE!
export async function fetchCareBotData(): Promise<{ data: CareBotData | null; info: any }> {
  try {
    const now = Date.now()

    // 🎯 Check if we should move to the next item in the array - THIS CHANGES THE VALUES!
    if (now - lastIndexUpdate >= INDEX_UPDATE_INTERVAL) {
      currentDataIndex = (currentDataIndex + 1) % totalDataItems
      lastIndexUpdate = now
      console.log(`🔄 CYCLING TO DATA ITEM ${currentDataIndex + 1} of ${totalDataItems} - VALUES WILL CHANGE!`)
    }

    // 🎯 Request specific index from API - THIS GETS DIFFERENT DATA!
    const response = await fetch(`/api/carebot-data?index=${currentDataIndex}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(12000), // 12 second timeout
    })

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`)
    }

    const result: ApiResponse = await response.json()

    if (!result.success) {
      throw new Error(result.error || "API returned unsuccessful response")
    }

    // 🔄 Update our knowledge of the total items available
    if (result.totalItems !== undefined) {
      totalDataItems = Math.max(1, result.totalItems)
    }

    console.log("🎯 Fetched data from API:", {
      source: result.source,
      timestamp: result.timestamp,
      hasData: !!result.data,
      message: result.message,
      apiError: result.apiError,
      currentIndex: result.currentIndex,
      totalItems: result.totalItems,
    })

    return {
      data: result.data,
      info: {
        source: result.source,
        timestamp: result.timestamp,
        message: result.message,
        apiError: result.apiError,
        isLiveData: result.source === "external_api",
        currentIndex: result.currentIndex,
        totalItems: result.totalItems,
        nextIndex: result.nextIndex,
        timeUntilNext: INDEX_UPDATE_INTERVAL - (now - lastIndexUpdate),
      },
    }
  } catch (error) {
    console.error("Error fetching CareBot data:", error)
    return {
      data: null,
      info: {
        error: error instanceof Error ? error.message : "Unknown error",
        source: "error",
        isLiveData: false,
        currentIndex: currentDataIndex,
        totalItems: totalDataItems,
      },
    }
  }
}

// Force refresh the API data (useful for getting updated array)
export async function refreshApiData(): Promise<void> {
  try {
    const response = await fetch("/api/carebot-data?refresh=true&index=0", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (response.ok) {
      const result: ApiResponse = await response.json()
      if (result.totalItems !== undefined) {
        totalDataItems = Math.max(1, result.totalItems)
        currentDataIndex = 0
        lastIndexUpdate = Date.now()
        console.log(`🔄 Refreshed API data: ${totalDataItems} items available`)
      }
    }
  } catch (error) {
    console.error("Error refreshing API data:", error)
  }
}

// 🔄 Get current cycling status - THIS SHOWS THE CHANGING VALUES!
export function getCyclingStatus() {
  const now = Date.now()
  const timeUntilNext = Math.max(0, INDEX_UPDATE_INTERVAL - (now - lastIndexUpdate))

  return {
    currentIndex: currentDataIndex,
    totalItems: totalDataItems,
    timeUntilNext,
    progress: ((INDEX_UPDATE_INTERVAL - timeUntilNext) / INDEX_UPDATE_INTERVAL) * 100,
  }
}
