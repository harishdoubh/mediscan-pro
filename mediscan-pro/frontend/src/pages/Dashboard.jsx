import { motion } from 'framer-motion';
import { Users, Activity, AlertCircle, Target, Plus, FileText, ArrowRight } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import { Link } from 'react-router-dom';

const stats = [
  { title: 'Total Patients', value: '1,248', icon: Users, color: 'text-primary', bg: 'bg-primary/10' },
  { title: 'Predictions Today', value: '24', icon: Activity, color: 'text-success', bg: 'bg-success/10' },
  { title: 'High Risk Cases', value: '12', icon: AlertCircle, color: 'text-danger', bg: 'bg-danger/10' },
  { title: 'Accuracy Score', value: '96.4%', icon: Target, color: 'text-warning', bg: 'bg-warning/10' }
];

const diseaseData = [
  { name: 'Diabetes', value: 45, color: '#3b82f6' },
  { name: 'Heart Disease', value: 30, color: '#ef4444' },
  { name: 'Parkinsons', value: 25, color: '#f59e0b' }
];

const weeklyData = [
  { name: 'Mon', predictions: 12 }, { name: 'Tue', predictions: 19 },
  { name: 'Wed', predictions: 15 }, { name: 'Thu', predictions: 22 },
  { name: 'Fri', predictions: 28 }, { name: 'Sat', predictions: 14 },
  { name: 'Sun', predictions: 8 }
];

const riskTrends = [
  { month: 'Jan', high: 4, medium: 12, low: 24 },
  { month: 'Feb', high: 6, medium: 15, low: 28 },
  { month: 'Mar', high: 5, medium: 14, low: 30 },
  { month: 'Apr', high: 8, medium: 18, low: 35 },
];

import { useState, useEffect } from 'react';
import api from '../lib/axios';

const formatTimeAgo = (dateString) => {
  const diff = Math.floor((new Date() - new Date(dateString)) / 60000); // minutes
  if (diff < 60) return `${diff} mins ago`;
  const hours = Math.floor(diff / 60);
  if (hours < 24) return `${hours} hours ago`;
  return `${Math.floor(hours / 24)} days ago`;
};

export default function Dashboard() {
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    const fetchPredictions = async () => {
      try {
        const { data } = await api.get('/predictions');
        const formatted = data.slice(0, 5).map(p => ({
          id: p._id,
          patient: p.patientId ? p.patientId.name : 'Unknown Patient',
          disease: p.diseaseType,
          risk: p.riskLevel,
          time: formatTimeAgo(p.createdAt),
          riskColor: p.riskLevel === 'High' ? 'bg-danger/10 text-danger border-danger/20' : p.riskLevel === 'Moderate' ? 'bg-warning/10 text-warning border-warning/20' : 'bg-success/10 text-success border-success/20'
        }));
        setRecentActivity(formatted);
      } catch (e) {
        console.error('Failed to fetch predictions', e);
      }
    };
    fetchPredictions();
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Header & Quick Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-textPrimary">Clinical Dashboard</h1>
          <p className="text-textSecondary text-sm">Overview of patient diagnostics and ML predictions.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/patients" className="bg-surface hover:bg-card border border-borderColor text-textPrimary px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Patient
          </Link>
          <Link to="/predictions" className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 shadow-lg shadow-primary/20">
            <Activity className="w-4 h-4" /> New Prediction
          </Link>
          <button className="bg-surface hover:bg-card border border-borderColor text-textPrimary px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2">
            <FileText className="w-4 h-4" /> Report
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div 
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card border border-borderColor p-6 rounded-2xl flex items-center gap-4 hover:border-primary/50 transition-colors"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg}`}>
              <stat.icon className={`w-7 h-7 ${stat.color}`} />
            </div>
            <div>
              <p className="text-textSecondary text-sm font-medium mb-1">{stat.title}</p>
              <h3 className="text-2xl font-bold text-textPrimary">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Donut Chart */}
        <div className="bg-card border border-borderColor p-6 rounded-2xl flex flex-col">
          <h3 className="text-lg font-semibold text-textPrimary mb-6">Disease Distribution</h3>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={diseaseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {diseaseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a2235', borderColor: '#1e293b', color: '#f1f5f9', borderRadius: '8px' }}
                  itemStyle={{ color: '#f1f5f9' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            {diseaseData.map(item => (
              <div key={item.name} className="flex items-center gap-2 text-xs text-textSecondary">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></span>
                {item.name}
              </div>
            ))}
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-card border border-borderColor p-6 rounded-2xl lg:col-span-2">
          <h3 className="text-lg font-semibold text-textPrimary mb-6">Predictions Last 7 Days</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#1e293b', opacity: 0.4 }}
                  contentStyle={{ backgroundColor: '#1a2235', borderColor: '#1e293b', color: '#f1f5f9', borderRadius: '8px' }}
                />
                <Bar dataKey="predictions" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Grid for Line Chart and Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart */}
        <div className="bg-card border border-borderColor p-6 rounded-2xl">
          <h3 className="text-lg font-semibold text-textPrimary mb-6">Risk Trends (2024)</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={riskTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a2235', borderColor: '#1e293b', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="high" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="medium" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            <div className="flex items-center gap-2 text-xs text-textSecondary">
              <span className="w-3 h-3 rounded-full bg-danger"></span> High Risk
            </div>
            <div className="flex items-center gap-2 text-xs text-textSecondary">
              <span className="w-3 h-3 rounded-full bg-warning"></span> Medium Risk
            </div>
          </div>
        </div>

        {/* Activity Table */}
        <div className="bg-card border border-borderColor rounded-2xl lg:col-span-2 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-borderColor flex justify-between items-center">
            <h3 className="text-lg font-semibold text-textPrimary">Recent Screenings</h3>
            <Link to="/reports" className="text-sm text-primary hover:text-primary/80 flex items-center gap-1 transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface/50 text-textSecondary text-xs uppercase tracking-wider">
                  <th className="p-4 font-medium">Patient</th>
                  <th className="p-4 font-medium">Screening Type</th>
                  <th className="p-4 font-medium">Risk Level</th>
                  <th className="p-4 font-medium text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderColor">
                {recentActivity.map((activity) => (
                  <tr key={activity.id} className="hover:bg-surface/50 transition-colors group">
                    <td className="p-4 font-medium text-textPrimary">{activity.patient}</td>
                    <td className="p-4 text-textSecondary">{activity.disease}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${activity.riskColor}`}>
                        {activity.risk}
                      </span>
                    </td>
                    <td className="p-4 text-textSecondary text-right text-sm">{activity.time}</td>
                  </tr>
                ))}
                {recentActivity.length === 0 && (
                  <tr><td colSpan="4" className="p-4 text-center text-textSecondary text-sm">No recent screenings.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
