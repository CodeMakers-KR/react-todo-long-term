import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Main from "../Components/main/Main";
import TaskMain from "../Components/tasks/TaskMain";
import MainLayout from "../Components/layout/MainLayout";
import NotFound from "../Components/layout/NotFound";

export default function RouterAppProiver() {
  const routers = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      errorElement: <NotFound />,
      children: [
        { path: "", element: <Main /> },
        { path: "todo", element: <TaskMain /> },
      ],
    },
  ]);

  return <RouterProvider router={routers} />;
}
