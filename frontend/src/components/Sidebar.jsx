function Sidebar({
  page,
  setPage,
  handleLogout,
}) {
  const menuStyle = (
    active
  ) => ({
    padding: "14px 18px",
    marginTop: "12px",
    borderRadius: "12px",
    cursor: "pointer",
    whiteSpace: "nowrap",
    background: active
      ? "#2563eb"
      : "transparent",
    color: "white",
    fontWeight: active
      ? "600"
      : "400",
    transition: "0.3s",
  });

  return (
    <div
      style={{
  width: "260px",
  background:
    "linear-gradient(180deg,#0a1633,#142850)",
  color: "white",
  height: "100vh",
  position: "fixed",
  left: 0,
  top: 0,
  padding: "20px",
  bocSizing: "border-box",
  boxShadow:
    "4px 0 20px rgba(0,0,0,0.15)",
}}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "28px",
          }}
        >
          🛡️ EAMS
        </h1>

        <p
          style={{
            color: "#cbd5e1",
            marginTop: "8px",
            fontSize: "14px",
          }}
        >
          Attendance Management
        </p>
      </div>

      <div
        style={menuStyle(
          page === "dashboard"
        )}
        onClick={() =>
          setPage("dashboard")
        }
      >
        📊 Dashboard
      </div>

      <div
        style={menuStyle(
          page === "employees"
        )}
        onClick={() =>
          setPage("employees")
        }
      >
        👥 Employees
      </div>

      <div
        style={menuStyle(
          page === "attendance"
        )}
        onClick={() =>
          setPage("attendance")
        }
      >
        📅 Attendance
      </div>

      <div
        style={menuStyle(
          page === "reports"
        )}
        onClick={() =>
          setPage("reports")
        }
      >
        📈 Reports
      </div>

      <div
        style={menuStyle(
          page === "department"
        )}
        onClick={() =>
          setPage("department")
        }
      >
        🏢 Departments
      </div>
      <div
  style={menuStyle(
    page ===
      "defaulters"
  )}
  onClick={() =>
    setPage(
      "defaulters"
    )
  }
>
  ⚠️ Defaulters
</div>
      <div
        style={{
          marginTop: "50px",
          borderTop:
            "1px solid rgba(255,255,255,0.2)",
          paddingTop: "20px",
        }}
      >
        <div
          style={{
            padding:
              "14px 18px",
            borderRadius:
              "12px",
            cursor: "pointer",
            color: "#fca5a5",
          }}
          onClick={
            handleLogout
          }
        >
          
          🚪 Logout
        </div>
      </div>
    </div>
  );
}

export default Sidebar;