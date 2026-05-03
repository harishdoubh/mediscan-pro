import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import api from '../../lib/axios';

import DiseaseSelector from '../../components/predictions/DiseaseSelector';
import DiabetesForm from '../../components/predictions/forms/DiabetesForm';
import HeartDiseaseForm from '../../components/predictions/forms/HeartDiseaseForm';
import ParkinsonsForm from '../../components/predictions/forms/ParkinsonsForm';
import ResultOverlay from '../../components/predictions/ResultOverlay';
import { Users } from 'lucide-react';

export default function Predictions() {
  const [selectedDisease, setSelectedDisease] = useState('diabetes');
  const [selectedPatient, setSelectedPatient] = useState('');
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [currentInputData, setCurrentInputData] = useState(null);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const { data } = await api.get('/patients');
        setPatients(data);
      } catch (err) {
        console.error('Failed to fetch patients', err);
      }
    };
    fetchPatients();
  }, []);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      const endpointMap = {
        'diabetes': 'diabetes',
        'heart': 'heart-disease',
        'parkinsons': 'parkinsons'
      };

      const mlResponse = await axios.post(`http://localhost:8000/predict/${endpointMap[selectedDisease]}`, formData);
      
      setCurrentInputData(formData);
      setResult(mlResponse.data);
      toast.success("Prediction generated successfully");

    } catch (error) {
      console.error(error);
      toast.error("Failed to generate prediction. Ensure ML service is running on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  const diseaseNames = {
    'diabetes': 'Type 2 Diabetes',
    'heart': 'Cardiovascular Disease',
    'parkinsons': "Parkinson's Disease"
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 relative">
      <div>
        <h1 className="text-2xl font-bold text-textPrimary">Clinical AI Diagnostics</h1>
        <p className="text-textSecondary text-sm">Select a diagnostic model and input patient metrics for evaluation.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-1 sticky top-24 space-y-6">
          <div className="bg-card border border-borderColor rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-textPrimary mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" /> Select Patient
            </h3>
            <select 
              value={selectedPatient} 
              onChange={(e) => setSelectedPatient(e.target.value)}
              className="w-full bg-background border border-borderColor rounded-xl py-3 px-4 text-textPrimary focus:outline-none focus:border-primary transition-colors appearance-none"
            >
              <option value="">-- Choose Patient --</option>
              {patients.map(p => (
                <option key={p._id} value={p._id}>{p.name} ({p.patientId || 'No ID'})</option>
              ))}
            </select>
          </div>
          <DiseaseSelector selected={selectedDisease} onSelect={setSelectedDisease} />
        </div>
        
        <div className="lg:col-span-2">
          {selectedDisease === 'diabetes' && <DiabetesForm onSubmit={handleSubmit} loading={loading} />}
          {selectedDisease === 'heart' && <HeartDiseaseForm onSubmit={handleSubmit} loading={loading} />}
          {selectedDisease === 'parkinsons' && <ParkinsonsForm onSubmit={handleSubmit} loading={loading} />}
        </div>
      </div>

      <ResultOverlay 
        result={result} 
        inputData={currentInputData}
        diseaseId={selectedDisease}
        diseaseName={diseaseNames[selectedDisease]} 
        patientId={selectedPatient}
        onClose={() => setResult(null)} 
      />
    </motion.div>
  );
}
