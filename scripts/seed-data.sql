-- Insert sample data sources
INSERT INTO data_sources (name, type, endpoint, config, is_active) VALUES
('Sensor-A', 'IoT', 'https://api.sensor-a.com/data', '{"interval": 1000, "format": "json"}', true),
('Sensor-B', 'IoT', 'https://api.sensor-b.com/data', '{"interval": 2000, "format": "json"}', true),
('API-Gateway', 'HTTP', 'https://api.gateway.com/stream', '{"auth": "bearer", "format": "json"}', true),
('Mobile-App', 'WebSocket', 'wss://mobile.app.com/ws', '{"protocol": "ws", "format": "json"}', true),
('IoT-Device', 'MQTT', 'mqtt://iot.device.com:1883', '{"topic": "data/stream", "qos": 1}', true);

-- Insert sample real-time data
INSERT INTO realtime_data (source, data_type, value, metadata, status) VALUES
('Sensor-A', 'Temperature', 23.5, '{"unit": "celsius", "location": "room1"}', 'active'),
('Sensor-A', 'Humidity', 65.2, '{"unit": "percent", "location": "room1"}', 'active'),
('Sensor-B', 'Pressure', 1013.25, '{"unit": "hPa", "location": "outdoor"}', 'active'),
('API-Gateway', 'Request-Count', 1250, '{"endpoint": "/api/v1/data", "method": "GET"}', 'active'),
('Mobile-App', 'User-Activity', 45, '{"action": "page_view", "page": "dashboard"}', 'active'),
('IoT-Device', 'Motion', 1, '{"detected": true, "confidence": 0.95}', 'active'),
('IoT-Device', 'Light', 750, '{"unit": "lux", "sensor_id": "light_01"}', 'active');

-- Insert sample metrics
INSERT INTO metrics (metric_name, metric_value, tags) VALUES
('data_ingestion_rate', 5.2, '{"unit": "records_per_second"}'),
('storage_usage', 2400, '{"unit": "MB"}'),
('processing_latency', 85, '{"unit": "milliseconds"}'),
('active_connections', 12, '{"type": "websocket"}'),
('error_rate', 0.02, '{"unit": "percent"}');
