import { useEffect, useState } from "react";
import API from "../services/api";

function EmployeeList() {
  const [employees, setEmployees] =
    useState([]);

  const [search, setSearch] =
    useState("");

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

  const filteredEmployees =
    employees.filter(
      (emp) =>
        emp.employeeId
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        emp.name
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        emp.department
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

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
          Employee Management
        </h1>

        <input
          type="text"
          placeholder="Search Employee..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          style={{
            width: "350px",
            padding: "12px",
            borderRadius: "8px",
            border:
              "1px solid #ccc",
            marginBottom: "20px",
          }}
        />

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
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.map(
              (emp) => (
                <tr
                  key={emp._id}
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
                    {emp.email}
                  </td>
                  <td>
                    {emp.role}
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

export default EmployeeList;