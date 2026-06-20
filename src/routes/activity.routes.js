const express = require("express");
const { getRecentActivity } = require("../controllers/activity.controller.js");
 
const router = express.Router();
const authMiddleware = require(
  "../middleware/authMiddleware.js"
); 

router.get(
  "/recent",
  authMiddleware,
  getRecentActivity
);
 
module.exports = router;