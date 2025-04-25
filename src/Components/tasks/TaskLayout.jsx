import { Outlet } from "react-router-dom";
import ToolkitProvider from "../../stores/redux/ToolkitStore";

export default function TaskLayout() {
  return (
    <ToolkitProvider>
      <Outlet />
    </ToolkitProvider>
  );
}
