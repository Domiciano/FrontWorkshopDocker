import axios from "axios";
import type { SensorDevice } from "../types/device";

const BASE_URL = "https://facelogprueba.firebaseio.com/api";

export async function getSensors(): Promise<SensorDevice[]> {
  const response = await axios.get(`${BASE_URL}/sensors.json`);
  const data = response.data;
  if (!data) return [];
  
  let sensorsArray: any[] = [];
  
  if (Array.isArray(data)) {
    sensorsArray = data.filter(Boolean);
  } else {
    sensorsArray = Object.keys(data).map(key => ({
      ...data[key],
      id: key
    }));
  }

  // Map to SensorDevice, ensuring id and serialNumber are present
  return sensorsArray.map(item => ({
    ...item,
    id: item.serialNumber || item.id,
    serialNumber: item.serialNumber || item.id || "Unknown"
  }));
}

export async function getSensorReadings(serial: string) {
  const response = await axios.get(`${BASE_URL}/data/sensors/${serial}/readings/readings.json`);
  const data = response.data;
  if (!data) return [];

  if (Array.isArray(data)) {
    return data.filter(Boolean);
  }

  return Object.keys(data).map(key => ({
    ...data[key],
    id: key
  }));
}
