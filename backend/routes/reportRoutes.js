const express = require("express");

const router = express.Router();

const {
  departmentStats,
  employeeMonthlyReport,
  getDefaulters,
} = require("../controllers/reportController");

router.get(
  "/department-stats",
  departmentStats
);

router.get(
  "/monthly-report/:employeeId",
  employeeMonthlyReport
);

router.get(
  "/defaulters",
  getDefaulters
);

module.exports = router;