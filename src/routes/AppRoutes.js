import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { allRoutes } from "./Routes";

const AppRoutes = () => {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <Navigate to="/addEmployee" replace />,
    },
    ...allRoutes,
  ]);

  return <RouterProvider router={routes} />;
};

export default AppRoutes;
