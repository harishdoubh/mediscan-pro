const mongoose = require('mongoose');

const predictionSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Patient',
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  diseaseType: {
    type: String,
    enum: ['Diabetes', 'Heart Disease', 'Parkinsons'],
    required: true,
  },
  inputData: {
    type: Object,
    required: true,
  },
  result: {
    type: Number,
    required: true,
  },
  riskLevel: {
    type: String,
    enum: ['Low', 'Moderate', 'High'],
    required: true,
  },
  aiInsights: {
    type: String,
  },
  emailSentAt: {
    type: Date,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Prediction', predictionSchema);
