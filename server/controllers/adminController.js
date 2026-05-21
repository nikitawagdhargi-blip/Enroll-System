const Course = require('../models/Course');
const User = require('../models/User');

exports.getEnrolledStudents = async (req, res) => {
  const course = await Course.findById(req.params.id).populate('studentsEnrolled', 'name email');
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json(course.studentsEnrolled);
};

exports.stats = async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalCourses = await Course.countDocuments();
  res.json({ totalUsers, totalCourses });
};
