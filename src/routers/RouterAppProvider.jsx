import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Main from "../Components/main/Main";
import TaskMain from "../Components/tasks/TaskMain";
import MainLayout from "../Components/layout/MainLayout";
import NotFound from "../Components/layout/NotFound";
import TaskItem from "../Components/tasks/TaskDetail";
import TaskLayout from "../Components/tasks/TaskLayout";

export default function RouterAppProiver() {
  const routers = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Main /> },
        {
          path: "todo",
          element: <TaskLayout />,
          children: [
            { index: true, element: <TaskMain /> },
            {
              path: ":id",
              element: <TaskItem />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={routers} />;
}
