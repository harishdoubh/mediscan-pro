const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getChatResponse } = require('../services/geminiService');

router.post('/message', protect, async (req, res) => {
  try {
    const { message, conversationHistory, context } = req.body;
    
    let finalMessage = message;
    
    if (context) {
      finalMessage = `Context: Doctor is viewing a ${context.diseaseType} prediction result. 
      Patient age: ${context.age}. 
      Risk level: ${context.riskLevel}. 
      Confidence: ${context.confidence}%.
      Key values: ${context.keyMetrics}.
      
      Doctor's question: ${message}`;
    }
    
    const reply = await getChatResponse(
      finalMessage, 
      conversationHistory || [],
      req.user._id
    );
    
    res.json({ 
      reply, 
      timestamp: new Date().toISOString() 
    });
  } catch (error) {
    console.error('Gemini API error:', error);
    res.status(500).json({ 
      error: 'Chatbot unavailable. Please try again.' 
    });
  }
});

module.exports = router;
