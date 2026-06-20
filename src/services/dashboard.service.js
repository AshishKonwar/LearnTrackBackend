const Progress = require("../models/Progress");
const Activity = require("../models/Activity");
const Lesson = require("../models/Lesson");

const mongoose = require("mongoose");

const getDashboardSummary = async (userId) => {
  const progressRecords = await Progress.find({
    user: userId,
  });

  const completedLessons = progressRecords.reduce(
    (total, item) =>
      total + item.completedLessons.length,
    0
  );

  const enrolledCourses = progressRecords.length;

  const lessonIds = progressRecords.flatMap(
  (item) => item.completedLessons
    );

    const lessons = await Lesson.find({
      _id: { $in: lessonIds },
    }).select("duration");

    const timeSpent = lessons.reduce(
      (total, lesson) => total + lesson.duration,
      0
    );
    
  return {
    completedLessons,
    enrolledCourses,
    timeSpent,
  };
};

const getCourseProgress = async (userId) => {
  const progressRecords =
    await Progress.find({
      user: userId,
    }).populate({
      path: "course",
      select: "title lessons",
    });

  const lessonIds =
    progressRecords.flatMap(
      (progress) =>
        progress.completedLessons
    );

  const lessons = await Lesson.find({
    _id: { $in: lessonIds },
  }).select("duration");

  const durationMap = lessons.reduce(
    (map, lesson) => {
      map[lesson._id.toString()] =
        lesson.duration;
      return map;
    },
    {}
  );

  return progressRecords.map(
    (progress) => {
      const completedLessonsCount =
        progress.completedLessons.length;

      const totalLessons =
        progress.course?.lessons?.length ||
        0;

      const timeSpent =
        progress.completedLessons.reduce(
          (total, lessonId) =>
            total +
            (durationMap[
              lessonId.toString()
            ] || 0),
          0
        );

      return {
        courseId: progress.course._id,
        courseTitle:
          progress.course.title,

        completedLessons:
          completedLessonsCount,

        totalLessons,

        timeSpent,

        progressPercentage:
          totalLessons > 0
            ? Math.round(
                (completedLessonsCount /
                  totalLessons) *
                  100
              )
            : 0,
      };
    }
  );
};

 
const getLearningTrends = async (
  userId
) => {
  const trends =
    await Progress.aggregate([
      {
        $match: {
          user:
            new mongoose.Types.ObjectId(
              userId
            ),
        },
      },

      {
        $lookup: {
          from: "lessons",
          localField:
            "completedLessons",
          foreignField: "_id",
          as: "lessonDetails",
        },
      },

      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$updatedAt",
            },
          },

          minutes: {
            $sum: {
              $sum:
                "$lessonDetails.duration",
            },
          },
        },
      },

      {
        $sort: {
          _id: 1,
        },
      },
    ]);

  return trends.map((item) => ({
    date: item._id,

    hours: Number(
      (item.minutes / 60).toFixed(2)
    ),
  }));
};

const getCompletionDistribution = async (
  userId
) => {
  const progressRecords =
    await Progress.find({
      user: userId,
    }).populate(
      "course",
      "lessons"
    );

  let totalLessons = 0;
  let completedLessons = 0;

  progressRecords.forEach(
    (progress) => {
      const lessonCount =
        progress.course?.lessons
          ?.length || 0;

      totalLessons += lessonCount;

      completedLessons +=
        progress.completedLessons
          .length;
    }
  );

  if (totalLessons === 0) {
    return [
      {
        id: "Completed",
        label: "Completed",
        value: 0,
      },
      {
        id: "In Progress",
        label: "In Progress",
        value: 0,
      },
      {
        id: "Not Started",
        label: "Not Started",
        value: 0,
      },
    ];
  }

  const notStartedLessons =
    totalLessons -
    completedLessons;

  return [
    {
      id: "Completed",
      label: "Completed",
      value: completedLessons,
    },
    {
      id: "Not Started",
      label: "Not Started",
      value: notStartedLessons,
    },
  ];
};

const getRecentActivities =
  async (userId) => {
    const activities =
      await Activity.find({
        user: userId,
      })
        .sort({
          createdAt: -1,
        })
        .limit(10);

    return activities.map(
      (activity) => ({
        eventType:
          activity.eventType,
        lessonName:
          activity.lessonName,
        createdAt:
          activity.createdAt
            .toISOString()
            .split("T")[0],
      })
    );
  };

module.exports = {
  getDashboardSummary,
  getCourseProgress,
  getLearningTrends,
  getCompletionDistribution,
  getRecentActivities,
};