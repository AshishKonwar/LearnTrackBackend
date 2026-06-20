const Activity = require("../models/Activity");

const POPULATE_COURSE = { path: "courseId", select: "title" };

const getRecentActivity = async (userId) => {

  console.log("this is the userId", userId);
  const [courseActivities, lessonActivities] = await Promise.all([
    Activity.find({
      user: userId,
      eventType: { $in: ["course_enrolled", "lesson_started"] },
      courseId: { $exists: true },
    })
      .populate(POPULATE_COURSE)
      .sort({ createdAt: -1 })
      .limit(10),

    Activity.find({ user: userId, eventType: "lesson_completed" })
      .populate(POPULATE_COURSE)
      .sort({ createdAt: -1 })
      .limit(3),
  ]);

  const seenIds = new Set();
  const recentCourses = courseActivities
    .filter((a) => {
      const id = a.courseId?._id.toString();
      if (!id || seenIds.has(id)) return false;
      seenIds.add(id);
      return true;
    })
    .slice(0, 3)
    .map((a) => ({
      id:        a.courseId._id,
      title:     a.courseId.title,
      eventType: a.eventType,
      createdAt: a.createdAt,
    }));

  const recentLessons = lessonActivities.map((a) => ({
    id:          a._id,
    lessonName:  a.lessonName,
    course:      a.courseId?.title,
    completedAt: a.createdAt,
  }));

  return { recentCourses, recentLessons };
};

module.exports = { getRecentActivity };