import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Main from "../Components/main/Main";
import TaskMain from "../Components/tasks/TaskMain";

export default function RouterAppProiver() {
  const routers = createBrowserRouter([
    { path: "/", element: <Main /> },
    { path: "/todo", element: <TaskMain /> },
  ]);

  return <RouterProvider router={routers} />;
}
