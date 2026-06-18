import { useEffect, useState } from "react";
import API from "../services/api";

function ReportsPage() {
  const [employees, setEmployees] =
    useState([]);

  const [employeeId, setEmployeeId] =
    useState("");

  const [report, setReport] =
    useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res =
        await API.get("/employees");

      setEmployees(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchReport = async () => {
    try {
      const res =
        await API.get(
          `/reports/monthly-report/${employeeId}`
        );

      setReport(res.data);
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
          Monthly Reports
        </h1>

        <select
          value={employeeId}
          onChange={(e) =>
            setEmployeeId(
              e.target.value
            )
          }
          style={{
            padding: "12px",
            width: "350px",
            borderRadius: "8px",
            marginRight: "10px",
          }}
        >
          <option value="">
            Select Employee
          </option>

          {employees.map(
            (emp) => (
              <option
                key={
                  emp._id
                }
                value={
                  emp.employeeId
                }
              >
                {emp.name} (
                {
                  emp.employeeId
                }
                )
              </option>
            )
          )}
        </select>

        <button
          onClick={fetchReport}
          style={{
            background:
              "#2563eb",
            color: "white",
            border: "none",
            padding:
              "12px 20px",
            borderRadius:
              "8px",
            cursor: "pointer",
          }}
        >
          Generate Report
        </button>

        {report && (
          <div
            style={{
              marginTop:
                "25px",
              background:
                "#f8fafc",
              padding:
                "20px",
              borderRadius:
                "12px",
            }}
          >
            <h2>
              Employee Report
            </h2>

            <p>
              <strong>
                Employee ID:
              </strong>{" "}
              {
                report.employeeId
              }
            </p>

            <p>
              <strong>
                Worked Hours:
              </strong>{" "}
              {
                report.workedHours
              }
            </p>

            <p>
              <strong>
                Required Hours:
              </strong>{" "}
              {
                report.requiredHours
              }
            </p>

            <p>
              <strong>
                Pending Hours:
              </strong>{" "}
              {
                report.pendingHours
              }
            </p>

            <p>
              <strong>
                Carry Forward:
              </strong>{" "}
              {
                report.carryForwardHours
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ReportsPage;