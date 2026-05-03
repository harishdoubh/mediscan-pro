import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import api from '../../lib/axios';

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters")
});

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/login', data);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));
      toast.success('Authentication successful');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel - Visual/Brand */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-surface border-r border-borderColor flex-col justify-between p-12">
        <div className="relative z-10 flex items-center gap-3">
          <Activity className="w-10 h-10 text-primary" />
          <h1 className="text-2xl font-bold text-textPrimary tracking-wide">MediScan Pro</h1>
        </div>

        <div className="relative z-10 max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold text-textPrimary mb-6 leading-tight">
              Precision Diagnostics, <br />
              <span className="text-primary">Powered by Intelligence.</span>
            </h2>
            <p className="text-textSecondary text-lg leading-relaxed">
              Leverage state-of-the-art machine learning models to predict and analyze
              critical chronic diseases with unprecedented accuracy.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-12 flex gap-6"
          >
            <div className="bg-card border border-borderColor p-4 rounded-2xl flex-1">
              <ShieldCheck className="w-8 h-8 text-success mb-3" />
              <h3 className="text-textPrimary font-semibold mb-1">HIPAA Compliant</h3>
              <p className="text-textSecondary text-sm">Enterprise-grade security</p>
            </div>
            <div className="bg-card border border-borderColor p-4 rounded-2xl flex-1">
              <Activity className="w-8 h-8 text-primary mb-3" />
              <h3 className="text-textPrimary font-semibold mb-1">96%+ Accuracy</h3>
              <p className="text-textSecondary text-sm">On specialized models</p>
            </div>
          </motion.div>
        </div>

        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-success/5 blur-[100px]" />
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 relative">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md mx-auto"
        >
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-3xl font-bold text-textPrimary mb-2">Welcome Back</h2>
            <p className="text-textSecondary">Please enter your credentials to access the portal.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-textPrimary">Email Address</label>
              <div className="relative">
                <Mail className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
                <input
                  type="email"
                  {...register('email')}
                  className={`w-full bg-surface border ${errors.email ? 'border-danger focus:border-danger focus:ring-danger' : 'border-borderColor focus:border-primary focus:ring-primary'} rounded-xl py-3 pl-10 pr-4 text-textPrimary focus:outline-none focus:ring-1 transition-all`}
                  placeholder="doctor@hospital.com"
                />
              </div>
              {errors.email && <p className="text-danger text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-textPrimary">Password</label>
                <a href="#" className="text-sm text-primary hover:text-primary/80 transition-colors">Forgot Password?</a>
              </div>
              <div className="relative">
                <Lock className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
                <input
                  type="password"
                  {...register('password')}
                  className={`w-full bg-surface border ${errors.password ? 'border-danger focus:border-danger focus:ring-danger' : 'border-borderColor focus:border-primary focus:ring-primary'} rounded-xl py-3 pl-10 pr-4 text-textPrimary focus:outline-none focus:ring-1 transition-all`}
                  placeholder="••••••••"
                />
              </div>
              {errors.password && <p className="text-danger text-xs mt-1">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-3 font-medium transition-all flex items-center justify-center gap-2 group disabled:opacity-70 mt-4"
            >
              {loading ? 'Authenticating...' : 'Sign In'}
              {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-textSecondary text-sm">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary hover:text-primary/80 font-medium">Request Access</Link>
            </p>
          </div>
          

        </motion.div>
      </div>
    </div>
  );
}
