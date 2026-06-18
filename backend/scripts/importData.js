const mongoose = require("mongoose");
const XLSX = require("xlsx");
const dotenv = require("dotenv");

const Employee = require("../models/Employee");

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const importEmployees = async () => {
  try {

    const workbook = XLSX.readFile(
      "../DRDO_Attendance_Dataset_100_Employees.xlsx"
    );

    const sheet = workbook.Sheets["Employees"];

    const employees =
      XLSX.utils.sheet_to_json(sheet);

    await Employee.deleteMany();

    await Employee.insertMany(
      employees.map(emp => ({
        employeeId: emp.EmployeeID,
        name: emp.Name,
        email: emp.Email,
        password:
          "$2b$10$BYDEgRAgmLjyqt3955XX3uPOEIk0.dL3B5fzTectOJqQEA7jY2cZK",
        department: emp.Department,
        role: emp.Role
      }))
    );

    console.log(
      "Employees Imported Successfully"
    );

    process.exit();

  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

importEmployees();