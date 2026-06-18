const Employee = require("../models/Employee");
const Attendance = require("../models/Attendance");

const getDashboardStats = async (req, res) => {
  try {
    const totalEmployees = await Employee.countDocuments();

    const today = new Date().toISOString().split("T")[0];

    const presentToday = await Attendance.countDocuments({
      date: today,
    });

    const absentToday = totalEmployees - presentToday;

    const attendanceRecords = await Attendance.find();

    let totalHours = 0;

    attendanceRecords.forEach((record) => {
      totalHours += record.workedHours || 0;
    });

    const averageHours =
      attendanceRecords.length > 0
        ? (totalHours / attendanceRecords.length).toFixed(2)
        : 0;

    res.json({
      totalEmployees,
      presentToday,
      absentToday,
      averageHours,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};