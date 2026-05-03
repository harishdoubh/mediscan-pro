require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');
const Patient = require('./src/models/Patient');
const Prediction = require('./src/models/Prediction');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // Clear existing data
    await User.deleteMany({});
    await Patient.deleteMany({});
    await Prediction.deleteMany({});

    // Create a doctor user
    const doctor = await User.create({
      name: 'Dr. Smith',
      email: 'doctor@test.com',
      password: 'password123',
      role: 'doctor'
    });
    console.log('Doctor created');

    // Create patients
    const patients = [
      {
        patientId: 'MDS-001',
        name: 'John Doe',
        age: 45,
        gender: 'Male',
        contact: '123-456-7890',
        bloodGroup: 'O+',
        doctorId: doctor._id,
        medicalHistory: [
          { condition: 'Hypertension', diagnosedYear: 2020, notes: 'Managing with diet' }
        ]
      },
      {
        patientId: 'MDS-002',
        name: 'Jane Smith',
        age: 32,
        gender: 'Female',
        contact: '987-654-3210',
        bloodGroup: 'A-',
        doctorId: doctor._id,
        medicalHistory: []
      },
      {
        patientId: 'MDS-003',
        name: 'Alice Johnson',
        age: 65,
        gender: 'Female',
        contact: '555-123-4567',
        bloodGroup: 'B+',
        doctorId: doctor._id,
        medicalHistory: [
          { condition: 'Diabetes Type 2', diagnosedYear: 2018, notes: 'On medication' },
          { condition: 'High Cholesterol', diagnosedYear: 2021, notes: '' },
          { condition: 'Arthritis', diagnosedYear: 2015, notes: '' }
        ]
      }
    ];

    const insertedPatients = await Patient.insertMany(patients);
    console.log('Patients created');

    // Create a prediction for Alice Johnson
    await Prediction.create({
      patientId: insertedPatients[2]._id,
      doctorId: doctor._id,
      diseaseType: 'Diabetes',
      inputData: {
        glucose: 140,
        bloodPressure: 85,
        bmi: 29.5
      },
      result: 1,
      riskLevel: 'High',
      aiInsights: 'Monitor blood sugar, adjust diet.'
    });
    console.log('Prediction created');

    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
