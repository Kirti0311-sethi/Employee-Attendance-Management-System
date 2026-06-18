const Employee = require("../models/Employee");
const Attendance = require("../models/Attendance");

/*
====================================
Department Statistics
====================================
*/
const departmentStats = async (req, res) => {
  try {
    const stats = await Employee.aggregate([
      {
        $group: {
          _id: "$department",
          totalEmployees: {
            $sum: 1,
          },
        },
      },
    ]);

    res.json(stats);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/*
====================================
Monthly Employee Report
====================================
*/
const employeeMonthlyReport = async (req, res) => {
  try {

    const { employeeId } =
      req.params;

    const currentMonth =
      new Date().getMonth();

    const currentYear =
      new Date().getFullYear();

    const records =
      await Attendance.find({
        employeeId:
          employeeId.trim(),
      });

    let workedHours = 0;

    records.forEach(
      (record) => {

        const recordDate =
          new Date(record.date);

        if (
          recordDate.getMonth() ===
            currentMonth &&
          recordDate.getFullYear() ===
            currentYear
        ) {
          workedHours +=
            Number(
              record.workedHours
            ) || 0;
        }
      }
    );

    const requiredHours = 176;

    const pendingHours =
      Math.max(
        0,
        requiredHours -
          workedHours
      );

    res.json({
      employeeId,

      workedHours:
        Number(
          workedHours.toFixed(
            2
          )
        ),

      requiredHours,

      pendingHours:
        Number(
          pendingHours.toFixed(
            2
          )
        ),

      carryForwardHours:
        Number(
          pendingHours.toFixed(
            2
          )
        ),
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message:
        error.message,
    });

  }
};

/*
====================================
Defaulter Employees
====================================
*/
const getDefaulters = async (req, res) => {
  try {

    const month =
      parseInt(req.query.month);

    const year =
      parseInt(req.query.year);

    const employees =
      await Employee.find();

    const result = [];

    for (const emp of employees) {

      const attendance =
        await Attendance.find({
          employeeId:
            emp.employeeId,
        });

      let workedHours = 0;

      attendance.forEach(
        (record) => {

          const recordDate =
            new Date(record.date);

          const recordMonth =
            recordDate.getMonth() + 1;

          const recordYear =
            recordDate.getFullYear();

          if (
            recordMonth === month &&
            recordYear === year
          ) {
            workedHours +=
              record.workedHours || 0;
          }
        }
      );

      const requiredHours = 176;

      const pendingHours =
        requiredHours -
        workedHours;

      if (pendingHours > 0) {

        result.push({
          employeeId:
            emp.employeeId,

          name:
            emp.name,

          department:
            emp.department,

          workedHours:
            Number(
              workedHours.toFixed(2)
            ),

          requiredHours,

          pendingHours:
            Number(
              pendingHours.toFixed(2)
            ),
        });
      }
    }

    res.json(result);

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }
};

module.exports = {
  departmentStats,
  employeeMonthlyReport,
  getDefaulters,
};