const courseService = require(
  "../services/course.service"
);

const getCourses = async (
  req,
  res
) => {
  const courses =
    await courseService.getCourses();

  res.status(200).json(courses);
};

const getCourseDetails = async (
  req,
  res
) => {
  const course =
    await courseService.getCourseDetails(
      req.params.courseId
    );

  res.status(200).json(course);
};

const getLessonsByCourse = async (
  req,
  res
) => {

  const lessons =
    await courseService.getLessonsByCourse(
      req.params.courseId,
      req.user._id
    );

  res.status(200).json(lessons);
};

const completeLesson = async (
  req,
  res
) => {
  const progress =
    await courseService.completeLesson(
      req.params.lessonId,
      req.user._id
    );

  res.status(200).json({
    success: true,
    progress,
  });
};

module.exports = {
  getCourses,
  getCourseDetails,
  getLessonsByCourse,
  completeLesson,
};