import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Loader2, Activity, Calendar, User } from 'lucide-react';
import api from '../../lib/axios';
import { Link } from 'react-router-dom';

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const { data } = await api.get('/predictions');
        setReports(data);
      } catch (err) {
        console.error('Failed to fetch reports', err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  const getDiseaseName = (type) => {
    if (type === 'heart') return 'Cardiovascular Disease';
    if (type === 'diabetes') return 'Type 2 Diabetes';
    if (type === 'parkinsons') return "Parkinson's Disease";
    return type;
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-textPrimary">Clinical Reports</h1>
        <p className="text-textSecondary text-sm">Review past diagnostic assessments and AI insights.</p>
      </div>

      <div className="bg-card border border-borderColor rounded-2xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-borderColor">
          <h2 className="text-lg font-semibold text-textPrimary flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" /> Generated Reports
          </h2>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        ) : reports.length === 0 ? (
          <div className="text-center py-20">
            <FileText className="w-12 h-12 text-textSecondary mx-auto mb-4 opacity-50" />
            <p className="text-textSecondary">No reports generated yet.</p>
            <Link to="/predictions" className="text-primary text-sm font-medium hover:underline mt-2 inline-block">
              Run an assessment to generate a report
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface border-b border-borderColor">
                  <th className="p-4 text-xs font-semibold text-textSecondary uppercase tracking-wider">Date</th>
                  <th className="p-4 text-xs font-semibold text-textSecondary uppercase tracking-wider">Patient</th>
                  <th className="p-4 text-xs font-semibold text-textSecondary uppercase tracking-wider">Diagnosis</th>
                  <th className="p-4 text-xs font-semibold text-textSecondary uppercase tracking-wider">Risk Level</th>
                  <th className="p-4 text-xs font-semibold text-textSecondary uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderColor">
                {reports.map((report) => (
                  <tr key={report._id} className="hover:bg-surface/50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm text-textPrimary">
                        <Calendar className="w-4 h-4 text-textSecondary" />
                        {new Date(report.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm text-textPrimary">
                        <User className="w-4 h-4 text-textSecondary" />
                        {report.patientId?.name || 'Unknown Patient'}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm text-textPrimary">
                        <Activity className="w-4 h-4 text-primary" />
                        {getDiseaseName(report.diseaseType)}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded text-xs font-medium border ${
                        report.riskLevel === 'High' ? 'bg-danger/10 border-danger/20 text-danger' : 
                        report.riskLevel === 'Medium' ? 'bg-warning/10 border-warning/20 text-warning' : 
                        'bg-success/10 border-success/20 text-success'
                      }`}>
                        {report.riskLevel}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <Link to={`/patients/${report.patientId?._id || report.patientId}`} className="text-primary text-sm font-medium hover:underline">
                        View Profile
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
}
