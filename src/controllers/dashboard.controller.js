const dashboardService = require("../services/dashboard.service");

const getDashboardSummary = async (req, res) => {
  try {
    const userId = req.user.id;

    const summary =
      await dashboardService.getDashboardSummary(userId);

    return res.status(200).json(summary);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard summary"
    });
  }
};

const getCourseProgress = async (req, res) => {
  try {
    const progress =
      await dashboardService.getCourseProgress(
        req.user._id
      );

    res.status(200).json({
      success: true,
      data: progress,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getLearningTrends = async (req, res) => {
  try {
    const trends =
      await dashboardService.getLearningTrends(
        req.user._id
      );

    res.status(200).json({
      success: true,
      data: trends,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getCompletionDistribution = async (
  req,
  res
) => {
  try {
    const data =
      await dashboardService.getCompletionDistribution(
        req.user._id
      );

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getRecentActivities = async (
  req,
  res
) => {
  try {
    const activities =
      await dashboardService.getRecentActivities(
        req.user._id
      );

    res.status(200).json({
      success: true,
      data: activities,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardSummary,
  getCourseProgress,
  getLearningTrends,
  getCompletionDistribution,
  getRecentActivities
};