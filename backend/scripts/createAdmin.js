const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const Employee = require("../models/Employee");

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const createAdmin = async () => {
  try {
    const existingAdmin =
      await Employee.findOne({
        email: "admin@drdo.local",
      });

    if (existingAdmin) {
      console.log("Admin already exists");
      process.exit();
    }

    const hashedPassword =
      await bcrypt.hash(
        "123456",
        10
      );

    await Employee.create({
      employeeId: "ADM001",
      name: "Admin User",
      email: "admin@drdo.local",
      password: hashedPassword,
      department: "Management",
      role: "admin",
    });

    console.log(
      "Admin created successfully"
    );

    process.exit();

  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

createAdmin();