export interface SensorDevice {
  id: string;
  serialNumber: string;
  name?: string;
  type?: string;
  location?: string;
  status?: "online" | "offline" | "warning";
  lastReading?: string;
  temperature?: number;
  humidity?: number;
  soilMoisture?: number;
}

export interface TelemetryData {
  timestamp: string;
  temperature: number;
  humidity: number;
  soilMoisture: number;
}
