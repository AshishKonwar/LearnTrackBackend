const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/authMiddleware.js"
);

const {
  getCourses,
  getCourseDetails,
  getLessonsByCourse,
  completeLesson,
} = require(
  "../controllers/course.controller"
);

router.get("/", getCourses);

router.get(
  "/:courseId",
  authMiddleware,
  getCourseDetails
);

router.get(
  "/:courseId/lessons",
  authMiddleware,
  getLessonsByCourse
);

router.patch(
  "/lessons/:lessonId/complete",
  authMiddleware,
  completeLesson
);

module.exports = router;