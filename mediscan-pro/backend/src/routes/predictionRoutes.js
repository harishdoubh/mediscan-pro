const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getInsights, createPrediction, getPredictionsByPatient, getAllPredictions } = require('../controllers/predictionController');

router.post('/', protect, createPrediction);
router.get('/', protect, getAllPredictions);
router.post('/insights', protect, getInsights);
router.get('/patient/:patientId', protect, getPredictionsByPatient);

module.exports = router;
