import React from "react";
import { Sidebar } from "./SideBar";
import { Header } from "./Header";
import BottomSheet from "../components/bottomSheet/BottomSheet";
import AddEmployeeSheet from "../pages/Employee/Components/EmployeeBottomSheet";
import "./Layout.css";

const Layout = ({ children }) => {
  return (
    <div className="layout-container">
      <Header />

      <div className="layout-body">
        <Sidebar />

        <main className="layout-content">{children}</main>
      </div>

      <BottomSheet>
        <AddEmployeeSheet />
      </BottomSheet>
    </div>
  );
};

export default Layout;
