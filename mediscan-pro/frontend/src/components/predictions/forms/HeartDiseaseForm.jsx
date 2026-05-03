import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';

export default function HeartDiseaseForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    age: 55, sex: 1, cp: 0, trestbps: 130, chol: 240, fbs: 0, 
    restecg: 1, thalach: 150, exang: 0, oldpeak: 1.5, slope: 1, ca: 0, thal: 2
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: parseFloat(value) || 0 }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <motion.form 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      onSubmit={handleSubmit} 
      className="bg-card border border-borderColor rounded-3xl p-8"
    >
      <div className="mb-8 border-b border-borderColor pb-6">
        <h2 className="text-2xl font-bold text-textPrimary flex items-center gap-3">
          <Heart className="text-danger w-6 h-6" /> Cardiovascular Risk Assessment
        </h2>
        <p className="text-textSecondary mt-2">Enter patient clinical results to predict probability of heart disease.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Age & Sex */}
        <div className="flex gap-4">
          <div className="space-y-2 flex-1">
            <label className="text-sm font-medium text-textPrimary">Age</label>
            <input type="number" min="1" max="120" value={formData.age} onChange={(e) => handleChange('age', e.target.value)} className="w-full bg-surface border border-borderColor rounded-lg px-4 py-2 text-textPrimary focus:border-primary focus:outline-none" />
          </div>
          <div className="space-y-2 flex-1">
            <label className="text-sm font-medium text-textPrimary">Sex</label>
            <div className="flex border border-borderColor rounded-lg overflow-hidden">
              <button type="button" onClick={() => handleChange('sex', 1)} className={`flex-1 py-2 text-sm font-medium transition-colors ${formData.sex === 1 ? 'bg-primary text-white' : 'bg-surface text-textSecondary hover:bg-surface/80'}`}>Male</button>
              <button type="button" onClick={() => handleChange('sex', 0)} className={`flex-1 py-2 text-sm font-medium transition-colors ${formData.sex === 0 ? 'bg-primary text-white' : 'bg-surface text-textSecondary hover:bg-surface/80'}`}>Female</button>
            </div>
          </div>
        </div>

        {/* Chest Pain */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-textPrimary">Chest Pain Type</label>
          <div className="grid grid-cols-4 border border-borderColor rounded-lg overflow-hidden">
            {['Typical', 'Atypical', 'Non-anginal', 'Asymptomatic'].map((type, idx) => (
              <button type="button" key={type} onClick={() => handleChange('cp', idx)} className={`py-2 text-xs font-medium transition-colors border-r last:border-r-0 border-borderColor ${formData.cp === idx ? 'bg-primary text-white' : 'bg-surface text-textSecondary hover:bg-surface/80'}`}>{type}</button>
            ))}
          </div>
        </div>

        {/* BP & Chol */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-textPrimary">Resting Blood Pressure (mm Hg)</label>
          <input type="number" value={formData.trestbps} onChange={(e) => handleChange('trestbps', e.target.value)} className="w-full bg-surface border border-borderColor rounded-lg px-4 py-2 text-textPrimary focus:border-primary focus:outline-none" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-textPrimary">Serum Cholestoral (mg/dl)</label>
          <input type="number" value={formData.chol} onChange={(e) => handleChange('chol', e.target.value)} className="w-full bg-surface border border-borderColor rounded-lg px-4 py-2 text-textPrimary focus:border-primary focus:outline-none" />
        </div>

        {/* FBS & Exang */}
        <div className="flex gap-4">
          <div className="space-y-2 flex-1">
            <label className="text-sm font-medium text-textPrimary" title="Fasting Blood Sugar > 120 mg/dl">FBS &gt; 120 mg/dl</label>
            <div className="flex border border-borderColor rounded-lg overflow-hidden">
              <button type="button" onClick={() => handleChange('fbs', 1)} className={`flex-1 py-2 text-sm font-medium transition-colors ${formData.fbs === 1 ? 'bg-danger text-white' : 'bg-surface text-textSecondary hover:bg-surface/80'}`}>True</button>
              <button type="button" onClick={() => handleChange('fbs', 0)} className={`flex-1 py-2 text-sm font-medium transition-colors ${formData.fbs === 0 ? 'bg-success text-white' : 'bg-surface text-textSecondary hover:bg-surface/80'}`}>False</button>
            </div>
          </div>
          <div className="space-y-2 flex-1">
            <label className="text-sm font-medium text-textPrimary">Exercise Angina</label>
            <div className="flex border border-borderColor rounded-lg overflow-hidden">
              <button type="button" onClick={() => handleChange('exang', 1)} className={`flex-1 py-2 text-sm font-medium transition-colors ${formData.exang === 1 ? 'bg-danger text-white' : 'bg-surface text-textSecondary hover:bg-surface/80'}`}>Yes</button>
              <button type="button" onClick={() => handleChange('exang', 0)} className={`flex-1 py-2 text-sm font-medium transition-colors ${formData.exang === 0 ? 'bg-success text-white' : 'bg-surface text-textSecondary hover:bg-surface/80'}`}>No</button>
            </div>
          </div>
        </div>

        {/* RestECG */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-textPrimary">Resting ECG Results</label>
          <select value={formData.restecg} onChange={(e) => handleChange('restecg', e.target.value)} className="w-full bg-surface border border-borderColor rounded-lg px-4 py-2.5 text-textPrimary focus:border-primary focus:outline-none appearance-none">
            <option value={0}>0 - Normal</option>
            <option value={1}>1 - ST-T wave abnormality</option>
            <option value={2}>2 - Left ventricular hypertrophy</option>
          </select>
        </div>

        {/* Thalach */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-textPrimary">Max Heart Rate Achieved</label>
          <input type="number" value={formData.thalach} onChange={(e) => handleChange('thalach', e.target.value)} className="w-full bg-surface border border-borderColor rounded-lg px-4 py-2 text-textPrimary focus:border-primary focus:outline-none" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-textPrimary">ST Depression (Oldpeak)</label>
          <input type="number" step="0.1" value={formData.oldpeak} onChange={(e) => handleChange('oldpeak', e.target.value)} className="w-full bg-surface border border-borderColor rounded-lg px-4 py-2 text-textPrimary focus:border-primary focus:outline-none" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-textPrimary">Slope of Peak Exercise ST Segment</label>
          <select value={formData.slope} onChange={(e) => handleChange('slope', e.target.value)} className="w-full bg-surface border border-borderColor rounded-lg px-4 py-2.5 text-textPrimary focus:border-primary focus:outline-none appearance-none">
            <option value={0}>0 - Upsloping</option>
            <option value={1}>1 - Flat</option>
            <option value={2}>2 - Downsloping</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-textPrimary">Number of Major Vessels (CA)</label>
          <select value={formData.ca} onChange={(e) => handleChange('ca', e.target.value)} className="w-full bg-surface border border-borderColor rounded-lg px-4 py-2.5 text-textPrimary focus:border-primary focus:outline-none appearance-none">
            <option value={0}>0 Vessels</option>
            <option value={1}>1 Vessel</option>
            <option value={2}>2 Vessels</option>
            <option value={3}>3 Vessels</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-textPrimary">Thalassemia (Thal)</label>
          <select value={formData.thal} onChange={(e) => handleChange('thal', e.target.value)} className="w-full bg-surface border border-borderColor rounded-lg px-4 py-2.5 text-textPrimary focus:border-primary focus:outline-none appearance-none">
            <option value={1}>1 - Normal</option>
            <option value={2}>2 - Fixed Defect</option>
            <option value={3}>3 - Reversable Defect</option>
          </select>
        </div>

      </div>

      <div className="mt-10">
        <button 
          type="submit" 
          disabled={loading}
          className="w-full py-4 bg-danger hover:bg-danger/90 text-white rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg shadow-danger/20 group"
        >
          {loading ? 'Processing ML Pipeline...' : 'Generate Prediction'}
          {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
        </button>
      </div>
    </motion.form>
  );
}
