const Progress = require("../src/models/Progress");
const User = require("../src/models/User");
const Course = require("../src/models/Course");

const seedProgress = async () => {
  await Progress.deleteMany();

  const users = await User.find({
    role: "student",
  });

  const courses = await Course.find();

  const progress = [];

  users.forEach((user) => {
    courses.forEach((course) => {
      const totalLessons = course.lessons.length;

      const completedCount = Math.floor(
        Math.random() * (totalLessons + 1)
      );

      const completedLessons =
        course.lessons.slice(0, completedCount);

      progress.push({
        user: user._id,
        course: course._id,
        completedLessons,
        totalLessons,
        timeSpent: Math.floor(
          Math.random() * 500
        ),
      });
    });
  });

  const createdProgress =
    await Progress.insertMany(progress);

  console.log(
    `${createdProgress.length} progress records seeded`
  );

  return createdProgress;
};

module.exports = seedProgress;