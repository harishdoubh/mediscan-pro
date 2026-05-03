import { Activity, Heart, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';

const diseases = [
  { id: 'diabetes', name: 'Diabetes', icon: Activity, accuracy: '75.9%', desc: 'Type 2 Diabetes onset prediction based on physiological metrics.' },
  { id: 'heart', name: 'Heart Disease', icon: Heart, accuracy: '88.5%', desc: 'Cardiovascular disease risk assessment using clinical parameters.' },
  { id: 'parkinsons', name: "Parkinson's", icon: BrainCircuit, accuracy: '96.7%', desc: 'Neurological evaluation using advanced voice frequency analysis.' }
];

export default function DiseaseSelector({ selected, onSelect }) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-textPrimary mb-4">Select Diagnostic Model</h2>
      <div className="flex flex-col gap-4">
        {diseases.map((d) => {
          const isSelected = selected === d.id;
          return (
            <motion.div
              key={d.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(d.id)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                isSelected 
                  ? 'bg-primary/10 border-primary shadow-[0_0_20px_rgba(59,130,246,0.15)]' 
                  : 'bg-surface border-borderColor hover:border-primary/50'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${isSelected ? 'bg-primary/20 text-primary' : 'bg-background text-textSecondary'}`}>
                  <d.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className={`font-semibold ${isSelected ? 'text-primary' : 'text-textPrimary'}`}>{d.name}</h3>
                    <span className="px-2 py-0.5 rounded text-xs font-medium bg-success/10 text-success border border-success/20">
                      {d.accuracy} Acc
                    </span>
                  </div>
                  <p className="text-sm text-textSecondary">{d.desc}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
