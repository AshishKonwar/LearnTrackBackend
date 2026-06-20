const Activity = require("../src/models/Activity");
const User = require("../src/models/User");
const Course = require("../src/models/Course");
const Lesson = require("../src/models/Lesson");

const seedActivities = async () => {
  await Activity.deleteMany();

  const users = await User.find({
    role: "student",
  });

  const courses = await Course.find();
  const lessons = await Lesson.find();

  if (!courses.length || !lessons.length) {
    throw new Error(
      "Courses and Lessons must be seeded before Activities"
    );
  }

  const activities = [];

  users.forEach((user) => {
    activities.push({
      user: user._id,
      courseId: courses[0]._id,
      eventType: "course_enrolled",
    });

    activities.push({
      user: user._id,
      courseId: courses[0]._id,
      lessonId: lessons[0]._id,
      lessonName: lessons[0].title,
      eventType: "lesson_started",
    });

    activities.push({
      user: user._id,
      courseId: courses[0]._id,
      lessonId: lessons[0]._id,
      lessonName: lessons[0].title,
      eventType: "lesson_completed",
    });
  });

  const createdActivities =
    await Activity.insertMany(activities);

  console.log(
    `${createdActivities.length} activities seeded`
  );

  return createdActivities;
};

module.exports = seedActivities;
