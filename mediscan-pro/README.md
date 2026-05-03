# MediScan Pro 🩺

![MediScan Pro Banner](https://via.placeholder.com/1200x400/0a0f1e/3b82f6?text=MediScan+Pro+-+Precision+Diagnostics+Powered+by+AI)

> **Precision Diagnostics, Powered by Intelligence.**  
> A production-grade, three-tier full-stack medical application utilizing Machine Learning to predict chronic diseases (Diabetes, Heart Disease, Parkinson's) with explainable AI (XAI) capabilities.

---

## 🛠️ Tech Stack & Architecture

- **Frontend:** React.js, Vite, Tailwind CSS, Framer Motion, Recharts, Zod
- **Backend API:** Node.js, Express.js, MongoDB (Mongoose), JWT Auth, PDFKit
- **ML Microservice:** Python, FastAPI, Scikit-Learn, XGBoost, Uvicorn
- **AI Integration:** OpenAI API (GPT-3.5-Turbo) for Clinical Insights

### Architecture Diagram
```text
[ React.js Frontend ] <--- REST API ---> [ Node.js Backend ] <--- Mongoose ---> [ MongoDB ]
        |                                        |
        | (Direct ML Fetch or Proxy)             | (OpenAI API / PDF Generation)
        v                                        v
[ FastAPI ML Service ] <-------------------> [ External Services ]
        |
 [ .pkl Models ]
```

---

## ✨ Standout Features

- [x] **Multi-Disease Prediction:** Type 2 Diabetes, Cardiovascular Disease, Parkinson's.
- [x] **Explainable AI (XAI):** Transparent feature importance breakdowns ensuring medical professionals understand *why* a prediction was made.
- [x] **AI Clinical Synthesis:** OpenAI integration to generate human-readable, third-person clinical insights based on raw ML output.
- [x] **Human Body Risk Heatmap:** SVG visualizations indicating the affected organs organically based on the diagnosis.
- [x] **Dynamic PDF Reporting:** One-click PDF generation with flagged anomalous metrics and structured data.
- [x] **Premium SaaS Medical UI:** Deep navy theme, glassmorphism, Framer Motion transitions, responsive layouts, and skeleton loaders.
- [x] **Doctor Note Management & Patient Timelines:** Track health progression and risk deterioration over time.

---

## 🚀 Setup & Installation

Ensure you have Node.js, Python 3.9+, and MongoDB installed.

### 1. Backend Setup
```bash
cd backend
npm install
# Create a .env file:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/mediscan
# JWT_SECRET=your_jwt_secret
# OPENAI_API_KEY=your_openai_key (optional)
npm run dev
```

### 2. ML Microservice Setup
```bash
cd ml-service
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 📸 Screenshots
*(Add high-resolution screenshots of Dashboard, Forms, and PDF Reports here)*

---

## 👥 Credits
Developed as a capstone Computer Science project focusing on the intersection of Machine Learning, Full-Stack Architecture, and Health Informatics.
