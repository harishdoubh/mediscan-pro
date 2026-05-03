import { motion } from 'framer-motion';
import { FileQuestion, Home, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md"
      >
        <div className="relative w-32 h-32 mx-auto mb-8">
          <div className="absolute inset-0 bg-danger/10 rounded-full animate-ping"></div>
          <div className="relative bg-surface border-4 border-danger/20 w-full h-full rounded-full flex items-center justify-center shadow-2xl">
            <FileQuestion className="w-16 h-16 text-danger" />
          </div>
        </div>
        
        <h1 className="text-4xl font-bold text-textPrimary mb-4">404 - Record Not Found</h1>
        <p className="text-textSecondary mb-8">
          We searched through all the filing cabinets, but it seems this patient record or clinical endpoint doesn't exist. It might have been discharged or transferred.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto bg-surface border border-borderColor hover:bg-card text-textPrimary px-6 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" /> Go Back
          </button>
          <Link 
            to="/"
            className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
          >
            <Home className="w-5 h-5" /> Return to Dashboard
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
