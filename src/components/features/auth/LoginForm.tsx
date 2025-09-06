import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, User, ArrowRight } from 'lucide-react';
import Input from '../../ui/Input';
import Button from '../../ui/Button';
import { AuthFormData } from '../../../types';

interface LoginFormProps {
  onLogin: (data: AuthFormData) => void;
  onCancel: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin, onCancel }) => {
  const [formData, setFormData] = useState<AuthFormData>({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSignUp, setIsSignUp] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear errors when user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };
  
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (isSignUp && !formData.name) {
      newErrors.name = 'Name is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onLogin(formData);
    }
  };
  
  const toggleForm = () => {
    setIsSignUp(!isSignUp);
    setErrors({});
    setFormData({
      email: '',
      password: '',
      name: '',
    });
    onCancel();
  };

  // Calculate password strength
  const getPasswordStrength = () => {
    const { password = '' } = formData;
    if (!password) return 0;
    
    // Basic strength calculation
    let strength = 0;
    if (password.length > 6) strength += 1;
    if (password.length > 10) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    
    return Math.min(strength, 4);
  };
  
  const passwordStrength = getPasswordStrength();
  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500'];
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];
  
  // Animation variants
  const formVariants = {
    hidden: { opacity: 0, x: isSignUp ? -50 : 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } }
  };
  
  return (
    <motion.div 
      className="bg-white rounded-xl shadow-lg overflow-hidden w-full max-w-md"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="p-8">
        <motion.h2 
          className="text-2xl font-bold text-center mb-6 text-neutral-dark"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {isSignUp ? 'Create Account' : 'Welcome Back'}
        </motion.h2>
        
        <AnimatePresence mode="wait">
          <motion.form 
            key={isSignUp ? 'signup' : 'login'}
            onSubmit={handleSubmit}
            variants={formVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="space-y-4"
          >
            {isSignUp && (
              <Input
                label="Full Name"
                name="name"
                type="text"
                icon={<User size={18} />}
                value={formData.name || ''}
                onChange={handleChange}
                error={errors.name}
                fullWidth
              />
            )}
            
            <Input
              label="Email Address"
              name="email"
              type="email"
              icon={<Mail size={18} />}
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              fullWidth
            />
            
            <div className="relative">
              <Input
                label="Password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                icon={<Lock size={18} />}
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                fullWidth
              />
              
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            
            {formData.password && (
              <motion.div 
                className="space-y-1"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex space-x-1">
                  {[0, 1, 2, 3].map((index) => (
                    <motion.div 
                      key={index}
                      className={`h-1 rounded-full flex-1 ${
                        passwordStrength > index ? strengthColors[passwordStrength - 1] : 'bg-gray-200'
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    />
                  ))}
                </div>
                {formData.password && (
                  <div className="text-xs text-right">
                    Password strength: <span className="font-medium">{strengthLabels[passwordStrength - 1] || 'Weak'}</span>
                  </div>
                )}
              </motion.div>
            )}
            
            {!isSignUp && (
              <div className="flex justify-end">
                <motion.a 
                  href="#" 
                  className="text-sm text-primary-dark hover:underline"
                  whileHover={{ x: 3 }}
                >
                  Forgot password?
                </motion.a>
              </div>
            )}
            
            <Button
              type="submit"
              variant="accent"
              fullWidth
              className="mt-6"
            >
              {isSignUp ? 'Sign Up' : 'Log In'}
            </Button>
            
            {/* Social Login */}
            <div className="relative mt-8 mb-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <motion.button
                type="button"
                className="flex items-center justify-center py-2 px-4 border border-gray-300 rounded-md hover:bg-gray-50"
                whileHover={{ y: -2, boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                whileTap={{ y: 0, boxShadow: 'none' }}
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Google
              </motion.button>
              <motion.button
                type="button"
                className="flex items-center justify-center py-2 px-4 border border-gray-300 rounded-md hover:bg-gray-50"
                whileHover={{ y: -2, boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                whileTap={{ y: 0, boxShadow: 'none' }}
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"
                  />
                </svg>
                Facebook
              </motion.button>
            </div>
          </motion.form>
        </AnimatePresence>
        
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}
            <motion.button
              type="button"
              className="ml-1 text-accent font-medium hover:underline"
              onClick={toggleForm}
              whileHover={{ x: 2 }}
            >
              {isSignUp ? 'Log in' : 'Sign up'} <ArrowRight size={14} className="inline ml-1" />
            </motion.button>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default LoginForm;
