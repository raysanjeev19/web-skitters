"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Shield, Zap, Target, CheckCircle, AlertCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { useTheme } from '@/contexts/ThemeContext';

const SignUp = () => {
  const { theme } = useTheme();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [touched, setTouched] = useState({});
  
  // New state for the beautiful modal
  const [showUserExistsModal, setShowUserExistsModal] = useState(false);
  const [existingUserName, setExistingUserName] = useState('');

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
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
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }
    
    setErrors(newErrors);
    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      password: true,
      confirmPassword: true,
      agreeToTerms: true
    });
    
    return Object.keys(newErrors).length === 0;
  };

  // Updated handleSubmit with beautiful error handling
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    setErrors({});
    
    try {
      console.log('🚀 Attempting registration for:', formData.email);
      
      // Register user
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.log('❌ Registration failed:', data.error);
        
        // Check if user already exists - show beautiful modal
        if (data.userExists) {
          setExistingUserName(data.existingUserName || 'user');
          setShowUserExistsModal(true);
          return;
        } else {
          // Regular error handling for other issues
          setErrors({ 
            email: data.error,
          });
          setTouched({ email: true });
          return;
        }
      }

      console.log('✅ Registration successful:', data.user);

      // Auto sign in after registration
      const signInResult = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (signInResult?.ok) {
        console.log('✅ Auto sign-in successful, redirecting...');
        router.push('/dashboard'); // Changed to dashboard
      } else {
        console.log('⚠️ Registration successful but auto sign-in failed');
        router.push('/signin');
      }

    } catch (error) {
      console.error('🚫 Registration error:', error);
      setErrors({ 
        email: 'Something went wrong. Please try again.'
      });
      setTouched({ email: true });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignUp = () => {
    console.log('Google sign up clicked');
    // Implement Google OAuth here
  };

  const handleFacebookSignUp = () => {
    console.log('Facebook sign up clicked');
    // Implement Facebook OAuth here
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <>
      <div 
        className="min-h-screen flex transition-all duration-500"
        style={{ 
          background: `linear-gradient(135deg, ${theme.background} 0%, ${theme.surface} 50%, ${theme.background} 100%)`
        }}
      >
        {/* Left Side - Sign Up Form */}
        <div className="flex-1 flex items-center justify-center p-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full max-w-md"
          >
            {/* Header */}
            <motion.div variants={itemVariants} className="text-center mb-8">
              <h1 
                className="text-3xl font-bold mb-2"
                style={{ 
                  color: theme.textMain,
                  fontFamily: '"Playfair Display", serif'
                }}
              >
                Create Account
              </h1>
              <p 
                style={{ 
                  color: theme.textSecondary,
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                Join thousands of productive users today!
              </p>
            </motion.div>

            {/* Form */}
            <motion.form variants={itemVariants} onSubmit={handleSubmit} className="space-y-5">
              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label 
                    className="block text-sm font-medium mb-2"
                    style={{ 
                      color: theme.textMain,
                      fontFamily: '"Inter", sans-serif'
                    }}
                  >
                    First Name
                  </label>
                  <div className="relative">
                    <User 
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                      style={{ color: theme.textSecondary }}
                    />
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      onBlur={() => handleBlur('firstName')}
                      className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:border-transparent transition-all duration-200"
                      style={{
                        backgroundColor: theme.surface,
                        borderColor: errors.firstName && touched.firstName ? '#EF4444' : theme.border,
                        color: theme.textMain,
                        '--tw-ring-color': theme.primary + '40'
                      }}
                      placeholder="John"
                    />
                    {!errors.firstName && formData.firstName && touched.firstName && (
                      <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
                    )}
                  </div>
                  {errors.firstName && touched.firstName && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 mt-1 text-red-500 text-sm"
                    >
                      <AlertCircle className="w-4 h-4" />
                      {errors.firstName}
                    </motion.div>
                  )}
                </div>

                <div>
                  <label 
                    className="block text-sm font-medium mb-2"
                    style={{ 
                      color: theme.textMain,
                      fontFamily: '"Inter", sans-serif'
                    }}
                  >
                    Last Name
                  </label>
                  <div className="relative">
                    <User 
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                      style={{ color: theme.textSecondary }}
                    />
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      onBlur={() => handleBlur('lastName')}
                      className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:border-transparent transition-all duration-200"
                      style={{
                        backgroundColor: theme.surface,
                        borderColor: errors.lastName && touched.lastName ? '#EF4444' : theme.border,
                        color: theme.textMain,
                        '--tw-ring-color': theme.primary + '40'
                      }}
                      placeholder="Doe"
                    />
                    {!errors.lastName && formData.lastName && touched.lastName && (
                      <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
                    )}
                  </div>
                  {errors.lastName && touched.lastName && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 mt-1 text-red-500 text-sm"
                    >
                      <AlertCircle className="w-4 h-4" />
                      {errors.lastName}
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label 
                  className="block text-sm font-medium mb-2"
                  style={{ 
                    color: theme.textMain,
                    fontFamily: '"Inter", sans-serif'
                  }}
                >
                  Email
                </label>
                <div className="relative">
                  <Mail 
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                    style={{ color: theme.textSecondary }}
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onBlur={() => handleBlur('email')}
                    className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:border-transparent transition-all duration-200"
                    style={{
                      backgroundColor: theme.surface,
                      borderColor: errors.email && touched.email ? '#EF4444' : theme.border,
                      color: theme.textMain,
                      '--tw-ring-color': theme.primary + '40'
                    }}
                    placeholder="john@example.com"
                  />
                  {!errors.email && formData.email && touched.email && (
                    <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
                  )}
                </div>
                {errors.email && touched.email && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 mt-1 text-red-500 text-sm"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.email}
                  </motion.div>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label 
                  className="block text-sm font-medium mb-2"
                  style={{ 
                    color: theme.textMain,
                    fontFamily: '"Inter", sans-serif'
                  }}
                >
                  Password
                </label>
                <div className="relative">
                  <Lock 
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                    style={{ color: theme.textSecondary }}
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    onBlur={() => handleBlur('password')}
                    className="w-full pl-10 pr-12 py-3 border rounded-xl focus:ring-2 focus:border-transparent transition-all duration-200"
                    style={{
                      backgroundColor: theme.surface,
                      borderColor: errors.password && touched.password ? '#EF4444' : theme.border,
                      color: theme.textMain,
                      '--tw-ring-color': theme.primary + '40'
                    }}
                    placeholder="Create a strong password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 transition-colors"
                    style={{ color: theme.textSecondary }}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && touched.password && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 mt-1 text-red-500 text-sm"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.password}
                  </motion.div>
                )}
              </div>

              {/* Confirm Password Field */}
              <div>
                <label 
                  className="block text-sm font-medium mb-2"
                  style={{ 
                    color: theme.textMain,
                    fontFamily: '"Inter", sans-serif'
                  }}
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock 
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                    style={{ color: theme.textSecondary }}
                  />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    onBlur={() => handleBlur('confirmPassword')}
                    className="w-full pl-10 pr-12 py-3 border rounded-xl focus:ring-2 focus:border-transparent transition-all duration-200"
                    style={{
                      backgroundColor: theme.surface,
                      borderColor: errors.confirmPassword && touched.confirmPassword ? '#EF4444' : theme.border,
                      color: theme.textMain,
                      '--tw-ring-color': theme.primary + '40'
                    }}
                    placeholder="Confirm your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 transition-colors"
                    style={{ color: theme.textSecondary }}
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.confirmPassword && touched.confirmPassword && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 mt-1 text-red-500 text-sm"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.confirmPassword}
                  </motion.div>
                )}
              </div>

              {/* Terms and Conditions */}
              <div>
                <label className="flex items-start cursor-pointer">
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleInputChange}
                    className="w-4 h-4 rounded focus:ring-2 mt-1 mr-3"
                    style={{
                      accentColor: theme.primary,
                      '--tw-ring-color': theme.primary + '40'
                    }}
                  />
                  <span 
                    className="text-sm"
                    style={{ 
                      color: theme.textSecondary,
                      fontFamily: '"Inter", sans-serif'
                    }}
                  >
                    I agree to the{' '}
                    <button 
                      type="button" 
                      className="underline transition-colors"
                      style={{ color: theme.primary }}
                    >
                      Terms of Service
                    </button>{' '}
                    and{' '}
                    <button 
                      type="button" 
                      className="underline transition-colors"
                      style={{ color: theme.primary }}
                    >
                      Privacy Policy
                    </button>
                  </span>
                </label>
                {errors.agreeToTerms && touched.agreeToTerms && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 mt-1 text-red-500 text-sm"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.agreeToTerms}
                  </motion.div>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full text-white py-3 px-4 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                style={{
                  background: `linear-gradient(to right, ${theme.primary}, ${theme.accent})`,
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </motion.form>

            {/* Divider */}
            <motion.div variants={itemVariants} className="my-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t" style={{ borderColor: theme.border }}></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span 
                    className="px-2"
                    style={{ 
                      backgroundColor: theme.background,
                      color: theme.textSecondary,
                      fontFamily: '"Inter", sans-serif'
                    }}
                  >
                    Or sign up with
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Social Login */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGoogleSignUp}
                className="flex items-center justify-center px-4 py-3 border rounded-xl transition-colors"
                style={{
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                  color: theme.textMain
                }}
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleFacebookSignUp}
                className="flex items-center justify-center px-4 py-3 border rounded-xl transition-colors"
                style={{
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                  color: theme.textMain
                }}
              >
                <svg className="w-5 h-5 mr-2" fill="#1877F2" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </motion.button>
            </motion.div>

            {/* Sign In Link */}
            <motion.p 
              variants={itemVariants} 
              className="text-center mt-6"
              style={{ 
                color: theme.textSecondary,
                fontFamily: '"Inter", sans-serif'
              }}
            >
              Already have an account?{' '}
              <button
                onClick={() => router.push('/signin')}
                className="font-semibold transition-colors"
                style={{ color: theme.primary }}
              >
                Sign in
              </button>
            </motion.p>
          </motion.div>
        </div>

        {/* Right Side - Illustration */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`
          }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
              <defs>
                <pattern id="grid2" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid2)" />
            </svg>
          </div>

          {/* Main Content */}
          <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-12 text-white">
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                scale: [1, 1.02, 1]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="mb-8"
            >
              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-6 w-80">
                {[
                  { icon: Shield, title: "Secure", desc: "Your data is safe" },
                  { icon: Zap, title: "Fast", desc: "Lightning quick setup" },
                  { icon: Target, title: "Focused", desc: "Stay productive" },
                  { icon: User, title: "Personal", desc: "Tailored for you" }
                ].map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.2 + 0.5 }}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
                  >
                    <feature.icon className="w-8 h-8 mb-2 text-white" />
                    <h3 
                      className="font-semibold text-sm mb-1"
                      style={{ fontFamily: '"Inter", sans-serif' }}
                    >
                      {feature.title}
                    </h3>
                    <p 
                      className="text-xs text-white/70"
                      style={{ fontFamily: '"Inter", sans-serif' }}
                    >
                      {feature.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-center"
            >
              <h2 
                className="text-3xl font-bold mb-4"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                Join Our Community
              </h2>
              <p 
                className="text-xl text-white/80 leading-relaxed"
                style={{ fontFamily: '"Inter", sans-serif' }}
              >
                Start your productivity journey today and achieve more than ever before
              </p>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              animate={{ 
                x: [0, 25, 0],
                y: [0, -15, 0]
              }}
              transition={{ 
                duration: 7, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-20 left-20 w-12 h-12 bg-blue-400/20 rounded-full flex items-center justify-center"
            >
              <Target className="w-6 h-6 text-blue-300" />
            </motion.div>

            <motion.div
              animate={{ 
                x: [0, -20, 0],
                y: [0, 20, 0]
              }}
              transition={{ 
                duration: 9, 
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute bottom-32 right-16 w-10 h-10 bg-purple-400/20 rounded-full flex items-center justify-center"
            >
              <Zap className="w-5 h-5 text-purple-300" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Beautiful User Exists Modal */}
      <AnimatePresence>
        {showUserExistsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowUserExistsModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="max-w-md w-full rounded-2xl p-8 shadow-2xl border"
              style={{ 
                backgroundColor: theme.surface,
                borderColor: theme.border
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ backgroundColor: theme.primary + '15' }}
                >
                  <User 
                    className="w-10 h-10"
                    style={{ color: theme.primary }}
                  />
                </motion.div>
                
                <motion.h3 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl font-bold mb-4"
                  style={{ 
                    color: theme.textMain,
                    fontFamily: '"Playfair Display", serif'
                  }}
                >
                  Welcome Back!
                </motion.h3>
                
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-base mb-8 leading-relaxed"
                  style={{ 
                    color: theme.textSecondary,
                    fontFamily: '"Inter", sans-serif'
                  }}
                >
                  This email is already registered with us. It looks like you already have an account. 
                  Would you like to sign in instead?
                </motion.p>
                
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex gap-4"
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowUserExistsModal(false)}
                    className="flex-1 py-3 px-6 rounded-xl font-medium transition-colors border"
                    style={{
                      backgroundColor: 'transparent',
                      borderColor: theme.border,
                      color: theme.textSecondary,
                      fontFamily: '"Inter", sans-serif'
                    }}
                  >
                    Cancel
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowUserExistsModal(false);
                      router.push('/signin');
                    }}
                    className="flex-1 py-3 px-6 rounded-xl font-medium text-white transition-colors shadow-lg"
                    style={{
                      background: `linear-gradient(to right, ${theme.primary}, ${theme.accent})`,
                      fontFamily: '"Inter", sans-serif'
                    }}
                  >
                    Sign In
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SignUp;