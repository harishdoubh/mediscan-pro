import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Calendar, Activity, ChevronRight, Droplet, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import AddPatientModal from '../../components/patients/AddPatientModal';
import api from '../../lib/axios';

export default function PatientList() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  const [patients, setPatients] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPatients = async () => {
    try {
      setIsLoading(true);
      const { data } = await api.get('/patients');
      
      const formattedPatients = data.map(p => {
        const conditions = p.medicalHistory?.map(h => h.condition) || [];
        let risk = 'Low';
        if (conditions.length > 2 || p.age > 60) risk = 'High';
        else if (conditions.length > 0) risk = 'Medium';

        return {
          id: p.patientId || p._id,
          _id: p._id,
          name: p.name,
          age: p.age,
          gender: p.gender,
          bloodGroup: p.bloodGroup || 'Unknown',
          lastVisit: new Date(p.createdAt).toISOString().split('T')[0],
          risk,
          conditions: conditions.length > 0 ? conditions : ['None']
        };
      });
      setPatients(formattedPatients);
    } catch (error) {
      console.error('Failed to fetch patients', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const filteredPatients = patients.filter(p => {
    const safeName = p.name || '';
    const safeId = p.id || '';
    const matchesSearch = safeName.toLowerCase().includes(searchTerm.toLowerCase()) || safeId.toString().toLowerCase().includes(searchTerm.toLowerCase());
    if (filter === 'High Risk') return matchesSearch && p.risk === 'High';
    if (filter === 'Active') return matchesSearch && new Date(p.lastVisit) > new Date('2024-04-01');
    return matchesSearch;
  });

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-textPrimary">Patient Registry</h1>
          <p className="text-textSecondary text-sm">Manage and view clinical profiles</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 shadow-lg shadow-primary/20">
          <Plus className="w-4 h-4" /> Add Patient
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
          <input 
            type="text" 
            placeholder="Search by name or MDS ID..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-surface border border-borderColor rounded-xl py-2.5 pl-10 pr-4 text-textPrimary focus:outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="flex gap-2">
          {['All', 'Active', 'High Risk'].map(f => (
            <button 
              key={f} 
              onClick={() => setFilter(f)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors ${filter === f ? 'bg-primary/20 border-primary/50 text-primary' : 'bg-surface border-borderColor text-textSecondary hover:border-textSecondary'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-full py-12 flex justify-center">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        ) : filteredPatients.map((patient, i) => (
          <motion.div 
            key={patient.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="bg-card border border-borderColor rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-lg">
                  {patient.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-textPrimary">{patient.name}</h3>
                  <p className="text-xs text-textSecondary">{patient.id}</p>
                </div>
              </div>
              <div className="relative flex h-3 w-3">
                {patient.risk === 'High' && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75"></span>}
                <span className={`relative inline-flex rounded-full h-3 w-3 ${patient.risk === 'High' ? 'bg-danger' : patient.risk === 'Medium' ? 'bg-warning' : 'bg-success'}`}></span>
              </div>
            </div>

            <div className="flex gap-2 mb-4">
              <span className="px-2.5 py-1 rounded-md bg-surface border border-borderColor text-xs text-textSecondary">{patient.age} Yrs</span>
              <span className="px-2.5 py-1 rounded-md bg-surface border border-borderColor text-xs text-textSecondary">{patient.gender}</span>
              <span className="px-2.5 py-1 rounded-md bg-surface border border-borderColor text-xs text-textSecondary flex items-center gap-1"><Droplet className="w-3 h-3 text-danger" /> {patient.bloodGroup}</span>
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-sm text-textSecondary">
                <Calendar className="w-4 h-4" />
                <span>Last Visit: {patient.lastVisit}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-textSecondary">
                <Activity className="w-4 h-4" />
                <span className="truncate">Conditions: {patient.conditions.join(', ')}</span>
              </div>
            </div>

            <Link to={`/patients/${patient._id}`} className="w-full py-2.5 rounded-xl border border-borderColor text-textPrimary hover:bg-primary hover:border-primary hover:text-white transition-colors flex items-center justify-center gap-2 text-sm font-medium">
              View Profile <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ))}
      </div>
      
      {!isLoading && filteredPatients.length === 0 && (
        <div className="text-center py-12">
          <p className="text-textSecondary">No patients found matching your criteria.</p>
        </div>
      )}

      <AddPatientModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSuccess={fetchPatients} />
    </motion.div>
  );
}
