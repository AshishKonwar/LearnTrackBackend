const mentorService = require("../services/mentor.service");

const getMentorOverview = async (req, res) => {
  try {
    const data = await mentorService.getMentorOverview();
    return res.status(200).json(data);
  } catch (error) {
    console.error("getMentorOverview error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const getAllStudents = async (req, res) => {
  try {
    const data = await mentorService.getAllStudents();
    return res.status(200).json(data);
  } catch (error) {
    console.error("getAllStudents error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const getStudentProgress = async (req, res) => {
  try {
    const { studentId } = req.params;
    const data = await mentorService.getStudentProgress(studentId);
    return res.status(200).json(data);
  } catch (error) {
    const status  = error.statusCode || 500;
    const message = error.statusCode ? error.message : "Internal server error";
    if (!error.statusCode) console.error("getStudentProgress error:", error);
    return res.status(status).json({ message });
  }
};

module.exports = { getMentorOverview, getAllStudents, getStudentProgress };