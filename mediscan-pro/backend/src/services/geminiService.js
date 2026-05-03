const Patient = require('../models/Patient');
const Prediction = require('../models/Prediction');

// AI service mocked to avoid API key requirements
async function getChatResponse(message, conversationHistory, doctorId) {
  const lowerMessage = message.toLowerCase();
  
  // Simulated delay for "AI thinking"
  await new Promise(resolve => setTimeout(resolve, 800));

  let response = "";

  // Check for patient analysis request
  // Matches phrases like "analyze report of john", "tell me about alice", "analyze alice"
  const analyzeMatch = lowerMessage.match(/(?:analyze(?: report of)?|tell me about) ([a-z\s]+)/i);
  
  if (analyzeMatch && doctorId) {
    // Remove trailing words like 'please', 'report', etc if any accidentally matched
    const rawName = analyzeMatch[1].trim().split(' ')[0]; // just take first word of the name to be safe or the whole thing
    const patientName = analyzeMatch[1].trim();
    
    // Search for patient in DB
    const patient = await Patient.findOne({ 
      name: { $regex: new RegExp(patientName, 'i') },
      doctorId: doctorId 
    });
    
    if (patient) {
      // Get the most recent prediction
      const prediction = await Prediction.findOne({ patientId: patient._id }).sort({ createdAt: -1 });
      
      if (prediction) {
        response = `I have analyzed the report for ${patient.name} (${patient.age}yo, ${patient.gender}). 
Recently evaluated for **${prediction.diseaseType}**. 
Risk Level: **${prediction.riskLevel}**.

**Precaution & Advisory:**
${prediction.aiInsights || 'Recommend a comprehensive medical checkup and lifestyle modifications based on the predicted risk level.'}

*Please use clinical judgment alongside AI results.*`;
      } else {
        response = `Patient ${patient.name} (${patient.age}yo, ${patient.gender}) is in your records, but there are no predictive diagnostic reports available yet. 
**Advisory:** Please conduct a baseline screening or run a diagnostic prediction first.`;
      }
      return response;
    } else {
      // Fallback if patient not found, maybe they were just asking a general question
      // We will let it fall through to the general rules below if it was a false match
      if (lowerMessage.includes("analyze")) {
         return `I could not find a patient named "${patientName}" in your records. Please check the exact name in your Patients list and try again.`;
      }
    }
  }

  if (lowerMessage.includes("diabetes") || lowerMessage.includes("glucose")) {
    response = "Based on the clinical parameters for Diabetes, high fasting glucose (above 126 mg/dL) and elevated BMI are strong indicators of risk. Ensure the patient undergoes an HbA1c test for confirmation. Please use clinical judgment alongside AI results.";
  } else if (lowerMessage.includes("heart") || lowerMessage.includes("blood pressure") || lowerMessage.includes("cholesterol") || lowerMessage.includes("ecg")) {
    response = "For cardiovascular risk assessment, pay close attention to resting blood pressure exceeding 130/80 mmHg and high cholesterol levels. Consider recommending an ECG and a lipid panel. Please use clinical judgment alongside AI results.";
  } else if (lowerMessage.includes("parkinson") || lowerMessage.includes("tremor") || lowerMessage.includes("voice") || lowerMessage.includes("mdvp")) {
    response = "Parkinson's disease prediction relies heavily on acoustic features like jitter, shimmer, and fundamental frequency variations (MDVP). Variations from normal ranges can indicate early onset. Please use clinical judgment alongside AI results.";
  } else if (lowerMessage.includes("hello") || lowerMessage.includes("hi ")) {
    response = "Hello Doctor. I am the MediScan Assistant. How can I assist you with clinical predictions or interpreting patient metrics today? You can also ask me to 'analyze report of [Patient Name]'.";
  } else if (lowerMessage.includes("thank")) {
    response = "You're welcome! Let me know if you need any further assistance with interpreting metrics or predictions.";
  } else {
    response = `I understand you're asking about "${message}". As an AI support system, I can provide general clinical insights related to our prediction models (Diabetes, Heart Disease, Parkinson's). I can also analyze specific patient reports if you provide their name. Could you provide more specific patient metrics or clarify your query? Please use clinical judgment alongside AI results.`;
  }

  return response;
}

module.exports = { getChatResponse };
