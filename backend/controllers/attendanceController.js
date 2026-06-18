const Attendance = require("../models/Attendance");

/*
=========================
GET ALL ATTENDANCE
=========================
*/
const getAttendance = async (req, res) => {
  try {

    const records =
      await Attendance.find()
      .sort({ date: -1 });

    res.json(records);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

/*
=========================
CHECK IN
=========================
*/
const checkIn = async (req, res) => {
  try {

    const { employeeId } = req.body;

    const today =
      new Date()
        .toISOString()
        .split("T")[0];

    const existingAttendance =
      await Attendance.findOne({
        employeeId,
        date: today,
      });

    if (existingAttendance) {
      return res.status(400).json({
        message:
          "Already checked in today",
      });
    }

    const attendance =
      await Attendance.create({
        employeeId,
        date: today,
        checkIn: new Date(),
      });

    res.status(201).json(
      attendance
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

/*
=========================
CHECK OUT
=========================
*/
const checkOut = async (req, res) => {
  try {

    const { employeeId } = req.body;

    const today =
      new Date()
        .toISOString()
        .split("T")[0];

    const attendance =
      await Attendance.findOne({
        employeeId,
        date: today,
      });

    if (!attendance) {
      return res.status(404).json({
        message:
          "Check-in not found",
      });
    }

    attendance.checkOut =
      new Date();

    const diff =
      attendance.checkOut -
      attendance.checkIn;

    attendance.workedHours =
      diff /
      (1000 * 60 * 60);

    await attendance.save();

    res.json(attendance);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  getAttendance,
  checkIn,
  checkOut,
};