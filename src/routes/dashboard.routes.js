const express = require("express");
const router = express.Router();

const dashboardController = require("../controllers/dashboard.controller");
const authMiddleware = require("../middleware/authMiddleware");

router.get(
  "/summary",
  authMiddleware,
  dashboardController.getDashboardSummary
);

router.get(
  "/progress",
  authMiddleware,
  dashboardController.getCourseProgress
);

router.get(
  "/trends",
  authMiddleware,
  dashboardController.getLearningTrends
);

router.get(
  "/distribution",
  authMiddleware,
  dashboardController.getCompletionDistribution
);

router.get(
  "/activities",
  authMiddleware,
  dashboardController.getRecentActivities
);

module.exports = router;