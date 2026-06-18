const mongoose = require("mongoose");
require("dotenv").config();

const Employee = require("./models/Employee");
const Attendance = require("./models/Attendance");

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {

    console.log("MongoDB Connected");

    await Attendance.deleteMany({});

    const employees =
      await Employee.find();

    const months = [
      0, // Jan
      1, // Feb
      2, // Mar
      3, // Apr
      4, // May
      5, // Jun
    ];

    for (const emp of employees) {

      for (const month of months) {

        const daysInMonth =
          new Date(
            2026,
            month + 1,
            0
          ).getDate();

        for (
          let day = 1;
          day <= daysInMonth;
          day++
        ) {

          const date =
            new Date(
              2026,
              month,
              day
            );

          const weekday =
            date.getDay();

          if (
            weekday === 0 ||
            weekday === 6
          ) {
            continue;
          }

          const workedHours =
            Number(
              (
                6 +
                Math.random() * 3
              ).toFixed(1)
            );

          await Attendance.create({
            employeeId:
              emp.employeeId,

            department:
              emp.department,

            date,

            checkIn: "09:00",

            checkOut: "17:00",

            workedHours,

            status: "Present",
          });
        }
      }
    }

    console.log(
      "Attendance Generated Successfully"
    );

    process.exit();

  })
  .catch((err) => {
    console.log(err);
  });