import { useEffect, useState } from "react";
import API from "../services/api";

function EmployeeDashboard({ setPage }) {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [report, setReport] =
    useState(null);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      const res = await API.get(
        `/reports/monthly-report/${user.employeeId}`
      );

      setReport(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setPage("login");
  };

  const getStatus = () => {
    if (!report) return "";

    if (report.pendingHours === 0) {
      return "Excellent ✅";
    }

    if (report.pendingHours < 20) {
      return "Good 🟢";
    }

    return "Needs Improvement 🔴";
  };

  const cards = [
    {
      title: "Worked Hours",
      value: report?.workedHours || 0,
      color: "#2563eb",
      icon: "⏰",
    },
    {
      title: "Required Hours",
      value: report?.requiredHours || 0,
      color: "#16a34a",
      icon: "📋",
    },
    {
      title: "Pending Hours",
      value: report?.pendingHours || 0,
      color: "#dc2626",
      icon: "⚠️",
    },
    {
      title: "Carry Forward",
      value:
        report?.carryForwardHours || 0,
      color: "#ca8a04",
      icon: "🚀",
    },
  ];

  return (
    <div
      style={{
        padding: "30px",
        background: "#eef2f7",
        minHeight: "100vh",
      }}
    >
      {/* Header */}

      <div
        style={{
          background: "white",
          borderRadius: "18px",
          padding: "25px",
          boxShadow:
            "0 8px 20px rgba(0,0,0,0.08)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              color: "#0a1633",
            }}
          >
            Employee Dashboard
          </h1>

          <p
            style={{
              color: "#64748b",
            }}
          >
            Welcome back,
            {" "}
            {user?.name}
          </p>
        </div>

        <button
          onClick={handleLogout}
          style={{
            background: "#ef4444",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      {/* Employee Info */}

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "18px",
          boxShadow:
            "0 8px 20px rgba(0,0,0,0.08)",
          marginBottom: "25px",
        }}
      >
        <h2>
          Employee Information
        </h2>

        <p>
          <strong>
            Employee ID:
          </strong>{" "}
          {user?.employeeId}
        </p>

        <p>
          <strong>
            Department:
          </strong>{" "}
          {user?.department}
        </p>

        <p>
          <strong>
            Role:
          </strong>{" "}
          {user?.role}
        </p>
      </div>

      {/* Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
        }}
      >
        {cards.map((card) => (
          <div
            key={card.title}
            style={{
              background: "white",
              borderRadius: "18px",
              padding: "25px",
              boxShadow:
                "0 8px 20px rgba(0,0,0,0.08)",
              borderLeft:
                `6px solid ${card.color}`,
            }}
          >
            <div
              style={{
                fontSize: "30px",
              }}
            >
              {card.icon}
            </div>

            <h3>
              {card.title}
            </h3>

            <h1
              style={{
                color: card.color,
                margin: 0,
              }}
            >
              {card.value}
            </h1>
          </div>
        ))}
      </div>

      {/* Attendance Status */}

      {report && (
        <div
          style={{
            marginTop: "30px",
            background: "white",
            padding: "25px",
            borderRadius: "18px",
            boxShadow:
              "0 8px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h2>
            Attendance Status
          </h2>

          <h1
            style={{
              color: "#0a1633",
            }}
          >
            {getStatus()}
          </h1>
        </div>
      )}
    </div>
  );
}

export default EmployeeDashboard;