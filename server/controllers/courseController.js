const Course = require('../models/Course');
const User = require('../models/User');

exports.getAll = async (req, res) => {
  const { search, category } = req.query;
  const filter = {};
  if (search) filter.title = { $regex: search, $options: 'i' };
  if (category) filter.category = category;

  const courses = await Course.find(filter).sort({ createdAt: -1 });
  res.json(courses);
};

exports.getOne = async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json(course);
};

exports.create = async (req, res) => {
  const data = req.body;
  const course = await Course.create(data);
  res.status(201).json(course);
};

exports.update = async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(course);
};

exports.remove = async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};

exports.enroll = async (req, res) => {
  const userId = req.user._id;
  const courseId = req.params.id;
  const course = await Course.findById(courseId);
  const user = await User.findById(userId);

  if (!course) return res.status(404).json({ message: 'Course not found' });
  if (course.studentsEnrolled.includes(userId)) return res.status(400).json({ message: 'Already enrolled' });

  course.studentsEnrolled.push(userId);
  user.enrolledCourses.push(courseId);

  await course.save();
  await user.save();

  res.json({ message: 'Enrolled successfully' });
};
