import { useEffect, useState } from "react";
import API from "../services/api";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";

function DepartmentStats() {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await API.get(
        "/reports/department-stats"
      );

      setStats(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  const COLORS = [
    "#2563eb",
    "#16a34a",
    "#dc2626",
    "#ca8a04",
    "#9333ea",
    "#0891b2",
    "#ea580c"
  ];

  return (
    <div
      style={{
        padding: "20px"
      }}
    >
      <h1>
        Department Statistics
      </h1>

      {/* Pie Chart */}

      <div
        style={{
          background: "white",
          borderRadius: "12px",
          padding: "20px",
          marginBottom: "30px",
          boxShadow:
            "0 4px 12px rgba(0,0,0,0.1)"
        }}
      >
        <h2>
          Department Distribution
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center"
          }}
        >
          <PieChart
            width={600}
            height={350}
          >
            <Pie
              data={stats}
              dataKey="totalEmployees"
              nameKey="_id"
              cx="50%"
              cy="50%"
              outerRadius={120}
              label
            >
              {stats.map(
                (entry, index) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[
                        index %
                        COLORS.length
                      ]
                    }
                  />
                )
              )}
            </Pie>

            <Tooltip />

            <Legend />
          </PieChart>
        </div>
      </div>

      {/* Table */}

      <div
        style={{
          background: "white",
          borderRadius: "12px",
          padding: "20px",
          boxShadow:
            "0 4px 12px rgba(0,0,0,0.1)"
        }}
      >
        <table
          border="1"
          cellPadding="10"
          style={{
            width: "100%",
            borderCollapse:
              "collapse"
          }}
        >
          <thead>
            <tr>
              <th>
                Department
              </th>

              <th>
                Total Employees
              </th>
            </tr>
          </thead>

          <tbody>
            {stats.map((dept) => (
              <tr key={dept._id}>
                <td>
                  {dept._id}
                </td>

                <td
                  style={{
                    textAlign:
                      "center"
                  }}
                >
                  {
                    dept.totalEmployees
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default DepartmentStats;