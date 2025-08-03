// Node.js script to generate and send real-time data
import fetch from "node-fetch"

const API_ENDPOINT = "http://localhost:3000/api/data"
const SOURCES = ["Sensor-A", "Sensor-B", "API-Gateway", "Mobile-App", "IoT-Device"]
const DATA_TYPES = ["Temperature", "Humidity", "Pressure", "Motion", "Light"]

function generateDataPoint() {
  return {
    source: SOURCES[Math.floor(Math.random() * SOURCES.length)],
    data_type: DATA_TYPES[Math.floor(Math.random() * DATA_TYPES.length)],
    value: Math.floor(Math.random() * 1000) + 100,
    metadata: {
      generated_at: new Date().toISOString(),
      generator: "data-generator-script",
      version: "1.0.0",
    },
    status: "active",
  }
}

async function sendDataPoint() {
  try {
    const dataPoint = generateDataPoint()
    const response = await fetch(API_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dataPoint),
    })

    const result = await response.json()
    console.log(`Data sent successfully:`, result)
  } catch (error) {
    console.error("Error sending data:", error)
  }
}

// Send data every 2 seconds
console.log("Starting real-time data generator...")
setInterval(sendDataPoint, 2000)

// Send initial data point
sendDataPoint()
