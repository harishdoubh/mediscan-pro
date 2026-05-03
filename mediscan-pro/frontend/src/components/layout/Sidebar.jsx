import { Link, useLocation } from 'react-router-dom';
import { Activity, Users, Settings, FileText, LayoutDashboard, UserCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Sidebar() {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user')) || { name: 'Dr. Jenkins', specialty: 'Cardiology', experience: 10 };
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Patients', path: '/patients', icon: Users },
    { name: 'Predictions', path: '/predictions', icon: Activity },
    { name: 'Reports', path: '/reports', icon: FileText },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const handleProfileClick = () => {
    toast(`Clinician Profile:\n${user.name}\n${user.specialty}\n${user.experience} Years Experience`, {
      icon: '👨‍⚕️',
      style: { borderRadius: '10px', background: '#1e293b', color: '#f1f5f9' },
    });
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col w-64 bg-surface border-r border-borderColor min-h-screen sticky top-0">
        <div className="p-6 flex items-center gap-3">
          <div className="p-2 bg-primary/20 text-primary rounded-xl">
            <Activity className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-textPrimary tracking-wide">MediScan Pro</h1>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map(item => (
            <Link key={item.name} to={item.path} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${location.pathname === item.path ? 'bg-primary/10 text-primary shadow-inner shadow-primary/5' : 'text-textSecondary hover:text-textPrimary hover:bg-card'}`}>
              <item.icon className="w-5 h-5" /> {item.name}
            </Link>
          ))}
        </nav>
        <div className="p-6 border-t border-borderColor">
          <button onClick={handleProfileClick} className="flex items-center gap-3 hover:bg-card w-full p-2 rounded-xl transition-colors text-left">
            <UserCircle className="w-10 h-10 text-textSecondary" />
            <div>
              <p className="text-sm font-semibold text-textPrimary">{user.name}</p>
              <p className="text-xs text-textSecondary">{user.specialty}</p>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-borderColor z-50">
        <nav className="flex justify-around items-center p-2">
          {navItems.slice(0,5).map(item => (
            <Link key={item.name} to={item.path} className={`flex flex-col items-center gap-1 p-2 rounded-lg ${location.pathname === item.path ? 'text-primary bg-primary/10' : 'text-textSecondary'}`}>
              <item.icon className="w-6 h-6" />
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
