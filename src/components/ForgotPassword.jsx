import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowRight, ArrowLeft, CheckCircle, Send, AlertCircle, Sun, Moon, Shield, Key, Clock } from 'lucide-react';

const ForgotPassword = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [touched, setTouched] = useState(false);

  const handleInputChange = (e) => {
    setEmail(e.target.value);
    if (errors.email) {
      setErrors(prev => ({ ...prev, email: '' }));
    }
  };

  const handleBlur = () => {
    setTouched(true);
    validateField(email);
  };

  const validateField = (value) => {
    const newErrors = { ...errors };
    
    if (!value) {
      newErrors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
      newErrors.email = 'Please enter a valid email address';
    } else {
      delete newErrors.email;
    }
    
    setErrors(newErrors);
    return !newErrors.email;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateField(email)) {
      setTouched(true);
      return;
    }
    
    setIsLoading(true);
    
    setTimeout(() => {
      console.log('Password reset for:', email);
      setIsLoading(false);
      setIsEmailSent(true);
    }, 2000);
  };

  const handleBackToSignIn = () => {
    alert('Navigate back to Sign In');
  };

  const handleResendEmail = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert('Reset email sent again!');
    }, 1500);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const themeClasses = {
    background: isDarkMode 
      ? 'bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-900' 
      : 'bg-gradient-to-br from-indigo-50 via-white to-cyan-50',
    cardBg: isDarkMode 
      ? 'bg-gray-800/90 border-gray-700/50' 
      : 'bg-white/90 border-white/50',
    imageBg: isDarkMode
      ? 'bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-700'
      : 'bg-gradient-to-br from-indigo-500 via-blue-500 to-cyan-600',
    text: isDarkMode ? 'text-white' : 'text-gray-800',
    textSecondary: isDarkMode ? 'text-gray-300' : 'text-gray-600',
    input: isDarkMode 
      ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400' 
      : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500',
    inputFocus: isDarkMode
      ? 'focus:border-blue-400 focus:ring-blue-400/20'
      : 'focus:border-blue-500 focus:ring-blue-500/20',
    button: isDarkMode
      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700'
      : 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600',
    infoBox: isDarkMode
      ? 'bg-blue-500/10 border-blue-400/20'
      : 'bg-blue-50 border-blue-200',
    successBox: isDarkMode
      ? 'bg-green-500/10 border-green-400/20'
      : 'bg-green-50 border-green-200',
    warningBox: isDarkMode
      ? 'bg-yellow-500/10 border-yellow-400/20'
      : 'bg-yellow-50 border-yellow-200'
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  const imageVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2 } }
  };

  return (
    <div className={`min-h-screen ${themeClasses.background} flex items-center justify-center p-4 transition-all duration-500`}>
      {/* Theme Toggle */}
      <motion.button
        onClick={toggleTheme}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`fixed top-6 right-6 z-50 p-3 rounded-full ${isDarkMode ? 'bg-gray-800 text-yellow-400' : 'bg-white text-gray-800'} shadow-lg border transition-all duration-300`}
      >
        <AnimatePresence mode="wait">
          {isDarkMode ? (
            <motion.div
              key="sun"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Sun className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Moon className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Main Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-6xl mx-auto"
      >
        {/* Card with Side-by-Side Layout */}
        <div className={`${themeClasses.cardBg} backdrop-blur-xl rounded-3xl shadow-2xl border overflow-hidden transition-all duration-500`}>
          <div className="flex flex-col lg:flex-row min-h-[700px]">
            
            {/* Left Side - Image Section */}
            <motion.div 
              variants={imageVariants}
              className={`lg:w-1/2 ${themeClasses.imageBg} relative overflow-hidden flex items-center justify-center p-8 lg:p-12`}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <defs>
                    <pattern id="hexagon" width="10" height="10" patternUnits="userSpaceOnUse">
                      <polygon points="5,1 9,3 9,7 5,9 1,7 1,3" fill="none" stroke="white" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100" height="100" fill="url(#hexagon)" />
                </svg>
              </div>

              {/* Content */}
              <div className="relative z-10 text-center text-white max-w-md mx-auto">
                <motion.div
                  animate={{ 
                    y: [0, -10, 0],
                    scale: [1, 1.02, 1]
                  }}
                  transition={{ 
                    duration: 8, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="mb-8"
                >
                  {/* Image Placeholder - User will replace this */}
                  <div className="w-48 h-48 lg:w-64 lg:h-64 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center mb-8 mx-auto border border-white/30 shadow-2xl">
                    <div className="text-center">
                      <Key className="w-16 h-16 lg:w-20 lg:h-20 text-white mb-4 mx-auto" />
                      <p className="text-lg font-bold mb-2">Secure Recovery</p>
                      <p className="text-sm text-white/80">Your brand image</p>
                      <p className="text-xs text-white/60 mt-2">Recommended: 512x512px</p>
                    </div>
                  </div>
                </motion.div>

                <motion.h2 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl lg:text-4xl font-bold mb-4"
                >
                  Account Recovery
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-lg text-white/90 leading-relaxed"
                >
                  Secure password reset with enterprise-grade protection and instant email delivery.
                </motion.p>

                {/* Floating Elements */}
                <motion.div
                  animate={{ 
                    x: [0, 22, 0],
                    y: [0, -18, 0],
                    rotate: [0, 8, 0]
                  }}
                  transition={{ 
                    duration: 7, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-8 right-8 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center"
                >
                  <Shield className="w-6 h-6 text-white" />
                </motion.div>

                <motion.div
                  animate={{ 
                    x: [0, -20, 0],
                    y: [0, 20, 0],
                    rotate: [0, -5, 0]
                  }}
                  transition={{ 
                    duration: 9, 
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                  }}
                  className="absolute bottom-8 left-8 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
                >
                  <Mail className="w-5 h-5 text-white" />
                </motion.div>
              </div>
            </motion.div>

            {/* Right Side - Form Section */}
            <motion.div 
              variants={itemVariants}
              className="lg:w-1/2 p-8 lg:p-12 flex items-center justify-center"
            >
              <div className="w-full max-w-md mx-auto">
                <AnimatePresence mode="wait">
                  {!isEmailSent ? (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Header */}
                      <div className="text-center mb-8">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                          className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6"
                        >
                          <Key className="w-8 h-8 text-white" />
                        </motion.div>
                        <h1 className={`text-3xl lg:text-4xl font-bold ${themeClasses.text} mb-3`}>Forgot Password?</h1>
                        <p className={`${themeClasses.textSecondary} text-lg`}>No worries, we'll send you reset instructions.</p>
                      </div>

                      {/* Form */}
                      <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email Field */}
                        <div>
                          <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>
                            Email Address
                          </label>
                          <div className="relative">
                            <Mail className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                            <input
                              type="email"
                              value={email}
                              onChange={handleInputChange}
                              onBlur={handleBlur}
                              className={`w-full pl-12 pr-4 py-4 ${themeClasses.input} border rounded-2xl focus:outline-none focus:ring-2 ${themeClasses.inputFocus} transition-all duration-300 text-lg ${
                                errors.email && touched
                                  ? 'border-red-400 focus:ring-red-400/20' 
                                  : ''
                              }`}
                              placeholder="Enter your email address"
                            />
                            {!errors.email && email && touched && (
                              <CheckCircle className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
                            )}
                          </div>
                          <AnimatePresence>
                            {errors.email && touched && (
                              <motion.div
                                initial={{ opacity: 0, y: -10, height: 0 }}
                                animate={{ opacity: 1, y: 0, height: 'auto' }}
                                exit={{ opacity: 0, y: -10, height: 0 }}
                                className="flex items-center gap-2 mt-2 text-red-500 text-sm"
                              >
                                <AlertCircle className="w-4 h-4" />
                                {errors.email}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Reset Info */}
                        <div className={`${themeClasses.infoBox} border rounded-xl p-4`}>
                          <div className="flex items-start gap-3">
                            <div className={`w-6 h-6 ${isDarkMode ? 'bg-blue-500/20' : 'bg-blue-100'} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
                              <Mail className={`w-3 h-3 ${isDarkMode ? 'text-blue-300' : 'text-blue-600'}`} />
                            </div>
                            <div>
                              <h4 className={`text-sm font-medium ${themeClasses.text} mb-1`}>Reset Instructions</h4>
                              <p className={`text-xs ${themeClasses.textSecondary} leading-relaxed`}>
                                We'll send you a secure link to reset your password. The link will expire in 15 minutes for your security.
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Submit Button */}
                        <motion.button
                          type="submit"
                          disabled={isLoading}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`w-full ${themeClasses.button} text-white py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg`}
                        >
                          {isLoading ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                            />
                          ) : (
                            <>
                              Send Reset Link
                              <Send className="w-5 h-5" />
                            </>
                          )}
                        </motion.button>
                      </form>

                      {/* Back to Sign In */}
                      <div className="text-center mt-8">
                        <motion.button
                          onClick={handleBackToSignIn}
                          whileHover={{ x: -5 }}
                          className={`flex items-center justify-center gap-2 ${themeClasses.textSecondary} hover:${themeClasses.text} transition-colors mx-auto font-medium`}
                        >
                          <ArrowLeft className="w-4 h-4" />
                          Back to sign in
                        </motion.button>
                      </div>
                    </motion.div>
                  ) : (
                    /* Success State */
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4 }}
                      className="text-center"
                    >
                      {/* Success Animation */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 relative"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
                        >
                          <CheckCircle className="w-12 h-12 text-white" />
                        </motion.div>
                        
                        {/* Success Ripple Effect */}
                        <motion.div
                          initial={{ scale: 1, opacity: 0.8 }}
                          animate={{ scale: 2, opacity: 0 }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute inset-0 bg-green-400 rounded-full"
                        />
                      </motion.div>

                      <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className={`text-3xl lg:text-4xl font-bold ${themeClasses.text} mb-4`}
                      >
                        Check Your Email
                      </motion.h1>
                      
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="mb-8"
                      >
                        <p className={`${themeClasses.textSecondary} mb-4 text-lg`}>
                          We sent a password reset link to
                        </p>
                        <div className={`${themeClasses.successBox} border rounded-xl p-4`}>
                          <div className="flex items-center justify-center gap-3">
                            <Mail className={`w-5 h-5 ${isDarkMode ? 'text-green-300' : 'text-green-600'}`} />
                            <span className={`font-semibold ${themeClasses.text} text-lg`}>{email}</span>
                          </div>
                        </div>
                      </motion.div>

                      {/* Action Buttons */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="space-y-4"
                      >
                        <motion.button
                          onClick={handleResendEmail}
                          disabled={isLoading}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`w-full ${themeClasses.button} text-white py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 shadow-lg`}
                        >
                          {isLoading ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                            />
                          ) : (
                            <>
                              Resend Email
                              <Send className="w-5 h-5" />
                            </>
                          )}
                        </motion.button>

                        <motion.button
                          onClick={handleBackToSignIn}
                          whileHover={{ x: -5 }}
                          className={`flex items-center justify-center gap-2 ${themeClasses.textSecondary} hover:${themeClasses.text} transition-colors mx-auto font-medium`}
                        >
                          <ArrowLeft className="w-4 h-4" />
                          Back to sign in
                        </motion.button>
                      </motion.div>

                      {/* Email Tips */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className={`mt-8 p-4 ${themeClasses.warningBox} border rounded-xl`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-6 h-6 ${isDarkMode ? 'bg-yellow-500/20' : 'bg-yellow-100'} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
                            <Clock className={`w-3 h-3 ${isDarkMode ? 'text-yellow-300' : 'text-yellow-600'}`} />
                          </div>
                          <div className="text-left">
                            <h4 className={`text-sm font-medium ${themeClasses.text} mb-1`}>Didn't receive the email?</h4>
                            <p className={`text-xs ${themeClasses.textSecondary} leading-relaxed`}>
                              Check your spam folder or try resending. The reset link expires in 15 minutes.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;