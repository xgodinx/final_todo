import { createBrowserRouter, RouterProvider } from "react-router-dom";

import App from "./App";
import Home from "./components/home/Home";
import Todo from "./components/todo/Todo";
import Registration from "./components/registration/Registration";

import Tasks from "./components/tasks/Tasks";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "registration",
        element: <Registration />,
      },
      {
        path: "todo",
        element: <Todo />,
      },
      {
        path: "tasks",
        element: <Tasks />,
      },
    ],
  },
]);

export default function Router() {
  return <RouterProvider router={router}></RouterProvider>;
}
