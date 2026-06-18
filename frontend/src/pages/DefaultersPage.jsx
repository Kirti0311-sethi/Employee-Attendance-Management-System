import { useState } from "react";
import API from "../services/api";

function DefaultersPage() {
  const [month, setMonth] =
    useState(6);

  const [year, setYear] =
    useState(2026);

  const [data, setData] =
    useState([]);

  const fetchDefaulters =
    async () => {
      try {
        const res =
          await API.get(
            `/reports/defaulters?month=${month}&year=${year}`
          );

        setData(res.data);
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <div style={{ padding: "30px" }}>
      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "18px",
          boxShadow:
            "0 8px 20px rgba(0,0,0,0.08)",
        }}
      >
        <h1>
          ⚠️ Monthly Defaulters
        </h1>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <input
            type="number"
            value={month}
            onChange={(e) =>
              setMonth(
                e.target.value
              )
            }
            placeholder="Month"
          />

          <input
            type="number"
            value={year}
            onChange={(e) =>
              setYear(
                e.target.value
              )
            }
            placeholder="Year"
          />

          <button
            onClick={
              fetchDefaulters
            }
          >
            Generate
          </button>
        </div>

        <table
          border="1"
          cellPadding="10"
          style={{
            width: "100%",
            borderCollapse:
              "collapse",
          }}
        >
          <thead
            style={{
              background:
                "#0a1633",
              color: "white",
            }}
          >
            <tr>
              <th>
                Employee ID
              </th>
              <th>Name</th>
              <th>
                Department
              </th>
              <th>
                Worked Hours
              </th>
              <th>
                Required Hours
              </th>
              <th>
                Pending Hours
              </th>
            </tr>
          </thead>

          <tbody>
            {data.map(
              (emp) => (
                <tr
                  key={
                    emp.employeeId
                  }
                >
                  <td>
                    {
                      emp.employeeId
                    }
                  </td>

                  <td>
                    {emp.name}
                  </td>

                  <td>
                    {
                      emp.department
                    }
                  </td>

                  <td>
                    {
                      emp.workedHours
                    }
                  </td>

                  <td>
                    {
                      emp.requiredHours
                    }
                  </td>

                  <td>
                    {
                      emp.pendingHours
                    }
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DefaultersPage;