import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { DeviceCard } from "../components/DeviceCard";
import { getSensors } from "../../services/deviceService";
import type { SensorDevice } from "../../types/device";
import { Leaf, LogOut, RefreshCw } from "lucide-react";

export function DeviceListScreen() {
  const [devices, setDevices] = useState<SensorDevice[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchSensors() {
      try {
        const data = await getSensors();
        setDevices(data);
      } catch (error) {
        console.error("Error fetching sensors:", error);
      }
    }
    fetchSensors();
  }, []);

  function handleDeviceClick(deviceId: string) {
    navigate(`/devices/${deviceId}`);
  }

  function handleLogout() {
    navigate("/");
  }

  async function handleRefresh() {
    setIsRefreshing(true);
    try {
      const data = await getSensors();
      setDevices(data);
    } catch (error) {
      console.error("Error refreshing sensors:", error);
    } finally {
      setIsRefreshing(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <header className="bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center">
                <Leaf className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl">AgroSense IoT</h1>
                <p className="text-sm text-muted-foreground">
                  Panel de Sensores
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={isRefreshing}
              >
                <RefreshCw
                  className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`}
                />
                Actualizar
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Salir
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-xl mb-2">Mis Sensores</h2>
          <p className="text-muted-foreground">
            Total de dispositivos: {devices.length}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {devices.map((device) => (
            <DeviceCard
              key={device.id}
              device={device}
              onClick={() => handleDeviceClick(device.id)}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
