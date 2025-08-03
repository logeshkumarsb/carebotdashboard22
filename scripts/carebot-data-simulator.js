// Node.js script to simulate real-time CareBot data generation
import fetch from "node-fetch"

const API_BASE = "http://localhost:3000/api"

// Simulate baby vitals
async function generateVitalsData() {
  const vitalsData = {
    heart_rate: 110 + Math.floor(Math.random() * 20),
    respiratory_rate: 25 + Math.floor(Math.random() * 10),
    body_temperature: 36.5 + Math.random() * 0.8,
    emotion_score: ["Calm", "Happy", "Distressed", "Sleepy"][Math.floor(Math.random() * 4)],
    comfort_level: ["High", "Medium", "Low"][Math.floor(Math.random() * 3)],
    activity_level: ["Low", "Medium", "High"][Math.floor(Math.random() * 3)],
  }

  try {
    const response = await fetch(`${API_BASE}/vitals`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(vitalsData),
    })
    console.log("Vitals data sent:", await response.json())
  } catch (error) {
    console.error("Error sending vitals:", error)
  }
}

// Simulate audio/visual events
async function generateAudioVisualEvent() {
  const shouldCry = Math.random() < 0.2
  const shouldDetectObject = Math.random() < 0.1

  const eventData = {
    event_type: shouldCry ? "cry_detected" : shouldDetectObject ? "object_detected" : "normal_monitoring",
    cry_detected: shouldCry,
    cry_type: shouldCry ? ["Hungry", "Discomfort", "Sleepy", "Pain"][Math.floor(Math.random() * 4)] : null,
    cry_duration: shouldCry ? Math.floor(Math.random() * 180) + 30 : null,
    dangerous_object_detected: shouldDetectObject,
    object_type: shouldDetectObject ? "Small Object" : null,
    audio_level: Math.floor(Math.random() * 100),
  }

  try {
    const response = await fetch(`${API_BASE}/audio-visual`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(eventData),
    })
    console.log("Audio/Visual event sent:", await response.json())
  } catch (error) {
    console.error("Error sending audio/visual event:", error)
  }
}

// Simulate movement tracking
async function generateMovementData() {
  const movementData = {
    baby_location_x: 100 + Math.random() * 200,
    baby_location_y: 80 + Math.random() * 160,
    baby_posture: ["Sleeping", "Sitting", "Face Down", "Not Detected"][Math.floor(Math.random() * 4)],
    neck_orientation_angle: Math.floor(Math.random() * 60) - 30,
    robot_location_x: 150 + Math.random() * 100,
    robot_location_y: 120 + Math.random() * 80,
    robot_status: ["Following baby", "Docked", "Idle"][Math.floor(Math.random() * 3)],
    in_safe_zone: Math.random() > 0.1,
  }

  try {
    const response = await fetch(`${API_BASE}/movement`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(movementData),
    })
    console.log("Movement data sent:", await response.json())
  } catch (error) {
    console.error("Error sending movement data:", error)
  }
}

// Simulate device status
async function generateDeviceStatus() {
  const deviceData = {
    battery_level: Math.max(0, 100 - Math.floor(Math.random() * 50)),
    cpu_temperature: 40 + Math.random() * 20,
    network_status: Math.random() > 0.05 ? "Online" : "Offline",
    uptime_seconds: Math.floor(Date.now() / 1000),
    cpu_usage: Math.floor(Math.random() * 80) + 10,
    memory_usage: Math.floor(Math.random() * 60) + 30,
    storage_usage: Math.floor(Math.random() * 50) + 20,
  }

  try {
    const response = await fetch(`${API_BASE}/device-status`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(deviceData),
    })
    console.log("Device status sent:", await response.json())
  } catch (error) {
    console.error("Error sending device status:", error)
  }
}

// Main simulation loop
console.log("Starting CareBot data simulator...")

// Generate different types of data at different intervals
setInterval(generateVitalsData, 5000) // Every 5 seconds
setInterval(generateAudioVisualEvent, 3000) // Every 3 seconds
setInterval(generateMovementData, 2000) // Every 2 seconds
setInterval(generateDeviceStatus, 10000) // Every 10 seconds

// Initial data generation
generateVitalsData()
generateAudioVisualEvent()
generateMovementData()
generateDeviceStatus()
