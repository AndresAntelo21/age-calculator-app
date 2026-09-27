import { createBrowserRouter } from "react-router";
import AppLayout from "@/app/layouts/AppLayout";
import App from "@/App";
import NotFound from "@/pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <App /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
