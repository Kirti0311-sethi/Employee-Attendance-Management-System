const mongoose = require("mongoose");
const XLSX = require("xlsx");
const dotenv = require("dotenv");

const Attendance = require("../models/Attendance");
const Employee = require("../models/Employee");

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const importAttendance = async () => {
  try {

    const workbook = XLSX.readFile(
      "../DRDO_Attendance_Dataset_100_Employees.xlsx"
    );

    const sheet =
      workbook.Sheets["Attendance_June2026"];

    const attendanceData =
      XLSX.utils.sheet_to_json(sheet);

    await Attendance.deleteMany();

    const employees = await Employee.find();

    const employeeMap = {};

    employees.forEach(emp => {
      employeeMap[emp.employeeId] =
        emp.department;
    });

    const formattedAttendance =
      attendanceData.map(record => ({
        employeeId: record.EmployeeID,

        department:
          employeeMap[record.EmployeeID] || "Unknown",

        date: record.Date,

        checkIn: record.CheckIn || null,

        checkOut: record.CheckOut || null,

        workedHours:
          record.WorkedHours || 0,

        status:
          record.Status || "Absent"
      }));

    await Attendance.insertMany(
      formattedAttendance
    );

    console.log(
      `Imported ${formattedAttendance.length} attendance records`
    );

    process.exit();

  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

importAttendance();