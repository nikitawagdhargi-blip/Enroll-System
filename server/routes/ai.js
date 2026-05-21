const express = require('express');
const router = express.Router();
const { chat, recommend, summarize } = require('../controllers/aiController');

router.post('/chat', chat);
router.get('/recommend', recommend);
router.post('/summarize', summarize);

module.exports = router;
