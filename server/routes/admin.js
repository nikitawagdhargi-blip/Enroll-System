const express = require('express');
const router = express.Router();
const { getEnrolledStudents, stats } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

router.get('/course/:id/students', protect, admin, getEnrolledStudents);
router.get('/stats', protect, admin, stats);

module.exports = router;
