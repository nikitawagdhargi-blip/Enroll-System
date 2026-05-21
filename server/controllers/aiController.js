const axios = require('axios');

exports.chat = async (req, res) => {
  const { prompt } = req.body;
  // Placeholder: If OPENAI_API_KEY is set, forward request to OpenAI
  if (!process.env.OPENAI_API_KEY) return res.json({ answer: 'AI not configured on server.' });
  try {
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }]
    }, { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } });

    const answer = response.data.choices?.[0]?.message?.content || 'No answer';
    res.json({ answer });
  } catch (err) {
    res.status(500).json({ answer: 'AI error' });
  }
};

exports.recommend = async (req, res) => {
  // Very simple recommendation: return latest 5 courses
  const Course = require('../models/Course');
  const courses = await Course.find().sort({ createdAt: -1 }).limit(5);
  res.json(courses);
};

exports.summarize = async (req, res) => {
  const { text } = req.body;
  if (!process.env.OPENAI_API_KEY) return res.json({ summary: 'AI not configured.' });
  try {
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: `Summarize the following course content: ${text}` }]
    }, { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } });
    const summary = response.data.choices?.[0]?.message?.content || '';
    res.json({ summary });
  } catch (err) {
    res.status(500).json({ summary: 'AI error' });
  }
};
