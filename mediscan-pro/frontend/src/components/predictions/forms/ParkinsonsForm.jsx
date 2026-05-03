import { useState } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, ArrowRight, Mic } from 'lucide-react';

export default function ParkinsonsForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    "MDVP:Fo(Hz)": 154.0, "MDVP:Fhi(Hz)": 174.0, "MDVP:Flo(Hz)": 120.0,
    "MDVP:Jitter(%)": 0.005, "MDVP:Jitter(Abs)": 0.00003, "MDVP:RAP": 0.002, "MDVP:PPQ": 0.003, "Jitter:DDP": 0.008,
    "MDVP:Shimmer": 0.02, "MDVP:Shimmer(dB)": 0.2, "Shimmer:APQ3": 0.01, "Shimmer:APQ5": 0.01, "MDVP:APQ": 0.02, "Shimmer:DDA": 0.04,
    "NHR": 0.02, "HNR": 22.0, "RPDE": 0.4, "DFA": 0.7, "spread1": -5.0, "spread2": 0.2, "D2": 2.0, "PPE": 0.2
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: parseFloat(value) || 0 }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const renderInput = (label, field, min, max, step) => (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <label className="text-xs font-medium text-textSecondary">{label}</label>
        <span className="text-xs text-textPrimary font-mono bg-background border border-borderColor px-2 py-0.5 rounded">{formData[field]}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={formData[field]} onChange={(e) => handleChange(field, e.target.value)} className="w-full accent-warning h-1" />
    </div>
  );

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
          <BrainCircuit className="text-warning w-6 h-6" /> Parkinson's Voice Analysis
        </h2>
        <p className="text-textSecondary mt-2 flex items-center gap-2">
          <Mic className="w-4 h-4" /> Acoustic features extracted from voice recordings
        </p>
        {/* Decorative Waveform */}
        <div className="flex items-center justify-center gap-1 mt-6 h-8 opacity-50">
          {[...Array(20)].map((_, i) => (
            <motion.div 
              key={i} 
              className="w-1.5 bg-warning rounded-full" 
              animate={{ height: ['20%', '100%', '20%'] }} 
              transition={{ duration: 1 + Math.random(), repeat: Infinity, delay: Math.random() }}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Frequency Group */}
        <div className="space-y-4 bg-surface p-5 rounded-2xl border border-borderColor">
          <h3 className="text-sm font-semibold text-textPrimary mb-4">Vocal Fundamental Frequency</h3>
          {renderInput('Average (Fo)', 'MDVP:Fo(Hz)', 80, 260, 0.1)}
          {renderInput('Maximum (Fhi)', 'MDVP:Fhi(Hz)', 100, 600, 0.1)}
          {renderInput('Minimum (Flo)', 'MDVP:Flo(Hz)', 60, 250, 0.1)}
        </div>

        {/* Jitter Group */}
        <div className="space-y-4 bg-surface p-5 rounded-2xl border border-borderColor">
          <h3 className="text-sm font-semibold text-textPrimary mb-4">Frequency Variation (Jitter)</h3>
          {renderInput('Jitter (%)', 'MDVP:Jitter(%)', 0, 0.03, 0.001)}
          {renderInput('Jitter (Abs)', 'MDVP:Jitter(Abs)', 0, 0.0003, 0.00001)}
          {renderInput('RAP', 'MDVP:RAP', 0, 0.02, 0.001)}
          {renderInput('PPQ', 'MDVP:PPQ', 0, 0.02, 0.001)}
          {renderInput('DDP', 'Jitter:DDP', 0, 0.06, 0.001)}
        </div>

        {/* Shimmer Group */}
        <div className="space-y-4 bg-surface p-5 rounded-2xl border border-borderColor">
          <h3 className="text-sm font-semibold text-textPrimary mb-4">Amplitude Variation (Shimmer)</h3>
          {renderInput('Shimmer', 'MDVP:Shimmer', 0, 0.1, 0.001)}
          {renderInput('Shimmer (dB)', 'MDVP:Shimmer(dB)', 0, 1.0, 0.01)}
          {renderInput('APQ3', 'Shimmer:APQ3', 0, 0.06, 0.001)}
          {renderInput('APQ5', 'Shimmer:APQ5', 0, 0.08, 0.001)}
          {renderInput('APQ', 'MDVP:APQ', 0, 0.15, 0.001)}
          {renderInput('DDA', 'Shimmer:DDA', 0, 0.18, 0.001)}
        </div>

        {/* Nonlinear / Noise Group */}
        <div className="space-y-4 bg-surface p-5 rounded-2xl border border-borderColor">
          <h3 className="text-sm font-semibold text-textPrimary mb-4">Tonal / Noise Ratios</h3>
          {renderInput('NHR', 'NHR', 0, 0.3, 0.001)}
          {renderInput('HNR', 'HNR', 8, 33, 0.1)}
          {renderInput('RPDE', 'RPDE', 0, 1, 0.01)}
          {renderInput('DFA', 'DFA', 0.5, 1, 0.01)}
          {renderInput('Spread1', 'spread1', -8, -2, 0.1)}
          {renderInput('Spread2', 'spread2', 0, 0.5, 0.01)}
          {renderInput('D2', 'D2', 1, 4, 0.01)}
          {renderInput('PPE', 'PPE', 0, 0.5, 0.01)}
        </div>

      </div>

      <div className="mt-10">
        <button 
          type="submit" 
          disabled={loading}
          className="w-full py-4 bg-warning hover:bg-warning/90 text-white rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg shadow-warning/20 group"
        >
          {loading ? 'Processing ML Pipeline...' : 'Generate Prediction'}
          {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
        </button>
      </div>
    </motion.form>
  );
}
