import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Thermometer, Droplets, Sprout } from "lucide-react";
import type { SensorDevice } from "../../types/device";

interface DeviceCardProps {
  device: SensorDevice;
  onClick: () => void;
}

export function DeviceCard({ device, onClick }: DeviceCardProps) {
  const statusColors = {
    online: "bg-green-600",
    offline: "bg-gray-400",
    warning: "bg-yellow-500",
  };

  const statusLabels = {
    online: "En línea",
    offline: "Desconectado",
    warning: "Advertencia",
  };

  const status = device.status || "online";

  return (
    <Card
      className="cursor-pointer hover:shadow-lg transition-shadow duration-200 border-2 hover:border-primary/50"
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="mb-2">{device.serialNumber}</CardTitle>
            <p className="text-sm text-muted-foreground">{device.location || "Ubicación desconocida"}</p>
          </div>
          <Badge
            variant="secondary"
            className={`${statusColors[status]} text-white`}
          >
            {statusLabels[status]}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <Thermometer className="h-4 w-4 text-primary" />
            <span className="text-muted-foreground">Temperatura:</span>
            <span>{device.temperature !== undefined ? `${device.temperature}°C` : "--"}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Droplets className="h-4 w-4 text-primary" />
            <span className="text-muted-foreground">Humedad:</span>
            <span>{device.humidity !== undefined ? `${device.humidity}%` : "--"}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Sprout className="h-4 w-4 text-primary" />
            <span className="text-muted-foreground">Humedad del suelo:</span>
            <span>{device.soilMoisture !== undefined ? `${device.soilMoisture}%` : "--"}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            {device.lastReading || "Sin lecturas recientes"}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
