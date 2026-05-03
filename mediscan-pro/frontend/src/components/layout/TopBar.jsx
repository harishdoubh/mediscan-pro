import { Bell, Search, ChevronDown, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function TopBar() {
  const user = JSON.parse(localStorage.getItem('user')) || { name: 'Dr. John Doe' };
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchTerm.trim()) {
      // Just navigate to patients for now, user can use the local search there.
      // In a real app we'd pass the query param
      navigate('/patients');
      toast('Use the patient registry search bar for advanced filtering', { icon: '🔍' });
    }
  };

  return (
    <header className="h-20 bg-background border-b border-borderColor flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-semibold text-textPrimary">Overview</h2>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
          <input 
            type="text" 
            placeholder="Search patients... (Press Enter)" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleSearch}
            className="bg-surface border border-borderColor rounded-full py-2 pl-10 pr-4 text-sm text-textPrimary focus:outline-none focus:border-primary w-64 transition-all"
          />
        </div>

        <button onClick={() => toast('No new clinical notifications')} className="relative p-2 text-textSecondary hover:text-textPrimary transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-danger rounded-full border-2 border-background"></span>
        </button>

        <div className="relative">
          <div 
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-3 cursor-pointer hover:bg-surface p-2 rounded-xl transition-colors"
          >
            <div className="w-9 h-9 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm">
              {user.name.charAt(0)}
            </div>
            <ChevronDown className="w-4 h-4 text-textSecondary" />
          </div>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-surface border border-borderColor rounded-xl shadow-xl py-2 z-50">
              <div className="px-4 py-2 border-b border-borderColor mb-2">
                <p className="text-sm font-semibold text-textPrimary">{user.name}</p>
                <p className="text-xs text-textSecondary">{user.role || 'Clinician'}</p>
              </div>
              <button 
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm text-danger hover:bg-danger/10 flex items-center gap-2 transition-colors"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
