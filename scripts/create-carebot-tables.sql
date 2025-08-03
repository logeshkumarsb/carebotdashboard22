-- Create tables for CareBot monitoring system
CREATE TABLE IF NOT EXISTS baby_vitals (
    id SERIAL PRIMARY KEY,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    heart_rate INTEGER,
    respiratory_rate INTEGER,
    body_temperature DECIMAL(4,2),
    emotion_score VARCHAR(20),
    comfort_level VARCHAR(20),
    activity_level VARCHAR(20),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create table for audio/visual events
CREATE TABLE IF NOT EXISTS audio_visual_events (
    id SERIAL PRIMARY KEY,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    event_type VARCHAR(50) NOT NULL, -- 'cry_detected', 'object_detected', etc.
    cry_detected BOOLEAN DEFAULT FALSE,
    cry_type VARCHAR(20), -- 'Hungry', 'Discomfort', 'Sleepy', 'Pain'
    cry_duration INTEGER, -- in seconds
    dangerous_object_detected BOOLEAN DEFAULT FALSE,
    object_type VARCHAR(50),
    audio_level INTEGER, -- 0-100
    video_snapshot_path VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create table for movement and positioning
CREATE TABLE IF NOT EXISTS movement_tracking (
    id SERIAL PRIMARY KEY,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    baby_location_x DECIMAL(8,2),
    baby_location_y DECIMAL(8,2),
    baby_posture VARCHAR(20), -- 'Sleeping', 'Sitting', 'Face Down', 'Not Detected'
    neck_orientation_angle INTEGER,
    robot_location_x DECIMAL(8,2),
    robot_location_y DECIMAL(8,2),
    robot_status VARCHAR(20), -- 'Following baby', 'Docked', 'Idle'
    in_safe_zone BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create table for geofencing and alerts
CREATE TABLE IF NOT EXISTS alerts (
    id SERIAL PRIMARY KEY,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    alert_type VARCHAR(50) NOT NULL,
    severity VARCHAR(10) NOT NULL, -- 'low', 'medium', 'high'
    message TEXT NOT NULL,
    baby_outside_safe_zone BOOLEAN DEFAULT FALSE,
    resolved BOOLEAN DEFAULT FALSE,
    resolved_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create table for entertainment activities
CREATE TABLE IF NOT EXISTS entertainment_log (
    id SERIAL PRIMARY KEY,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    lullaby_playing BOOLEAN DEFAULT FALSE,
    lullaby_name VARCHAR(100),
    video_playing BOOLEAN DEFAULT FALSE,
    video_name VARCHAR(100),
    screen_message TEXT,
    volume_level INTEGER, -- 0-100
    auto_triggered BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create table for device status
CREATE TABLE IF NOT EXISTS device_status (
    id SERIAL PRIMARY KEY,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    battery_level INTEGER, -- 0-100
    cpu_temperature DECIMAL(5,2),
    network_status VARCHAR(20), -- 'Online', 'Offline'
    uptime_seconds INTEGER,
    cpu_usage INTEGER, -- 0-100
    memory_usage INTEGER, -- 0-100
    storage_usage INTEGER, -- 0-100
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_baby_vitals_timestamp ON baby_vitals(timestamp);
CREATE INDEX IF NOT EXISTS idx_audio_visual_timestamp ON audio_visual_events(timestamp);
CREATE INDEX IF NOT EXISTS idx_movement_timestamp ON movement_tracking(timestamp);
CREATE INDEX IF NOT EXISTS idx_alerts_timestamp ON alerts(timestamp);
CREATE INDEX IF NOT EXISTS idx_alerts_resolved ON alerts(resolved);
CREATE INDEX IF NOT EXISTS idx_entertainment_timestamp ON entertainment_log(timestamp);
CREATE INDEX IF NOT EXISTS idx_device_status_timestamp ON device_status(timestamp);
