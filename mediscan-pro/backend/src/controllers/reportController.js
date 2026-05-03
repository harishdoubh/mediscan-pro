const { generatePDF } = require('../services/pdf.service');
const { sendReportEmail } = require('../services/emailService');
const Report = require('../models/Report');
const Patient = require('../models/Patient');
const Prediction = require('../models/Prediction');


const generateReport = async (req, res) => {
  try {
    const { patient, prediction, insights } = req.body;
    
    const pdfBuffer = await generatePDF(patient, prediction, insights);
    
    const reportId = `RPT-${new Date().getFullYear()}-${Math.floor(Math.random()*10000)}`;
    
    await Report.create({
      reportId,
      patientId: patient?._id || null,
      doctorId: req.user._id,
      diseaseType: prediction.diseaseType
    });

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${reportId}.pdf"`,
      'Content-Length': pdfBuffer.length
    });
    
    res.send(pdfBuffer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

const sendEmailReport = async (req, res) => {
  try {
    const { predictionId, patientId } = req.body;

    const patient = await Patient.findById(patientId);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    if (!patient.email) return res.status(400).json({ message: 'Patient does not have an email address' });

    let predictionData = null;
    let dbPrediction = null;
    
    // If predictionId is provided, fetch it, else use req.body data
    if (predictionId) {
      dbPrediction = await Prediction.findById(predictionId);
      if (!dbPrediction) return res.status(404).json({ message: 'Prediction not found' });
      predictionData = dbPrediction;
    } else {
      predictionData = req.body.prediction;
    }

    // Ensure we have insight
    const insights = req.body.insights || predictionData.aiInsights || 'Detailed AI Insights are available in the full report.';

    // Prepare patient obj for PDF
    const patientObj = {
      name: patient.name,
      age: patient.age,
      gender: patient.gender,
      bloodGroup: patient.bloodGroup || 'N/A',
      doctorName: req.user.name || 'Dr. Smith'
    };

    // Prepare prediction obj for PDF
    const predObj = {
      diseaseType: predictionData.diseaseType || req.body.prediction?.diseaseType,
      inputData: predictionData.inputData,
      riskLevel: predictionData.riskLevel,
      confidence: Math.round((predictionData.result || req.body.prediction?.confidence) * 100) || 85
    };

    const pdfBuffer = await generatePDF(patientObj, predObj, insights);

    await sendReportEmail(
      patient.email,
      patient.name,
      patientObj.doctorName,
      pdfBuffer,
      predObj.confidence,
      predObj.diseaseType,
      predObj.riskLevel
    );

    if (dbPrediction) {
      dbPrediction.emailSentAt = new Date();
      await dbPrediction.save();
    }

    res.json({ success: true, sentTo: patient.email });
  } catch (error) {
    console.error('Error sending email report:', error);
    res.status(500).json({ message: 'Failed to send email' });
  }
};

module.exports = { generateReport, sendEmailReport };
