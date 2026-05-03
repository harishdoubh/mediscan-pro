const mongoose = require('mongoose');
const validator = require('validator');


const patientSchema = new mongoose.Schema({
  patientId: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  gender: {
    type: String,
    required: true,
  },
  contact: {
    type: String,
  },
  email: {
    type: String,
    required: [true, 'Patient email is required'],
    unique: true,
    validate: [validator.isEmail, 'Please provide a valid email address']
  },
  bloodGroup: {
    type: String,
  },
  medicalHistory: [
    {
      condition: String,
      diagnosedYear: Number,
      notes: String,
    }
  ],
  doctorRecommendation: {
    type: String,
    default: ""
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Patient', patientSchema);
