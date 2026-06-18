import { useState } from "react";

import Sidebar from "../components/Sidebar";

import AdminDashboard from "./AdminDashboard";
import EmployeeList from "./EmployeeList";
import AttendancePage from "./AttendancePage";
import ReportsPage from "./ReportsPage";
import DepartmentStats from "./DepartmentStats";
import DefaultersPage from "./DefaultersPage";

function AdminPanel({ setPage }) {
  const [adminPage, setAdminPage] =
    useState("dashboard");

  const handleLogout = () => {
    localStorage.removeItem("user");
    setPage("login");
  };

  return (
    <div>
      <Sidebar
        page={adminPage}
        setPage={setAdminPage}
        handleLogout={handleLogout}
      />

      <div
        style={{
          marginLeft: "330px",
          minHeight: "100vh",
          background: "#eef2f7",
        }}
      >
        {adminPage ===
          "dashboard" && (
          <AdminDashboard />
        )}

        {adminPage ===
          "employees" && (
          <EmployeeList />
        )}

        {adminPage ===
          "attendance" && (
          <AttendancePage />
        )}

        {adminPage ===
          "reports" && (
          <ReportsPage />
        )}

        {adminPage ===
          "department" && (
          <DepartmentStats />
        )}

        {adminPage ===
          "defaulters" && (
          <DefaultersPage />
        )}
      </div>
    </div>
  );
}

export default AdminPanel;