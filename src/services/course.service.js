const Progress = require("../models/Progress");
const Course = require("../models/Course");
const Lesson = require("../models/Lesson");
const Activity = require("../models/Activity");

const getCourses = async () => {
  return await Course.find().select(
    "_id title"
  );
};

const getCourseDetails = async (courseId) => {
  const course = await Course.findById(courseId);

  const lessons = await Lesson.find({
    course: courseId,
  });

  return {
    ...course.toObject(),
    lessons,
  };
};

const completeLesson = async (
  lessonId,
  userId
) => {
  const lesson =
    await Lesson.findById(lessonId);

  if (!lesson) {
    throw new Error("Lesson not found");
  }

  const totalLessons =
    await Lesson.countDocuments({
      course: lesson.course,
    });

  let progress = await Progress.findOne({
    user: userId,
    course: lesson.course,
  });

  if (!progress) {
    progress = await Progress.create({
      user: userId,
      course: lesson.course,
      completedLessons: [lessonId],
    });

    await Activity.create({
      user: userId,
      eventType: "lesson_completed",
      lessonId: lesson._id,
      lessonName: lesson.title,
      courseId: lesson.course,
    });
  } else {
    const alreadyCompleted =
      progress.completedLessons.some(
        (id) =>
          id.toString() === lessonId
      );

    if (!alreadyCompleted) {
      progress.completedLessons.push(
        lessonId
      );

      await Activity.create({
        user: userId,
        eventType: "lesson_completed",
        lessonId: lesson._id,
        lessonName: lesson.title,
        courseId: lesson.course,
      });
    }
  }

  const wasCompleted =
    progress.completed;

  progress.completed =
    progress.completedLessons.length ===
    totalLessons;

  await progress.save();

  if (
    progress.completed &&
    !wasCompleted
  ) {
    await Activity.create({
      user: userId,
      eventType: "course_completed",
      courseId: lesson.course,
    });
  }

  return progress;
};

const getLessonsByCourse = async (
  courseId,
  userId
) => {
  const lessons = await Lesson.find({
    course: courseId,
  });

  console.log("lessons", lessons); 

  console.log("userId", userId);

  const progress =
    await Progress.findOne({
      user: userId,
      course: courseId,
    });

    console.log("progress", progress);

  const completedLessonIds =
    progress?.completedLessons.map((id) =>
      id.toString()
    ) || [];

    console.log("completed lessons123", completedLessonIds);

  return lessons.map((lesson) => ({
    ...lesson.toObject(),
    completed:
      completedLessonIds.includes(
        lesson._id.toString()
      ),
  }));
};

module.exports = {
   getCourseDetails,
   getCourses,
   getLessonsByCourse, 
   completeLesson
}