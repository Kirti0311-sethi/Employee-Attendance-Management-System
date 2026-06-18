import { useState } from "react";

import Login from "./pages/Login";
import AdminPanel from "./pages/AdminPanel";
import EmployeeDashboard from "./pages/EmployeeDashboard";

function App() {
  const [page, setPage] =
    useState("login");

  return (
    <>
      {page === "login" && (
        <Login setPage={setPage} />
      )}

      {page === "dashboard" && (
        <AdminPanel
          setPage={setPage}
        />
      )}

      {page === "employee" && (
        <EmployeeDashboard
          setPage={setPage}
        />
      )}
    </>
  );
}

export default App;