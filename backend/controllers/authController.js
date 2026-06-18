const Employee = require("../models/Employee");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/*
=========================
REGISTER
=========================
*/
const register = async (req, res) => {
  try {
    const {
      employeeId,
      name,
      email,
      password,
      department,
      role,
    } = req.body;

    const userExists =
      await Employee.findOne({
        email,
      });

    if (userExists) {
      return res.status(400).json({
        message:
          "User already exists",
      });
    }

    const salt =
      await bcrypt.genSalt(10);

    const hashedPassword =
      await bcrypt.hash(
        password,
        salt
      );

    const employee =
      await Employee.create({
        employeeId,
        name,
        email,
        password:
          hashedPassword,
        department,
        role,
      });

    res.status(201).json(
      employee
    );

  } catch (error) {
    res.status(500).json({
      message:
        error.message,
    });
  }
};

/*
=========================
LOGIN
=========================
*/

const login = async (req, res) => {
  try {

    const {
      email,
      password,
    } = req.body;

    const employee =
      await Employee.findOne({
        email,
      });

    if (!employee) {
      return res.status(401).json({
        message:
          "Invalid Email",
      });
    }

    const isMatch =
      await bcrypt.compare(
        password,
        employee.password
      );

    if (!isMatch) {
      return res.status(401).json({
        message:
          "Invalid Password",
      });
    }

    const token =
      jwt.sign(
        {
          id: employee._id,
          role:
            employee.role,
        },
        "drdo_secret_key",
        {
          expiresIn: "1d",
        }
      );

    res.json({
      token,
      employeeId:
        employee.employeeId,
      name:
        employee.name,
      email:
        employee.email,
      role:
        employee.role,
      department:
        employee.department,
    });

  } catch (error) {
    res.status(500).json({
      message:
        error.message,
    });
  }
};

module.exports = {
  register,
  login,
};