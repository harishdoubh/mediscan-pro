require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./src/routes/authRoutes'));
app.use('/api/patients', require('./src/routes/patientRoutes'));
app.use('/api/predictions', require('./src/routes/predictionRoutes'));
app.use('/api/reports', require('./src/routes/reportRoutes'));
app.use('/api/chatbot', require('./src/routes/chatbotRoutes'));

// Placeholder for dashboard
app.get('/api/dashboard', (req, res) => res.json({ message: 'Dashboard API' }));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
