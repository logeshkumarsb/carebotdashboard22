-- Insert sample baby vitals data
INSERT INTO baby_vitals (heart_rate, respiratory_rate, body_temperature, emotion_score, comfort_level, activity_level) VALUES
(120, 30, 36.8, 'Calm', 'High', 'Low'),
(115, 28, 36.7, 'Happy', 'High', 'Medium'),
(125, 32, 36.9, 'Sleepy', 'Medium', 'Low'),
(118, 29, 36.6, 'Calm', 'High', 'Low'),
(122, 31, 36.8, 'Distressed', 'Low', 'High');

-- Insert sample audio/visual events
INSERT INTO audio_visual_events (event_type, cry_detected, cry_type, cry_duration, dangerous_object_detected, object_type, audio_level) VALUES
('cry_detected', TRUE, 'Hungry', 120, FALSE, NULL, 75),
('cry_detected', TRUE, 'Discomfort', 45, FALSE, NULL, 68),
('object_detected', FALSE, NULL, NULL, TRUE, 'Small Object', 35),
('normal_monitoring', FALSE, NULL, NULL, FALSE, NULL, 32),
('cry_detected', TRUE, 'Sleepy', 30, FALSE, NULL, 55);

-- Insert sample movement tracking data
INSERT INTO movement_tracking (baby_location_x, baby_location_y, baby_posture, neck_orientation_angle, robot_location_x, robot_location_y, robot_status, in_safe_zone) VALUES
(150.5, 100.2, 'Sleeping', 0, 200.1, 150.3, 'Following baby', TRUE),
(145.8, 105.7, 'Sitting', 15, 195.2, 145.8, 'Following baby', TRUE),
(160.2, 95.4, 'Face Down', -10, 205.6, 140.2, 'Following baby', FALSE),
(155.1, 102.8, 'Sleeping', 5, 198.7, 148.5, 'Docked', TRUE),
(148.9, 98.6, 'Not Detected', 0, 190.3, 155.1, 'Idle', TRUE);

-- Insert sample alerts
INSERT INTO alerts (alert_type, severity, message, baby_outside_safe_zone, resolved, resolved_at) VALUES
('Cry Alert', 'medium', 'Baby crying detected - Hungry type', FALSE, TRUE, NOW() - INTERVAL '30 minutes'),
('Safety Alert', 'high', 'Baby approaching unsafe area', TRUE, TRUE, NOW() - INTERVAL '1 hour'),
('Movement Alert', 'low', 'Unusual movement pattern detected', FALSE, TRUE, NOW() - INTERVAL '2 hours'),
('Object Alert', 'high', 'Dangerous object detected in vicinity', FALSE, TRUE, NOW() - INTERVAL '45 minutes'),
('Vitals Alert', 'medium', 'Heart rate slightly elevated', FALSE, FALSE, NULL);

-- Insert sample entertainment log
INSERT INTO entertainment_log (lullaby_playing, lullaby_name, video_playing, video_name, screen_message, volume_level, auto_triggered) VALUES
(TRUE, 'Twinkle Twinkle Little Star', FALSE, NULL, 'Sweet Dreams 💤', 50, TRUE),
(FALSE, NULL, TRUE, 'Colorful Shapes', 'You are Loved ❤️', 0, FALSE),
(TRUE, 'Brahms Lullaby', FALSE, NULL, '', 45, TRUE),
(FALSE, NULL, FALSE, NULL, 'Good Night ⭐', 0, FALSE),
(TRUE, 'Rock-a-Bye Baby', TRUE, 'Gentle Animals', 'Sleep Tight 🌙', 40, TRUE);

-- Insert sample device status
INSERT INTO device_status (battery_level, cpu_temperature, network_status, uptime_seconds, cpu_usage, memory_usage, storage_usage) VALUES
(85, 45.2, 'Online', 86400, 25, 65, 42),
(82, 47.1, 'Online', 90000, 28, 68, 43),
(78, 46.8, 'Online', 93600, 30, 70, 44),
(75, 48.3, 'Online', 97200, 32, 72, 45),
(72, 49.1, 'Online', 100800, 35, 75, 46);
