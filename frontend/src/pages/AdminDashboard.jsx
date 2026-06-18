import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard({ setPage }) {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    presentToday: 0,
    absentToday: 0,
    averageHours: 0,
  });

  const [currentTime, setCurrentTime] =
    useState(new Date());

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    fetchDashboardStats();

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const res = await API.get(
        "/dashboard/stats"
      );

      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  

  const cards = [
    {
      title: "Total Employees",
      value: stats.totalEmployees,
      color: "#2563eb",
      icon: "👥",
    },
    {
      title: "Present Today",
      value: stats.presentToday,
      color: "#16a34a",
      icon: "✅",
    },
    {
      title: "Absent Today",
      value: stats.absentToday,
      color: "#dc2626",
      icon: "❌",
    },
    {
      title: "Average Hours",
      value: stats.averageHours,
      color: "#ca8a04",
      icon: "⏰",
    },
  ];

  return (
    <div
      style={{
        padding: "30px",
        background: "transparent",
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
            Employee Attendance
            Management System
          </h1>

          <p
            style={{
              color: "#64748b",
              marginTop: "10px",
            }}
          >
            Welcome back, {user?.name}
          </p>
        </div>

        <div
          style={{
            textAlign: "right",
          }}
        >
          <p>
            {currentTime.toLocaleDateString(
              "en-IN",
              {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              }
            )}
          </p>

          <p>
            {currentTime.toLocaleTimeString(
              "en-IN"
            )}
          </p>
        </div>
      </div>

      {/* Dashboard Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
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
                fontSize: "32px",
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
    </div>
  );
}

export default AdminDashboard;