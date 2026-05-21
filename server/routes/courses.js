const express = require('express');
const router = express.Router();
const { getAll, getOne, create, update, remove, enroll } = require('../controllers/courseController');
const { protect } = require('../middleware/auth');

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', protect, create);
router.put('/:id', protect, update);
router.delete('/:id', protect, remove);
router.post('/:id/enroll', protect, enroll);

module.exports = router;
