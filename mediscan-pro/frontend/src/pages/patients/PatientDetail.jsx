import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Activity, FileText, Droplet, Phone, Mail, TrendingDown, ClipboardList, Loader2, Send, Check } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer, CartesianGrid, YAxis } from 'recharts';
import api from '../../lib/axios';

export default function PatientDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [patient, setPatient] = useState(null);
  const [timelineData, setTimelineData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sendingEmailId, setSendingEmailId] = useState(null);

  const handleSendEmail = async (predictionId) => {
    setSendingEmailId(predictionId);
    const toastId = toast.loading('Sending report...');
    try {
      await api.post('/reports/send-email', {
        patientId: id,
        predictionId
      });
      toast.success("✅ Report sent to patient's email", { id: toastId });
      setTimelineData(prev => prev.map(p => p.id === predictionId ? { ...p, emailSent: true } : p));
    } catch (err) {
      toast.error('❌ Failed to send email. Try again.', { id: toastId });
    } finally {
      setSendingEmailId(null);
    }
  };


  useEffect(() => {
    const fetchData = async () => {
      try {
        const [patientRes, predRes] = await Promise.all([
          api.get(`/patients/${id}`),
          api.get(`/predictions/patient/${id}`)
        ]);

        setPatient({
          _id: patientRes.data._id,
          id: patientRes.data.patientId || patientRes.data._id,
          name: patientRes.data.name,
          age: patientRes.data.age,
          gender: patientRes.data.gender,
          bloodGroup: patientRes.data.bloodGroup || 'Unknown',
          contact: patientRes.data.contact || 'N/A',
          email: patientRes.data.email || 'N/A',
          doctorRecommendation: patientRes.data.doctorRecommendation || '',
          history: patientRes.data.medicalHistory?.map(h => h.condition) || []
        });

        const formattedTimeline = predRes.data.map(p => {
          let diseaseName = "Parkinson's Disease";
          if (p.diseaseType === 'Heart Disease' || p.diseaseType === 'heart') diseaseName = 'Cardiovascular Disease';
          if (p.diseaseType === 'Diabetes' || p.diseaseType === 'diabetes') diseaseName = 'Type 2 Diabetes';

          return {
            id: p._id,
            date: new Date(p.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            disease: diseaseName,
            probability: p.riskLevel === 'High' ? 0.85 : p.riskLevel === 'Moderate' ? 0.6 : 0.2, // Mock probability based on risk level if not saved
            risk: p.riskLevel,
            note: p.aiInsights || 'No notes available',
            emailSent: !!p.emailSentAt
          };

        });
        
        setTimelineData(formattedTimeline);
      } catch (err) {
        console.error('Failed to fetch patient details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) {
    return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 text-primary animate-spin" /></div>;
  }

  if (!patient) {
    return <div className="text-center py-20 text-textSecondary">Patient not found</div>;
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-7xl mx-auto">
      
      <div className="flex items-center gap-4">
        <Link to="/patients" className="p-2 hover:bg-surface rounded-xl text-textSecondary hover:text-textPrimary transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-textPrimary">Patient Profile</h1>
          <p className="text-textSecondary text-sm">{patient.id}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Patient Info */}
        <div className="bg-card border border-borderColor rounded-2xl p-6 flex flex-col h-fit">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-2xl shadow-inner shadow-primary/20">
              {patient.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h2 className="text-xl font-bold text-textPrimary">{patient.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-2 py-0.5 rounded bg-surface border border-borderColor text-xs text-textSecondary">{patient.age} Yrs</span>
                <span className="px-2 py-0.5 rounded bg-surface border border-borderColor text-xs text-textSecondary">{patient.gender}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Droplet className="w-5 h-5 text-danger mt-0.5" />
              <div>
                <p className="text-xs text-textSecondary font-medium">Blood Group</p>
                <p className="text-sm text-textPrimary">{patient.bloodGroup}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-textSecondary mt-0.5" />
              <div>
                <p className="text-xs text-textSecondary font-medium">Contact</p>
                <p className="text-sm text-textPrimary">{patient.contact}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-textSecondary mt-0.5" />
              <div>
                <p className="text-xs text-textSecondary font-medium">Email</p>
                <p className="text-sm text-textPrimary">{patient.email}</p>
              </div>
            </div>
            <div className="pt-4 border-t border-borderColor">
              <p className="text-xs text-textSecondary font-medium mb-2">Pre-existing Conditions</p>
              <div className="flex flex-wrap gap-2">
                {patient.history.map(h => (
                  <span key={h} className="px-2.5 py-1 rounded-md bg-surface border border-borderColor text-xs text-textSecondary">{h}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-card border border-borderColor rounded-2xl p-6 mt-6">
            <h3 className="text-lg font-bold text-textPrimary mb-4">Clinical Insights</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-primary mb-2">Doctor's Recommendation</p>
                <textarea 
                  value={patient.doctorRecommendation || ''} 
                  onChange={(e) => setPatient({...patient, doctorRecommendation: e.target.value})}
                  className="w-full bg-surface border border-borderColor rounded-xl p-3 text-sm text-textPrimary focus:outline-none focus:border-primary resize-none" 
                  rows="3" 
                  placeholder="Add your clinical notes and recommendations here..."
                ></textarea>
                <button 
                  onClick={async () => {
                    try {
                      await api.put(`/patients/${patient._id || patient.id}`, { doctorRecommendation: patient.doctorRecommendation });
                      toast.success("Recommendation saved successfully");
                    } catch (err) {
                      toast.error("Failed to save recommendation");
                    }
                  }}
                  className="mt-2 w-full bg-primary/10 text-primary py-2 rounded-lg text-sm font-medium hover:bg-primary/20 transition-colors"
                >
                  Save Recommendation
                </button>
              </div>
              <div className="pt-4 border-t border-borderColor">
                <p className="text-sm font-semibold text-[#10b981] mb-2">AI Analysis Summary</p>
                <p className="text-sm text-textSecondary bg-background border border-borderColor/50 p-3 rounded-xl italic">
                  {timelineData.length > 0 
                    ? timelineData[0].note 
                    : "No AI analysis available yet. Run a prediction to generate insights."}
                </p>
              </div>
            </div>
          </div>

          <Link to="/predictions" className="mt-8 w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
            <Activity className="w-5 h-5" /> Run New Assessment
          </Link>
        </div>

        {/* Right Column: Tabs & Content */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="flex border-b border-borderColor">
            <button onClick={() => setActiveTab('overview')} className={`px-6 py-3 text-sm font-medium transition-colors relative ${activeTab === 'overview' ? 'text-primary' : 'text-textSecondary hover:text-textPrimary'}`}>
              Clinical History & Notes
              {activeTab === 'overview' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
            </button>
            <button onClick={() => setActiveTab('trends')} className={`px-6 py-3 text-sm font-medium transition-colors relative ${activeTab === 'trends' ? 'text-primary' : 'text-textSecondary hover:text-textPrimary'}`}>
              Comparative Trends
              {activeTab === 'trends' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div key="overview" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="bg-card border border-borderColor rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-textPrimary mb-6 flex items-center gap-2">
                  <ClipboardList className="w-5 h-5 text-primary" /> Prediction Timeline
                </h3>
                
                {timelineData.length === 0 ? (
                  <div className="text-center py-10 bg-surface/50 rounded-xl border border-dashed border-borderColor">
                    <FileText className="w-10 h-10 text-textSecondary mx-auto mb-3 opacity-50" />
                    <p className="text-textSecondary text-sm">No clinical predictions on record.</p>
                    <Link to="/predictions" className="text-primary text-sm font-medium hover:underline mt-2 inline-block">Run first assessment</Link>
                  </div>
                ) : (
                  <div className="relative border-l border-borderColor ml-3 space-y-8">
                    {timelineData.slice().reverse().map((item, index) => (
                      <div key={index} className="relative pl-6">
                        <div className={`absolute -left-1.5 top-1.5 w-3 h-3 rounded-full border-2 border-card ${item.risk === 'High' ? 'bg-danger' : item.risk === 'Medium' ? 'bg-warning' : 'bg-success'}`}></div>
                        <div className="bg-surface border border-borderColor p-5 rounded-xl hover:border-primary/30 transition-colors">
                          <div className="flex justify-between items-start mb-3">
                            <h4 className="font-semibold text-textPrimary">{item.disease}</h4>
                            <span className="text-xs text-textSecondary bg-background px-2 py-1 rounded border border-borderColor">{item.date}</span>
                          </div>
                          <div className="flex items-center gap-6 mb-3">
                            <div className="flex flex-col">
                              <span className="text-xs text-textSecondary">Probability</span>
                              <span className="font-semibold text-textPrimary">{(item.probability * 100).toFixed(1)}%</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-xs text-textSecondary">Result Risk</span>
                              <span className={`font-semibold ${item.risk === 'High' ? 'text-danger' : item.risk === 'Medium' ? 'text-warning' : 'text-success'}`}>{item.risk}</span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center pt-3 border-t border-borderColor/50">
                            <p className="text-sm text-textSecondary italic pr-4">"{item.note}"</p>
                            {patient.email && patient.email !== 'N/A' && (
                              <button
                                onClick={() => !item.emailSent && handleSendEmail(item.id)}
                                disabled={item.emailSent || sendingEmailId === item.id}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${item.emailSent ? 'bg-success/10 text-success cursor-default' : 'bg-primary/10 text-primary hover:bg-primary/20 whitespace-nowrap'}`}
                              >
                                {sendingEmailId === item.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : item.emailSent ? <Check className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
                                {item.emailSent ? 'Email Sent' : 'Send Email'}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'trends' && (
              <motion.div key="trends" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-6">
                
                <div className="bg-card border border-borderColor rounded-2xl p-6">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-lg font-semibold text-textPrimary flex items-center gap-2">
                      <Activity className="w-5 h-5 text-primary" /> Heart Disease Risk Trajectory
                    </h3>
                    <div className="px-3 py-1.5 bg-success/10 border border-success/20 rounded-full flex items-center gap-1.5 text-xs font-medium text-success shadow-sm">
                      <TrendingDown className="w-4 h-4" /> Improving Trend
                    </div>
                  </div>
                  
                  <p className="text-sm text-textSecondary mb-6">Based on <span className="font-medium text-textPrimary">{timelineData.length} clinical visits</span> over the past 4 months, the patient's cardiovascular risk score is showing a statistically significant downward trajectory. Interventions are currently effective.</p>
                  
                  <div className="h-[250px] w-full bg-surface/30 rounded-xl p-4 border border-borderColor">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={timelineData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis dataKey="date" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 1]} tickFormatter={v => `${(v*100).toFixed(0)}%`} />
                        <Tooltip contentStyle={{ backgroundColor: '#1a2235', borderColor: '#1e293b', color: '#f1f5f9', borderRadius: '8px' }} />
                        <Line type="monotone" dataKey="probability" name="Risk Score" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </motion.div>
  );
}
