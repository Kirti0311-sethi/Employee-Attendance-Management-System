const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    employeeId: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      required: true,
    },

    date: {
      type: String,
      required: true,
    },

    checkIn: {
      type: String,
    },

    checkOut: {
      type: String,
    },

    workedHours: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      default: "Present",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Attendance", attendanceSchema);