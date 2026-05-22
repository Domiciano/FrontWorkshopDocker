import { createBrowserRouter } from "react-router";
import { LoginScreen } from "../screens/LoginScreen";
import { DeviceListScreen } from "../screens/DeviceListScreen";
import { DeviceDetailScreen } from "../screens/DeviceDetailScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginScreen,
  },
  {
    path: "/devices",
    Component: DeviceListScreen,
  },
  {
    path: "/devices/:deviceId",
    Component: DeviceDetailScreen,
  },
]);
