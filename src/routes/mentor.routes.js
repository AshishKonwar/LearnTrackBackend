const express          = require("express");
const mentorController = require("../controllers/mentor.controller");
const requireRole      = require("../utils/requireRole"); 
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.use(authMiddleware, requireRole("mentor"));

router.get("/overview",                        mentorController.getMentorOverview);
router.get("/students",                        mentorController.getAllStudents);
router.get("/students/:studentId/progress",    mentorController.getStudentProgress);

module.exports = router;
