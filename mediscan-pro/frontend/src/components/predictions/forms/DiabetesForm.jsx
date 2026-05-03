import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, ArrowRight } from 'lucide-react';

export default function DiabetesForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    Pregnancies: 0,
    Glucose: 100,
    BloodPressure: 80,
    SkinThickness: 20,
    Insulin: 79,
    BMI: 25.0,
    DiabetesPedigreeFunction: 0.5,
    Age: 45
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
          <Activity className="text-primary w-6 h-6" /> Diabetes Prediction Metrics
        </h2>
        <p className="text-textSecondary mt-2">Enter the patient's physiological parameters to evaluate onset risk.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-textPrimary">Pregnancies</label>
            <span className="text-sm text-textSecondary">{formData.Pregnancies}</span>
          </div>
          <input type="range" min="0" max="20" step="1" value={formData.Pregnancies} onChange={(e) => handleChange('Pregnancies', e.target.value)} className="w-full accent-primary" />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-textPrimary">Glucose Level</label>
            <span className="text-sm text-textSecondary">{formData.Glucose} mg/dL</span>
          </div>
          <div className="flex items-center gap-4">
            <input type="range" min="0" max="250" step="1" value={formData.Glucose} onChange={(e) => handleChange('Glucose', e.target.value)} className="w-full accent-primary" />
            <input type="number" value={formData.Glucose} onChange={(e) => handleChange('Glucose', e.target.value)} className="w-20 bg-surface border border-borderColor rounded-lg px-3 py-1.5 text-textPrimary text-sm focus:border-primary focus:outline-none" />
          </div>
          <div className="flex justify-between text-xs mt-1">
            <span className="text-success">Normal: 70-100</span>
            <span className="text-danger">Prediabetic: 100-125</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-textPrimary">Blood Pressure (Diastolic)</label>
            <span className="text-sm text-textSecondary">{formData.BloodPressure} mm Hg</span>
          </div>
          <input type="range" min="0" max="150" step="1" value={formData.BloodPressure} onChange={(e) => handleChange('BloodPressure', e.target.value)} className="w-full accent-primary" />
          <p className="text-xs text-textSecondary text-right">Normal: &lt; 80 mm Hg</p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-textPrimary">Skin Thickness</label>
            <span className="text-sm text-textSecondary">{formData.SkinThickness} mm</span>
          </div>
          <input type="range" min="0" max="99" step="1" value={formData.SkinThickness} onChange={(e) => handleChange('SkinThickness', e.target.value)} className="w-full accent-primary" />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-textPrimary">Insulin</label>
            <span className="text-sm text-textSecondary">{formData.Insulin} mu U/ml</span>
          </div>
          <input type="number" value={formData.Insulin} onChange={(e) => handleChange('Insulin', e.target.value)} className="w-full bg-surface border border-borderColor rounded-lg px-4 py-2 text-textPrimary focus:border-primary focus:outline-none" />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-textPrimary">BMI</label>
            <span className="text-sm text-textSecondary">{formData.BMI} kg/m²</span>
          </div>
          <input type="number" step="0.1" value={formData.BMI} onChange={(e) => handleChange('BMI', e.target.value)} className="w-full bg-surface border border-borderColor rounded-lg px-4 py-2 text-textPrimary focus:border-primary focus:outline-none" />
          <p className="text-xs text-textSecondary text-right">Normal: 18.5 - 24.9</p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-textPrimary">Diabetes Pedigree Function</label>
            <span className="text-sm text-textSecondary">{formData.DiabetesPedigreeFunction}</span>
          </div>
          <input type="range" min="0" max="2.5" step="0.01" value={formData.DiabetesPedigreeFunction} onChange={(e) => handleChange('DiabetesPedigreeFunction', e.target.value)} className="w-full accent-primary" />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-textPrimary">Age</label>
            <span className="text-sm text-textSecondary">{formData.Age} Yrs</span>
          </div>
          <input type="range" min="1" max="120" step="1" value={formData.Age} onChange={(e) => handleChange('Age', e.target.value)} className="w-full accent-primary" />
        </div>

      </div>

      <div className="mt-10">
        <button 
          type="submit" 
          disabled={loading}
          className="w-full py-4 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg shadow-primary/20 group"
        >
          {loading ? 'Processing ML Pipeline...' : 'Generate Prediction'}
          {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
        </button>
      </div>
    </motion.form>
  );
}
