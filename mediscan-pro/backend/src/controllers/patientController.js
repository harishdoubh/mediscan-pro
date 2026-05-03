const Patient = require('../models/Patient');

// @desc    Get all patients for the logged-in doctor
// @route   GET /api/patients
// @access  Private
const getPatients = async (req, res) => {
  try {
    // If admin, they can see all patients. If doctor, only their own.
    const filter = req.user.role === 'admin' ? {} : { doctorId: req.user._id };
    const patients = await Patient.find(filter).sort({ createdAt: -1 });
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single patient
// @route   GET /api/patients/:id
// @access  Private
const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (patient) {
      if (patient.doctorId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(401).json({ message: 'Not authorized to view this patient' });
      }
      res.json(patient);
    } else {
      res.status(404).json({ message: 'Patient not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a patient
// @route   POST /api/patients
// @access  Private
const createPatient = async (req, res) => {
  try {
    const { patientId, name, age, gender, contact, bloodGroup, email, medicalHistory } = req.body;

    const patientExists = await Patient.findOne({ patientId });
    if (patientExists) {
      return res.status(400).json({ message: 'Patient ID already exists' });
    }

    const patient = await Patient.create({
      patientId,
      name,
      age,
      gender,
      contact,
      bloodGroup,
      email,
      medicalHistory: medicalHistory || [],
      doctorId: req.user._id,
    });

    res.status(201).json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a patient
// @route   PUT /api/patients/:id
// @access  Private
const updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (patient) {
      if (patient.doctorId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(401).json({ message: 'Not authorized to update this patient' });
      }

      patient.name = req.body.name || patient.name;
      patient.age = req.body.age || patient.age;
      patient.gender = req.body.gender || patient.gender;
      patient.contact = req.body.contact || patient.contact;
      patient.bloodGroup = req.body.bloodGroup || patient.bloodGroup;
      patient.email = req.body.email || patient.email;
      
      if (req.body.doctorRecommendation !== undefined) {
        patient.doctorRecommendation = req.body.doctorRecommendation;
      }
      
      if (req.body.medicalHistory) {
        patient.medicalHistory = req.body.medicalHistory;
      }

      const updatedPatient = await patient.save();
      res.json(updatedPatient);
    } else {
      res.status(404).json({ message: 'Patient not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a patient
// @route   DELETE /api/patients/:id
// @access  Private
const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (patient) {
      if (patient.doctorId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(401).json({ message: 'Not authorized to delete this patient' });
      }

      await patient.deleteOne();
      res.json({ message: 'Patient removed' });
    } else {
      res.status(404).json({ message: 'Patient not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient,
};
