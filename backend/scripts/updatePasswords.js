const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const Employee = require("../models/Employee");

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const updatePasswords = async () => {
  try {

    const hashedPassword =
      await bcrypt.hash(
        "123456",
        10
      );

    await Employee.updateMany(
      {},
      {
        password:
          hashedPassword,
      }
    );

    console.log(
      "All passwords updated successfully"
    );

    process.exit();

  } catch (error) {

    console.log(error);

    process.exit(1);
  }
};

updatePasswords();