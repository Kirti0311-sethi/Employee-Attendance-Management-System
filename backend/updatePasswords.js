const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Employee = require("./models/Employee");

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    const employees =
      await Employee.find();

    for (const emp of employees) {
      const newPassword =
        `${emp.employeeId}@123`;

      const hashedPassword =
        await bcrypt.hash(
          newPassword,
          10
        );

      await Employee.updateOne(
        {
          _id: emp._id,
        },
        {
          $set: {
            password:
              hashedPassword,
          },
        }
      );

      console.log(
        `${emp.employeeId} -> ${newPassword}`
      );
    }

    console.log(
      "All passwords updated successfully!"
    );

    process.exit();

  })
  .catch((err) => {
    console.log(err);
  });