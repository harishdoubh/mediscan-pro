const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { generateReport, sendEmailReport } = require('../controllers/reportController');

router.post('/generate', protect, generateReport);
router.post('/send-email', protect, sendEmailReport);

module.exports = router;
