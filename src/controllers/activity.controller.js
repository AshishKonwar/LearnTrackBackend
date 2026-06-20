const activityService = require("../services/activity.service");

const getRecentActivity =
  async (req, res) => {
    try {
      const data =
        await activityService.getRecentActivity(
          req.user._id
        );

      return res
        .status(200)
        .json(data);
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        message:
          "Internal server error",
      });
    }
  };

module.exports = { getRecentActivity };