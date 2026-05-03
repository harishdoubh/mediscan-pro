const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');

// Mock route for dashboard stats
router.get('/', protect, (req, res) => {
  res.json({ message: 'Dashboard stats route' });
});

module.exports = router;
