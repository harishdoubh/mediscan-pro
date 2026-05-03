import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, User, Mail, Lock, ArrowRight, Stethoscope } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import api from '../../lib/axios';

const registerSchema = z.object({
  name: z.string().min(2, "Full name is required"),
  email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  specialty: z.string().min(1, "Please select a specialty"),
  experience: z.coerce.number().min(0, "Experience must be at least 0 years").max(60, "Please enter a valid experience")
});

export default function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { specialty: '', experience: 0 }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Backend expects role = 'doctor' usually, we append specialty to payload if needed, 
      // or just send it as standard registration.
      const payload = {
        name: data.name,
        email: data.email,
        password: data.password,
        role: 'doctor', // default role
        specialty: data.specialty,
        experience: data.experience
      };

      const response = await api.post('/auth/register', payload);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify({ ...response.data, specialty: data.specialty, experience: data.experience }));
      toast.success('Registration successful');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-surface border border-borderColor rounded-3xl p-8 shadow-2xl"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
            <Activity className="w-7 h-7 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-textPrimary">Clinical Registration</h2>
          <p className="text-textSecondary text-sm mt-1">Create your medical practitioner account</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-textPrimary">Full Name</label>
            <div className="relative">
              <User className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
              <input
                type="text"
                {...register('name')}
                className={`w-full bg-background border ${errors.name ? 'border-danger focus:border-danger focus:ring-danger' : 'border-borderColor focus:border-primary focus:ring-primary'} rounded-xl py-2.5 pl-10 pr-4 text-textPrimary focus:outline-none focus:ring-1 transition-all`}
                placeholder="Dr. Jane Smith"
              />
            </div>
            {errors.name && <p className="text-danger text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-textPrimary">Professional Email</label>
            <div className="relative">
              <Mail className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
              <input
                type="email"
                {...register('email')}
                className={`w-full bg-background border ${errors.email ? 'border-danger focus:border-danger focus:ring-danger' : 'border-borderColor focus:border-primary focus:ring-primary'} rounded-xl py-2.5 pl-10 pr-4 text-textPrimary focus:outline-none focus:ring-1 transition-all`}
                placeholder="doctor@hospital.com"
              />
            </div>
            {errors.email && <p className="text-danger text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-textPrimary">Medical Specialty</label>
            <div className="relative">
              <Stethoscope className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
              <select
                {...register('specialty')}
                className={`w-full bg-background border ${errors.specialty ? 'border-danger focus:border-danger focus:ring-danger' : 'border-borderColor focus:border-primary focus:ring-primary'} rounded-xl py-2.5 pl-10 pr-4 text-textPrimary focus:outline-none focus:ring-1 transition-all appearance-none`}
              >
                <option value="" disabled>Select Specialty</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Endocrinology">Endocrinology</option>
                <option value="Neurology">Neurology</option>
                <option value="General Practice">General Practice</option>
                <option value="Internal Medicine">Internal Medicine</option>
              </select>
            </div>
            {errors.specialty && <p className="text-danger text-xs mt-1">{errors.specialty.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-textPrimary">Years of Experience</label>
            <div className="relative">
              <Activity className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
              <input
                type="number"
                {...register('experience')}
                className={`w-full bg-background border ${errors.experience ? 'border-danger focus:border-danger focus:ring-danger' : 'border-borderColor focus:border-primary focus:ring-primary'} rounded-xl py-2.5 pl-10 pr-4 text-textPrimary focus:outline-none focus:ring-1 transition-all`}
                placeholder="Years of practice (e.g. 5)"
              />
            </div>
            {errors.experience && <p className="text-danger text-xs mt-1">{errors.experience.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-textPrimary">Password</label>
            <div className="relative">
              <Lock className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
              <input
                type="password"
                {...register('password')}
                className={`w-full bg-background border ${errors.password ? 'border-danger focus:border-danger focus:ring-danger' : 'border-borderColor focus:border-primary focus:ring-primary'} rounded-xl py-2.5 pl-10 pr-4 text-textPrimary focus:outline-none focus:ring-1 transition-all`}
                placeholder="••••••••"
              />
            </div>
            {errors.password && <p className="text-danger text-xs mt-1">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-3 font-medium transition-all flex items-center justify-center gap-2 mt-4"
          >
            {loading ? 'Creating Account...' : 'Register Account'}
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        <p className="mt-6 text-center text-textSecondary text-sm">
          Already registered?{' '}
          <Link to="/login" className="text-primary hover:text-primary/80 font-medium">Sign in to Portal</Link>
        </p>
      </motion.div>
    </div>
  );
}
