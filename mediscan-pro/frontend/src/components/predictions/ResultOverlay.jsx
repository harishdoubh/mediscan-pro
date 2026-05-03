import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Activity, FileText, UserPlus, Loader2, Brain, Heart, Droplet, ChevronDown, AlignLeft, Mail, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../lib/axios';

const BodyHeatmap = ({ diseaseId, riskLevel }) => {
  const color = riskLevel === 'High' ? '#ef4444' : riskLevel === 'Medium' ? '#f59e0b' : '#10b981';
  const glowClass = `drop-shadow-[0_0_15px_${color}]`;

  return (
    <div className="relative w-32 h-64 flex items-center justify-center">
      <svg viewBox="0 0 100 200" className="w-full h-full opacity-30 stroke-textSecondary fill-none stroke-2">
        <circle cx="50" cy="20" r="15" />
        <path d="M 35 45 L 65 45 L 75 110 L 25 110 Z" />
        <path d="M 35 45 L 15 100 M 65 45 L 85 100" />
        <path d="M 35 110 L 35 180 M 65 110 L 65 180" />
      </svg>
      {diseaseId === 'parkinsons' && (
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }} className={`absolute top-[8%] left-[38%] text-[${color}] ${glowClass}`}>
          <Brain className="w-8 h-8" stroke={color} />
        </motion.div>
      )}
      {diseaseId === 'heart' && (
        <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 1 }} className={`absolute top-[28%] left-[48%] -translate-x-1/2 text-[${color}] ${glowClass}`}>
          <Heart className="w-8 h-8" fill={color} stroke={color} />
        </motion.div>
      )}
      {diseaseId === 'diabetes' && (
        <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 2 }} className={`absolute top-[35%] left-[50%] -translate-x-1/2 text-[${color}] ${glowClass}`}>
          <Droplet className="w-6 h-6" fill={color} stroke={color} />
        </motion.div>
      )}
    </div>
  );
};

export default function ResultOverlay({ result, inputData, diseaseId, diseaseName, patientId, onClose }) {
  const [insights, setInsights] = useState('');
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [generatingPDF, setGeneratingPDF] = useState(false);
  const [showXAI, setShowXAI] = useState(false);
  const [doctorNotes, setDoctorNotes] = useState('');
  const [typedInsight, setTypedInsight] = useState('');

  const [patientInfo, setPatientInfo] = useState(null);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    if (patientId) {
      api.get(`/patients/${patientId}`)
        .then(res => setPatientInfo(res.data))
        .catch(err => console.error("Error fetching patient", err));
    }
  }, [patientId]);

  const maskEmail = (email) => {
    if (!email) return '';
    const [name, domain] = email.split('@');
    return `${name.substring(0, 3)}***@${domain}`;
  };

  const handleSendEmail = async () => {
    setSendingEmail(true);
    const toastId = toast.loading('Sending report...');
    try {
      await api.post('/reports/send-email', {
        patientId,
        prediction: {
          diseaseType: diseaseName,
          inputData,
          riskLevel: result.risk_level,
          confidence: result.confidence_score
        },
        insights
      });
      toast.success("✅ Report sent to patient's email", { id: toastId });
      setEmailSent(true);
      setShowEmailModal(false);
    } catch (err) {
      toast.error('❌ Failed to send email. Try again.', { id: toastId });
    } finally {
      setSendingEmail(false);
    }
  };


  // Typewriter effect logic
  useEffect(() => {
    if (insights) {
      let i = 0;
      setTypedInsight('');
      const intervalId = setInterval(() => {
        setTypedInsight(insights.slice(0, i));
        i++;
        if (i > insights.length) clearInterval(intervalId);
      }, 15);
      return () => clearInterval(intervalId);
    }
  }, [insights]);

  useEffect(() => {
    if (result && inputData) {
      fetchInsights();
      
      const contextData = {
        diseaseType: diseaseName,
        age: patientInfo?.age || inputData.age || 'N/A',
        riskLevel: result.risk_level,
        confidence: Math.round(result.confidence_score * 100),
        keyMetrics: JSON.stringify(inputData).replace(/[{""}]/g, '').replace(/:/g, ': ')
      };
      window.dispatchEvent(new CustomEvent('chatbot-context', { detail: contextData }));
    }
  }, [result, inputData, diseaseName, patientInfo]);

  const fetchInsights = async () => {
    setLoadingInsights(true);
    setTypedInsight('');
    try {
      const res = await api.post('/predictions/insights', {
        diseaseType: diseaseId,
        inputData,
        result: result.prediction,
        probability: Math.round(result.probability * 100)
      });
      setInsights(res.data.insights);

    } catch (error) {
      setInsights("AI Insights are currently unavailable. Please review the confidence scores directly.");
    } finally {
      setLoadingInsights(false);
    }
  };

  const handleSaveRecord = async () => {
    if (!patientId) {
      toast.error('Please select a patient before saving the record.');
      return;
    }
    const toastId = toast.loading('Saving Record...');
    try {
      const dbDiseaseType = diseaseId === 'diabetes' ? 'Diabetes' : diseaseId === 'heart' ? 'Heart Disease' : 'Parkinsons';
      const dbRiskLevel = result.risk_level === 'Medium' ? 'Moderate' : result.risk_level;

      await api.post('/predictions', {
          patientId,
          diseaseType: dbDiseaseType,
          inputData,
          result: result.prediction,
          riskLevel: dbRiskLevel,
          aiInsights: insights
      });
      toast.success('Record Saved Successfully', { id: toastId });
      onClose();
    } catch (e) {
      toast.error('Failed to save record', { id: toastId });
      console.warn(e);
    }
  };

  const handleGeneratePDF = async () => {
    setGeneratingPDF(true);
    const toastId = toast.loading('Generating Clinical Report...');
    try {
      const response = await api.post('/reports/generate', {
        patient: { name: 'Sarah Jenkins', age: 45, gender: 'Female', bloodGroup: 'A+', doctorName: 'Dr. Jenkins' },
        prediction: { diseaseType: diseaseName, inputData, riskLevel: result.risk_level, confidence: Math.round(result.confidence_score * 100) },
        insights
      }, { responseType: 'blob' });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `MediScan_${diseaseId}_Report.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('Report Downloaded Successfully', { id: toastId });
    } catch (error) {
      toast.error('Failed to generate PDF report', { id: toastId });
    } finally {
      setGeneratingPDF(false);
    }
  };

  if (!result) return null;

  const isHigh = result.risk_level === 'High';
  const isMedium = result.risk_level === 'Medium';
  
  const riskColor = isHigh ? 'text-danger' : isMedium ? 'text-warning' : 'text-success';
  const riskBg = isHigh ? 'bg-danger' : isMedium ? 'bg-warning' : 'bg-success';
  const riskBorder = isHigh ? 'border-danger' : isMedium ? 'border-warning' : 'border-success';

  const xaiFeatures = diseaseId === 'heart' 
    ? [{f: 'Chest Pain Type', w: 35}, {f: 'Max Heart Rate', w: 25}, {f: 'Cholesterol', w: 20}, {f: 'Age', w: 20}]
    : diseaseId === 'diabetes' 
    ? [{f: 'Glucose Level', w: 40}, {f: 'BMI', w: 30}, {f: 'Age', w: 20}, {f: 'Pregnancies', w: 10}]
    : [{f: 'MDVP:Fo(Hz)', w: 35}, {f: 'MDVP:Fhi(Hz)', w: 30}, {f: 'MDVP:Jitter(%)', w: 20}, {f: 'Shimmer', w: 15}];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-background/90 backdrop-blur-md z-50 flex justify-center items-center p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-surface border border-borderColor rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl relative my-8"
        >
          <button onClick={onClose} className="absolute top-6 right-6 text-textSecondary hover:text-textPrimary transition-colors z-20">
            <X className="w-6 h-6" />
          </button>

          <div className="flex flex-col md:flex-row">
            {/* Left Col: Graphics & Body Heatmap */}
            <div className="p-10 flex-1 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-borderColor relative overflow-hidden bg-background">
              <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full ${riskBg} opacity-5 blur-[100px] pointer-events-none`}></div>
              <h2 className="text-xl font-medium text-textSecondary mb-8 uppercase tracking-widest text-center">{diseaseName} Analysis</h2>
              
              <div className="flex flex-col sm:flex-row items-center gap-8 mb-8">
                <BodyHeatmap diseaseId={diseaseId} riskLevel={result.risk_level} />
                
                <div className={`relative w-40 h-40 rounded-full border-[6px] ${riskBorder} flex flex-col items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.2)]`}>
                  <span className={`text-4xl font-bold ${riskColor}`}>{result.risk_level}</span>
                  <span className="text-textSecondary text-xs uppercase tracking-wider mt-1">Risk Level</span>
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className={`absolute -inset-3 border-2 border-dashed ${riskBorder} rounded-full opacity-20`}></motion.div>
                </div>
              </div>

              <div className="w-full max-w-xs bg-surface rounded-full h-3 border border-borderColor overflow-hidden relative mb-2">
                <motion.div initial={{ width: 0 }} animate={{ width: `${result.probability * 100}%` }} transition={{ duration: 1.5, ease: "easeOut" }} className={`h-full ${riskBg}`}></motion.div>
              </div>
              <div className="flex justify-between w-full max-w-xs text-xs">
                <span className="text-textSecondary">Probability: {(result.probability * 100).toFixed(1)}%</span>
                <span className="text-textSecondary">Confidence: {(result.confidence_score * 100).toFixed(1)}%</span>
              </div>
            </div>

            {/* Right Col: AI Insights, XAI, Notes & Actions */}
            <div className="p-8 flex-1 bg-card flex flex-col">
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-textPrimary mb-3 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" /> AI Clinical Synthesis
                </h3>
                <div className={`p-4 rounded-xl border bg-surface/50 ${riskBorder}/30 min-h-[100px]`}>
                  {loadingInsights ? (
                    <div className="flex items-center gap-3 text-textSecondary h-full">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span className="animate-pulse">Analyzing clinical metrics...</span>
                    </div>
                  ) : (
                    <p className="text-textPrimary leading-relaxed text-sm min-h-[80px]">
                      {typedInsight}
                      <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-1.5 h-4 bg-primary ml-1 align-middle"></motion.span>
                    </p>
                  )}
                </div>
              </div>

              {/* Explainable AI Toggle */}
              <div className="mb-6">
                <button onClick={() => setShowXAI(!showXAI)} className="flex items-center justify-between w-full p-3 rounded-xl bg-surface border border-borderColor hover:border-primary/50 transition-colors">
                  <span className="text-sm font-medium text-textPrimary flex items-center gap-2"><Brain className="w-4 h-4 text-warning" /> Risk Score Formula (XAI)</span>
                  <ChevronDown className={`w-4 h-4 text-textSecondary transition-transform ${showXAI ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {showXAI && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="p-4 mt-2 border border-borderColor border-t-0 rounded-b-xl space-y-3">
                        {xaiFeatures.map((f, i) => (
                          <div key={i}>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-textSecondary">{f.f}</span>
                              <span className="text-textPrimary font-medium">{f.w}% impact</span>
                            </div>
                            <div className="w-full bg-surface rounded-full h-1.5">
                              <div className="bg-warning h-1.5 rounded-full" style={{ width: `${f.w}%` }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Doctor Notes */}
              <div className="mb-8 flex-1">
                <h3 className="text-sm font-medium text-textPrimary mb-2 flex items-center gap-2">
                  <AlignLeft className="w-4 h-4 text-textSecondary" /> Clinical Notes
                </h3>
                <textarea 
                  value={doctorNotes}
                  onChange={(e) => setDoctorNotes(e.target.value)}
                  placeholder="Add physician observations here..."
                  className="w-full bg-surface border border-borderColor rounded-xl p-3 text-sm text-textPrimary focus:border-primary focus:outline-none resize-none h-24"
                />
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 mt-auto">
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={handleGeneratePDF}
                    disabled={generatingPDF || loadingInsights}
                    className="flex justify-center items-center gap-2 p-3 bg-surface hover:bg-surface/80 border border-borderColor rounded-xl transition-colors disabled:opacity-50"
                  >
                    {generatingPDF ? <Loader2 className="w-5 h-5 text-success animate-spin" /> : <FileText className="w-5 h-5 text-success" />}
                    <span className="text-sm font-medium text-textPrimary">Export PDF</span>
                  </button>
                  <button onClick={handleSaveRecord} className="flex justify-center items-center gap-2 p-3 bg-primary hover:bg-primary/90 rounded-xl transition-colors shadow-lg shadow-primary/20">
                    <UserPlus className="w-5 h-5 text-white" />
                    <span className="text-sm font-medium text-white">Save Record</span>
                  </button>
                </div>
                {patientInfo?.email && (
                  <button
                    onClick={() => !emailSent && setShowEmailModal(true)}
                    disabled={emailSent || loadingInsights}
                    className={`flex flex-col justify-center items-center py-2 px-4 rounded-xl border transition-colors disabled:opacity-100 ${emailSent ? 'bg-success/10 border-success/30 text-success cursor-not-allowed' : 'bg-transparent border-primary text-primary hover:bg-primary/10'}`}
                  >
                    <div className="flex items-center gap-2">
                      {emailSent ? <Check className="w-5 h-5" /> : <Mail className="w-5 h-5" />}
                      <span className="font-medium">{emailSent ? '✅ Report Sent' : '📧 Send Report to Patient'}</span>
                    </div>
                    {!emailSent && <span className="text-xs opacity-70 mt-0.5">Will be sent to: {maskEmail(patientInfo.email)}</span>}
                  </button>
                )}
              </div>

            </div>
          </div>

          {showEmailModal && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm rounded-3xl">
              <div className="bg-surface border border-borderColor rounded-2xl p-6 w-full max-w-sm shadow-2xl">
                <h3 className="text-lg font-bold text-textPrimary mb-2">Send Report to {patientInfo?.name}?</h3>
                <p className="text-sm text-textSecondary mb-6">The diagnostic report will be emailed to <strong>{maskEmail(patientInfo?.email)}</strong>.</p>
                <div className="flex gap-3">
                  <button onClick={() => setShowEmailModal(false)} disabled={sendingEmail} className="flex-1 p-2.5 rounded-xl border border-borderColor text-textPrimary hover:bg-card transition-colors disabled:opacity-50">Cancel</button>
                  <button onClick={handleSendEmail} disabled={sendingEmail} className="flex-1 p-2.5 rounded-xl bg-primary text-white hover:bg-primary/90 transition-colors flex justify-center items-center disabled:opacity-50">
                    {sendingEmail ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send Now'}
                  </button>
                </div>
              </div>
            </div>
          )}

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
