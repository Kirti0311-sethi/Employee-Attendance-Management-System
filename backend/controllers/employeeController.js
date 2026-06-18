const Employee = require("../models/Employee");

const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find(
      {},
      {
        password: 0,
      }
    );

    res.json(employees);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAllEmployees,
};