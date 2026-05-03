const OpenAI = require('openai');

const generateInsights = async (diseaseType, inputData, result, probability) => {
  const apiKey = process.env.OPENAI_API_KEY;
  const dataString = JSON.stringify(inputData);
  
  if (!apiKey) {
    return generateFallbackInsights(diseaseType, inputData, result, probability);
  }

  try {
    const openai = new OpenAI({ apiKey });
    
    let prompt = `You are a clinical decision support AI assistant for MediScan Pro diagnostic platform. A patient has been assessed with the following metrics: ${dataString}. The ML model predicts ${result} with ${probability}% confidence. Provide a brief clinical-style summary (3-4 sentences) covering: risk interpretation, key contributing factors based on the values, and one actionable recommendation. Be specific to the numbers, not generic. Write in third person clinical style.`;
    
    if (diseaseType === 'heart') {
       prompt = `You are a clinical decision support AI assistant for MediScan Pro. A cardiovascular assessment used metrics: ${dataString}. Prediction: ${result} with ${probability}% confidence. Provide a brief 3-4 sentence clinical summary covering risk interpretation, key contributing factors (like cholesterol or BP), and an actionable recommendation. Write in third-person clinical style.`;
    } else if (diseaseType === 'parkinsons') {
       prompt = `You are a clinical decision support AI assistant for MediScan Pro. A neurological voice assessment used metrics: ${dataString}. Prediction: ${result} with ${probability}% confidence. Provide a brief 3-4 sentence clinical summary covering risk interpretation, key acoustic variations contributing to this, and an actionable recommendation. Write in third-person clinical style.`;
    }
    
    const completion = await openai.chat.completions.create({
      messages: [{ role: "system", content: prompt }],
      model: "gpt-3.5-turbo",
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error("OpenAI API error:", error);
    return generateFallbackInsights(diseaseType, inputData, result, probability);
  }
};

const generateFallbackInsights = (diseaseType, inputData, result, probability) => {
  const risk = probability > 65 ? "high" : probability > 35 ? "moderate" : "low";
  let insights = `The ML diagnostic tool indicates a ${risk} risk probability (${probability}%) for ${diseaseType}. `;
  
  if (diseaseType === 'diabetes') {
    if (inputData.Glucose && inputData.Glucose > 125) insights += "Elevated glucose levels are a primary contributing factor. ";
    if (inputData.BMI && inputData.BMI > 30) insights += "High BMI indicates obesity-related risks. ";
    insights += "Recommend comprehensive metabolic panel and dietary consultation.";
  } else if (diseaseType === 'heart') {
    if (inputData.chol && inputData.chol > 200) insights += "Elevated serum cholesterol is noted. ";
    if (inputData.trestbps && inputData.trestbps > 130) insights += "Resting blood pressure is above normal parameters. ";
    insights += "Recommend cardiovascular monitoring and lipid profile management.";
  } else {
    insights += "Acoustic variance measures indicate potential neurological tremors. Recommend comprehensive neurological evaluation.";
  }
  return insights;
}

module.exports = { generateInsights };
