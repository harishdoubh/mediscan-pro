import { motion } from 'framer-motion';
import { User, Bell, Lock, Info, Save, ShieldCheck } from 'lucide-react';

export default function Settings() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-textPrimary">Platform Settings</h1>
        <p className="text-textSecondary text-sm">Manage your account, preferences, and view platform details.</p>
      </div>

      <div className="bg-card border border-borderColor rounded-2xl overflow-hidden">
        
        {/* Profile Settings */}
        <div className="p-8 border-b border-borderColor">
          <h2 className="text-lg font-semibold text-textPrimary flex items-center gap-2 mb-6">
            <User className="w-5 h-5 text-primary" /> Professional Profile
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-textPrimary">Full Name</label>
              <input type="text" defaultValue="Dr. Sarah Jenkins" className="w-full bg-surface border border-borderColor rounded-xl px-4 py-2.5 text-textPrimary focus:border-primary focus:outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-textPrimary">Primary Specialty</label>
              <select className="w-full bg-surface border border-borderColor rounded-xl px-4 py-2.5 text-textPrimary focus:border-primary focus:outline-none appearance-none">
                <option>Cardiology</option>
                <option>Neurology</option>
                <option>Endocrinology</option>
                <option>Internal Medicine</option>
              </select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-textPrimary">Hospital / Clinic Affiliation</label>
              <input type="text" defaultValue="Metropolitan General Hospital" className="w-full bg-surface border border-borderColor rounded-xl px-4 py-2.5 text-textPrimary focus:border-primary focus:outline-none" />
            </div>
          </div>
          <button className="mt-6 bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl font-medium transition-colors flex items-center gap-2 text-sm shadow-lg shadow-primary/20">
            <Save className="w-4 h-4" /> Save Profile
          </button>
        </div>

        {/* Preferences */}
        <div className="p-8 border-b border-borderColor">
          <h2 className="text-lg font-semibold text-textPrimary flex items-center gap-2 mb-6">
            <Bell className="w-5 h-5 text-warning" /> Notification Preferences
          </h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer group">
              <div>
                <p className="text-textPrimary font-medium text-sm group-hover:text-primary transition-colors">High Risk Alerts</p>
                <p className="text-textSecondary text-xs">Receive immediate email alerts for High Risk ML predictions.</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-primary cursor-pointer" />
            </label>
            <label className="flex items-center justify-between cursor-pointer group">
              <div>
                <p className="text-textPrimary font-medium text-sm group-hover:text-primary transition-colors">Patient Digest</p>
                <p className="text-textSecondary text-xs">Weekly summary of clinical assessments and updates.</p>
              </div>
              <input type="checkbox" className="w-5 h-5 accent-primary cursor-pointer" />
            </label>
          </div>
        </div>

        {/* Security */}
        <div className="p-8 border-b border-borderColor">
          <h2 className="text-lg font-semibold text-textPrimary flex items-center gap-2 mb-6">
            <Lock className="w-5 h-5 text-danger" /> Security Settings
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-textPrimary">Current Password</label>
              <input type="password" placeholder="••••••••" className="w-full bg-surface border border-borderColor rounded-xl px-4 py-2.5 text-textPrimary focus:border-primary focus:outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-textPrimary">New Password</label>
              <input type="password" placeholder="••••••••" className="w-full bg-surface border border-borderColor rounded-xl px-4 py-2.5 text-textPrimary focus:border-primary focus:outline-none" />
            </div>
          </div>
          <button className="bg-surface border border-borderColor hover:border-danger text-textPrimary hover:text-danger px-6 py-2.5 rounded-xl font-medium transition-colors text-sm">
            Update Password
          </button>
        </div>

        {/* About / Tech Stack */}
        <div className="p-8 bg-surface/50">
          <h2 className="text-lg font-semibold text-textPrimary flex items-center gap-2 mb-6">
            <Info className="w-5 h-5 text-success" /> About MediScan Pro
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-background border border-borderColor p-4 rounded-xl text-center">
              <p className="text-xs text-textSecondary mb-1">Version</p>
              <p className="font-bold text-textPrimary">v2.4.0</p>
            </div>
            <div className="bg-background border border-borderColor p-4 rounded-xl text-center">
              <p className="text-xs text-textSecondary mb-1">API Status</p>
              <p className="font-bold text-success flex items-center justify-center gap-1"><ShieldCheck className="w-4 h-4"/> Online</p>
            </div>
            <div className="bg-background border border-borderColor p-4 rounded-xl text-center">
              <p className="text-xs text-textSecondary mb-1">ML Backend</p>
              <p className="font-bold text-textPrimary">FastAPI 0.110.0</p>
            </div>
            <div className="bg-background border border-borderColor p-4 rounded-xl text-center">
              <p className="text-xs text-textSecondary mb-1">React Env</p>
              <p className="font-bold text-textPrimary">Vite + SWC</p>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
