const Prediction = require('../models/Prediction');
const { generateInsights } = require('../services/ai.service');

const getInsights = async (req, res) => {
  try {
    const { diseaseType, inputData, result, probability } = req.body;
    const insights = await generateInsights(diseaseType, inputData, result, probability);
    res.json({ insights });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createPrediction = async (req, res) => {
  try {
    const { patientId, diseaseType, inputData, result, riskLevel, aiInsights } = req.body;
    const prediction = await Prediction.create({
      patientId, doctorId: req.user._id, diseaseType, inputData, result, riskLevel, aiInsights
    });
    res.status(201).json(prediction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllPredictions = async (req, res) => {
  try {
    // Populate the patientId to get the patient's name
    const predictions = await Prediction.find({ doctorId: req.user._id })
      .populate('patientId', 'name patientId')
      .sort({ createdAt: -1 });
    res.json(predictions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPredictionsByPatient = async (req, res) => {
  try {
    const predictions = await Prediction.find({ patientId: req.params.patientId }).sort({ createdAt: -1 });
    res.json(predictions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getInsights, createPrediction, getPredictionsByPatient, getAllPredictions };
