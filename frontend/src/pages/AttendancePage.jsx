import { useEffect, useState } from "react";
import API from "../services/api";

function AttendancePage() {
  const [records, setRecords] =
    useState([]);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const res =
        await API.get(
          "/attendance"
        );

      setRecords(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredRecords =
    records.filter(
      (record) =>
        record.employeeId
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        record.department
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
          Attendance Records
        </h1>

        <input
          type="text"
          placeholder="Search by Employee ID or Department"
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
              <th>
                Department
              </th>
              <th>Date</th>
              <th>
                Check In
              </th>
              <th>
                Check Out
              </th>
              <th>
                Worked Hours
              </th>
              <th>
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredRecords
              .slice(0, 200)
              .map((record) => (
                <tr
                  key={
                    record._id
                  }
                >
                  <td>
                    {
                      record.employeeId
                    }
                  </td>

                  <td>
                    {
                      record.department
                    }
                  </td>

                  <td>
                    {new Date(
                      record.date
                    ).toLocaleDateString()}
                  </td>

                  <td>
                    {
                      record.checkIn
                    }
                  </td>

                  <td>
                    {
                      record.checkOut
                    }
                  </td>

                  <td>
                    {
                      record.workedHours
                    }
                  </td>

                  <td>
                    {
                      record.status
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

export default AttendancePage;