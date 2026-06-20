const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
 
    eventType: {
      type: String,
      enum: [
        "lesson_started",
        "lesson_completed",
        "quiz_attempted",
        "quiz_passed",
        "course_enrolled",
      ],
      required: true,
    },
 
    lessonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lesson",
      default: null,
    },
 
    lessonName: {
      type: String,
      default: null,
    },
 
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      default: null,
    },
  },
  {
    timestamps: true, 
  }
);
 
module.exports = mongoose.model("Activity", activitySchema);