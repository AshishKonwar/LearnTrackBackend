const User     = require("../models/User");
const Progress = require("../models/Progress");
const mongoose = require("mongoose");

const getMentorOverview = async () => {
  const [totalStudents, overviewStats, mostTakenCourses] = await Promise.all([

    User.countDocuments({ role: "student" }),

    Progress.aggregate([
      {
        $lookup: {
          from:         "courses",
          localField:   "course",
          foreignField: "_id",
          as:           "course",
        },
      },
      { $unwind: "$course" },
      {
        $group: {
          _id:             null,
          totalEnrollments: { $sum: 1 },
          avgCompletionRate: {
            $avg: {
              $cond: [
                { $gt: [{ $size: "$course.lessons" }, 0] },
                {
                  $multiply: [
                    { $divide: [{ $size: "$completedLessons" }, { $size: "$course.lessons" }] },
                    100,
                  ],
                },
                0,
              ],
            },
          },
        },
      },
      {
        $project: {
          _id:              0,
          totalEnrollments: 1,
          avgCompletionRate: { $round: ["$avgCompletionRate", 0] },
        },
      },
    ]),

    // Most taken courses ranked by enrollment count
    Progress.aggregate([
      {
        $group: {
          _id:                 "$course",
          enrollmentCount:     { $sum: 1 },
          completedLessonsSum: { $sum: { $size: "$completedLessons" } },
        },
      },
      {
        $lookup: {
          from:         "courses",
          localField:   "_id",
          foreignField: "_id",
          as:           "course",
        },
      },
      { $unwind: "$course" },
      { $sort: { enrollmentCount: -1 } },
      { $limit: 10 },
      {
        $project: {
          _id:                 0,
          courseId:            "$course._id",
          courseTitle:         "$course.title",
          totalLessons:        { $size: "$course.lessons" },
          enrollmentCount:     1,
          avgCompletedLessons: {
            $round: [{ $divide: ["$completedLessonsSum", "$enrollmentCount"] }, 1],
          },
        },
      },
    ]),
  ]);

  return {
    totalStudents,
    totalEnrollments:  overviewStats[0]?.totalEnrollments  || 0,
    avgCompletionRate: overviewStats[0]?.avgCompletionRate || 0,
    mostTakenCourses,
  };
};

const getAllStudents = async () => {
  const students = await Progress.aggregate([
    // Group all progress records per student
    {
      $group: {
        _id:             "$user",
        enrolledCourses: { $sum: 1 },
        allCourseIds:    { $push: "$course" },
        allLessonIds:    { $push: "$completedLessons" },
        completedLessons: { $sum: { $size: "$completedLessons" } },
      },
    },

    {
      $lookup: {
        from:         "lessons",
        localField:   "allLessonIds",
        foreignField: "_id",
        as:           "lessonDetails",
      },
    },

    {
      $lookup: {
        from:         "courses",
        localField:   "allCourseIds",
        foreignField: "_id",
        as:           "courseDetails",
      },
    },

    {
      $lookup: {
        from:         "users",
        localField:   "_id",
        foreignField: "_id",
        as:           "user",
      },
    },
    { $unwind: "$user" },

    { $match: { "user.role": "student" } },

    {
      $project: {
        _id:             0,
        studentId:       "$user._id",
        name:            "$user.name",
        email:           "$user.email",
        joinedAt:        "$user.createdAt",
        enrolledCourses: 1,
        completedLessons: 1,
        timeSpent:       { $sum: "$lessonDetails.duration" },
        overallProgress: {
          $round: [
            {
              $avg: {
                $map: {
                  input: "$courseDetails",
                  as:    "c",
                  in: {
                    $cond: [
                      { $gt: [{ $size: "$$c.lessons" }, 0] },
                      {
                        $multiply: [
                          { $divide: [{ $size: "$completedLessons" }, { $size: "$$c.lessons" }] },
                          100,
                        ],
                      },
                      0,
                    ],
                  },
                },
              },
            },
            0,
          ],
        },
      },
    },

    { $sort: { name: 1 } },
  ]);

  return students;
};

const getStudentProgress = async (studentId) => {
  const student = await User.findById(studentId).select("name email");

  if (!student) {
    const error = new Error("Student not found");
    error.statusCode = 404;
    throw error;
  }

  const courses = await Progress.aggregate([
    {
      $match: { user: new mongoose.Types.ObjectId(studentId) },
    },

    // Get lesson durations for timeSpent
    {
      $lookup: {
        from:         "lessons",
        localField:   "completedLessons",
        foreignField: "_id",
        as:           "lessonDetails",
      },
    },

    {
      $lookup: {
        from:         "courses",
        localField:   "course",
        foreignField: "_id",
        as:           "course",
      },
    },
    { $unwind: "$course" },

    {
      $project: {
        _id:              0,
        courseId:         "$course._id",
        courseTitle:      "$course.title",
        totalLessons:     { $size: "$course.lessons" },
        completedLessons: { $size: "$completedLessons" },
        timeSpent:        { $sum: "$lessonDetails.duration" },
        progressPercentage: {
          $round: [
            {
              $cond: [
                { $gt: [{ $size: "$course.lessons" }, 0] },
                {
                  $multiply: [
                    { $divide: [{ $size: "$completedLessons" }, { $size: "$course.lessons" }] },
                    100,
                  ],
                },
                0,
              ],
            },
            0,
          ],
        },
        status: {
          $switch: {
            branches: [
              {
                case: { $eq: [{ $size: "$completedLessons" }, 0] },
                then: "not_started",
              },
              {
                case: { $lt: [{ $size: "$completedLessons" }, { $size: "$course.lessons" }] },
                then: "in_progress",
              },
            ],
            default: "completed",
          },
        },
      },
    },

    { $sort: { courseTitle: 1 } },
  ]);

  return {
    student: { id: student._id, name: student.name, email: student.email },
    courses,
  };
};

module.exports = { getMentorOverview, getAllStudents, getStudentProgress };