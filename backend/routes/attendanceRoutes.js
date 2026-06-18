const express = require("express");
const router = express.Router();

const {
  checkIn,
  checkOut,
  getAttendance,
} = require(
  "../controllers/attendanceController"
);

router.get(
  "/",
  getAttendance
);

router.post(
  "/checkin",
  checkIn
);

router.post(
  "/checkout",
  checkOut
);

module.exports = router;