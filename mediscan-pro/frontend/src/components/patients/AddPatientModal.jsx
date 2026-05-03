import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Phone, Mail } from 'lucide-react';
import { useState } from 'react';

export default function AddPatientModal({ isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    name: '', age: '', gender: 'Male', bloodGroup: '', contact: '', email: '', medicalHistory: []
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const historyOptions = ['Hypertension', 'Obesity', 'Family History', 'Smoking', 'Alcoholism', 'Diabetes Type 1', 'Heart Condition'];

  const toggleHistory = (option) => {
    setFormData(prev => ({
      ...prev,
      medicalHistory: prev.medicalHistory.includes(option)
        ? prev.medicalHistory.filter(h => h !== option)
        : [...prev.medicalHistory, option]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const { default: api } = await import('../../lib/axios');
      
      const payload = {
        ...formData,
        patientId: `MDS-${Math.floor(Math.random() * 90000) + 10000}`,
        age: parseInt(formData.age),
        medicalHistory: formData.medicalHistory.map(condition => ({ condition }))
      };

      await api.post('/patients', payload);
      
      setFormData({ name: '', age: '', gender: 'Male', bloodGroup: '', contact: '', email: '', medicalHistory: [] });
      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      console.error('Error adding patient:', err);
      setError(err.response?.data?.message || 'Failed to add patient');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-surface border-l border-borderColor z-50 shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-borderColor flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-textPrimary">New Patient Registry</h2>
                <p className="text-sm text-textSecondary">Enter patient demographic details</p>
              </div>
              <button onClick={onClose} className="p-2 text-textSecondary hover:text-textPrimary hover:bg-card rounded-xl transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {error && <div className="mb-4 p-3 bg-danger/10 text-danger rounded-xl text-sm">{error}</div>}
              <form id="add-patient-form" onSubmit={handleSubmit} className="space-y-6">
                
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-textPrimary">Full Legal Name</label>
                  <div className="relative">
                    <User className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
                    <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required className="w-full bg-background border border-borderColor rounded-xl py-2.5 pl-10 pr-4 text-textPrimary focus:outline-none focus:border-primary transition-colors" placeholder="John Doe" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-textPrimary">Age</label>
                    <input type="number" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} required className="w-full bg-background border border-borderColor rounded-xl py-2.5 px-4 text-textPrimary focus:outline-none focus:border-primary transition-colors" placeholder="45" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-textPrimary">Blood Group</label>
                    <div className="relative">
                      <select value={formData.bloodGroup} onChange={e => setFormData({...formData, bloodGroup: e.target.value})} required className="w-full bg-background border border-borderColor rounded-xl py-2.5 px-4 text-textPrimary focus:outline-none focus:border-primary transition-colors appearance-none">
                        <option value="" disabled>Select Type</option>
                        <option value="A+">A+</option><option value="A-">A-</option>
                        <option value="B+">B+</option><option value="B-">B-</option>
                        <option value="O+">O+</option><option value="O-">O-</option>
                        <option value="AB+">AB+</option><option value="AB-">AB-</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-textPrimary">Biological Gender</label>
                  <div className="flex gap-4">
                    {['Male', 'Female', 'Other'].map(gender => (
                      <label key={gender} className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="gender" value={gender} checked={formData.gender === gender} onChange={e => setFormData({...formData, gender: e.target.value})} className="accent-primary w-4 h-4" />
                        <span className="text-sm text-textPrimary">{gender}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-textPrimary">Contact Number</label>
                  <div className="relative">
                    <Phone className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
                    <input type="tel" value={formData.contact} onChange={e => setFormData({...formData, contact: e.target.value})} required className="w-full bg-background border border-borderColor rounded-xl py-2.5 pl-10 pr-4 text-textPrimary focus:outline-none focus:border-primary transition-colors" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-textPrimary">Email Address</label>
                  <div className="relative">
                    <Mail className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
                    <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required className="w-full bg-background border border-borderColor rounded-xl py-2.5 pl-10 pr-4 text-textPrimary focus:outline-none focus:border-primary transition-colors" placeholder="patient@example.com" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-textPrimary">Pre-existing Conditions / Medical History</label>
                  <div className="flex flex-wrap gap-2">
                    {historyOptions.map(option => (
                      <button 
                        type="button" 
                        key={option} 
                        onClick={() => toggleHistory(option)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${formData.medicalHistory.includes(option) ? 'bg-primary/20 border-primary/50 text-primary' : 'bg-background border-borderColor text-textSecondary hover:border-textSecondary'}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

              </form>
            </div>

            <div className="p-6 border-t border-borderColor bg-surface">
              <button disabled={isLoading} type="submit" form="add-patient-form" className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-3 font-medium transition-colors shadow-lg shadow-primary/20 disabled:opacity-50">
                {isLoading ? 'Saving...' : 'Save Patient Profile'}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
