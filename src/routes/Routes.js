import React from "react";
import { Outlet } from "react-router-dom";
import AddEmployee from "../pages/Employee/Employee";
import Layout from "../layout/index";

const Routes = () => {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

export const allRoutes = [
  {
    path: "/addEmployee",
    element: <Routes />,
    children: [{ path: "", element: <AddEmployee /> }],
  },
];
