// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Eye, EyeOff, Mail, Lock, ArrowRight, CheckCircle, AlertCircle, Sun, Moon, User, Shield } from 'lucide-react';

// const SignIn = () => {
//   const [isDarkMode, setIsDarkMode] = useState(true);
//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     rememberMe: false
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [isLoading, setIsLoading] = useState(false);
//   const [touched, setTouched] = useState({});

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
    
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
//   };

//   const handleBlur = (field) => {
//     setTouched(prev => ({ ...prev, [field]: true }));
//     validateField(field, formData[field]);
//   };

//   const validateField = (field, value) => {
//     const newErrors = { ...errors };
    
//     switch (field) {
//       case 'email':
//         if (!value) {
//           newErrors.email = 'Email is required';
//         } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
//           newErrors.email = 'Please enter a valid email address';
//         } else {
//           delete newErrors.email;
//         }
//         break;
//       case 'password':
//         if (!value) {
//           newErrors.password = 'Password is required';
//         } else if (value.length < 6) {
//           newErrors.password = 'Password must be at least 6 characters';
//         } else {
//           delete newErrors.password;
//         }
//         break;
//     }
    
//     setErrors(newErrors);
//     return !newErrors[field];
//   };

//   const validateForm = () => {
//     const emailValid = validateField('email', formData.email);
//     const passwordValid = validateField('password', formData.password);
    
//     setTouched({ email: true, password: true });
//     return emailValid && passwordValid;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!validateForm()) return;
    
//     setIsLoading(true);
    
//     setTimeout(() => {
//       console.log('Sign in:', formData);
//       setIsLoading(false);
//       alert('Sign in successful!');
//     }, 2000);
//   };

//   const toggleTheme = () => {
//     setIsDarkMode(!isDarkMode);
//   };

//   const themeClasses = {
//     background: isDarkMode 
//       ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900' 
//       : 'bg-gradient-to-br from-blue-50 via-white to-purple-50',
//     cardBg: isDarkMode 
//       ? 'bg-gray-800/90 border-gray-700/50' 
//       : 'bg-white/90 border-white/50',
//     imageBg: isDarkMode
//       ? 'bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700'
//       : 'bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-600',
//     text: isDarkMode ? 'text-white' : 'text-gray-800',
//     textSecondary: isDarkMode ? 'text-gray-300' : 'text-gray-600',
//     input: isDarkMode 
//       ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400' 
//       : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500',
//     inputFocus: isDarkMode
//       ? 'focus:border-blue-400 focus:ring-blue-400/20'
//       : 'focus:border-blue-500 focus:ring-blue-500/20',
//     button: isDarkMode
//       ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
//       : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600',
//     socialButton: isDarkMode
//       ? 'bg-gray-700/50 border-gray-600 hover:bg-gray-600/50'
//       : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
//   };

//   const containerVariants = {
//     hidden: { opacity: 0, scale: 0.95 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: { duration: 0.6, staggerChildren: 0.1 }
//     }
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, x: -20 },
//     visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
//   };

//   const imageVariants = {
//     hidden: { opacity: 0, x: 20 },
//     visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2 } }
//   };

//   return (
//     <div className={`min-h-screen ${themeClasses.background} flex items-center justify-center p-3 transition-all duration-500`}>
//       {/* Theme Toggle */}
//       <motion.button
//         onClick={toggleTheme}
//         whileHover={{ scale: 1.1 }}
//         whileTap={{ scale: 0.9 }}
//         className={`fixed top-6 right-6 z-50 p-3 rounded-full ${isDarkMode ? 'bg-gray-800 text-yellow-400' : 'bg-white text-gray-800'} shadow-lg border transition-all duration-300`}
//       >
//         <AnimatePresence mode="wait">
//           {isDarkMode ? (
//             <motion.div
//               key="sun"
//               initial={{ rotate: -90, opacity: 0 }}
//               animate={{ rotate: 0, opacity: 1 }}
//               exit={{ rotate: 90, opacity: 0 }}
//               transition={{ duration: 0.3 }}
//             >
//               <Sun className="w-6 h-6" />
//             </motion.div>
//           ) : (
//             <motion.div
//               key="moon"
//               initial={{ rotate: 90, opacity: 0 }}
//               animate={{ rotate: 0, opacity: 1 }}
//               exit={{ rotate: -90, opacity: 0 }}
//               transition={{ duration: 0.3 }}
//             >
//               <Moon className="w-6 h-6" />
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.button>

//       {/* Main Container */}
//       <motion.div
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible"
//         className="w-full max-w-6xl mx-auto"
//       >
//         {/* Card with Side-by-Side Layout */}
//         <div className={`${themeClasses.cardBg} backdrop-blur-xl rounded-3xl shadow-2xl border overflow-hidden transition-all duration-500`}>
//           <div className="flex flex-col lg:flex-row min-h-[80px]">
            
//             {/* Left Side - Image Section */}
//             <motion.div 
//               variants={imageVariants}
//               className={`lg:w-1/2 ${themeClasses.imageBg} relative overflow-hidden flex items-center justify-center p-8 lg:p-12`}
//             >
//               {/* Background Pattern */}
//               <div className="absolute inset-0 opacity-20">
//                 <svg className="w-full h-full" viewBox="0 0 100 100">
//                   <defs>
//                     <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
//                       <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
//                     </pattern>
//                   </defs>
//                   <rect width="100" height="100" fill="url(#grid)" />
//                 </svg>
//               </div>

//               {/* Content */}
//               <div className="relative z-10 text-center text-white max-w-md mx-auto">
//                 <motion.div
//                   animate={{ 
//                     y: [0, -10, 0],
//                     scale: [1, 1.02, 1]
//                   }}
//                   transition={{ 
//                     duration: 6, 
//                     repeat: Infinity,
//                     ease: "easeInOut"
//                   }}
//                   className="mb-8"
//                 >
//                   {/* Image Placeholder - User will replace this */}
//                   <div className="w-48 h-48 lg:w-64 lg:h-64 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center mb-8 mx-auto border border-white/30 shadow-2xl">
//                     <div className="text-center">
//                       <Shield className="w-16 h-16 lg:w-20 lg:h-20 text-white mb-4 mx-auto" />
//                       <p className="text-lg font-bold mb-2">Your Brand Logo</p>
//                       <p className="text-sm text-white/80">Replace with your image</p>
//                       <p className="text-xs text-white/60 mt-2">Recommended: 512x512px</p>
//                     </div>
//                   </div>
//                 </motion.div>

//                 <motion.h2 
//                   initial={{ opacity: 0, y: 30 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.3 }}
//                   className="text-3xl lg:text-4xl font-bold mb-4"
//                 >
//                   Welcome Back!
//                 </motion.h2>
//                 <motion.p 
//                   initial={{ opacity: 0, y: 30 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.5 }}
//                   className="text-lg text-white/90 leading-relaxed"
//                 >
//                   Sign in to your account and continue your productivity journey with our powerful tools.
//                 </motion.p>

//                 {/* Floating Elements */}
//                 <motion.div
//                   animate={{ 
//                     x: [0, 25, 0],
//                     y: [0, -20, 0],
//                     rotate: [0, 10, 0]
//                   }}
//                   transition={{ 
//                     duration: 8, 
//                     repeat: Infinity,
//                     ease: "easeInOut"
//                   }}
//                   className="absolute top-8 right-8 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center"
//                 >
//                   <CheckCircle className="w-6 h-6 text-white" />
//                 </motion.div>

//                 <motion.div
//                   animate={{ 
//                     x: [0, -20, 0],
//                     y: [0, 20, 0],
//                     rotate: [0, -8, 0]
//                   }}
//                   transition={{ 
//                     duration: 10, 
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                     delay: 2
//                   }}
//                   className="absolute bottom-8 left-8 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
//                 >
//                   <User className="w-5 h-5 text-white" />
//                 </motion.div>
//               </div>
//             </motion.div>

//             {/* Right Side - Form Section */}
//             <motion.div 
//               variants={itemVariants}
//               className="lg:w-1/2 p-8 lg:p-12 flex items-center justify-center"
//             >
//               <div className="w-full max-w-md mx-auto">
//                 {/* Header */}
//                 <div className="text-center mb-8">
//                   <h1 className={`text-3xl lg:text-4xl font-bold ${themeClasses.text} mb-3`}>Sign In</h1>
//                   <p className={`${themeClasses.textSecondary} text-lg`}>Welcome back! Please enter your details.</p>
//                 </div>

//                 {/* Form */}
//                 <form onSubmit={handleSubmit} className="space-y-6">
//                   {/* Email Field */}
//                   <div>
//                     <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>
//                       Email Address
//                     </label>
//                     <div className="relative">
//                       <Mail className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
//                       <input
//                         type="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleInputChange}
//                         onBlur={() => handleBlur('email')}
//                         className={`w-full pl-12 pr-4 py-4 ${themeClasses.input} border rounded-2xl focus:outline-none focus:ring-2 ${themeClasses.inputFocus} transition-all duration-300 text-lg ${
//                           errors.email && touched.email
//                             ? 'border-red-400 focus:ring-red-400/20' 
//                             : ''
//                         }`}
//                         placeholder="Enter your email"
//                       />
//                       {!errors.email && formData.email && touched.email && (
//                         <CheckCircle className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
//                       )}
//                     </div>
//                     <AnimatePresence>
//                       {errors.email && touched.email && (
//                         <motion.div
//                           initial={{ opacity: 0, y: -10, height: 0 }}
//                           animate={{ opacity: 1, y: 0, height: 'auto' }}
//                           exit={{ opacity: 0, y: -10, height: 0 }}
//                           className="flex items-center gap-2 mt-2 text-red-500 text-sm"
//                         >
//                           <AlertCircle className="w-4 h-4" />
//                           {errors.email}
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </div>

//                   {/* Password Field */}
//                   <div>
//                     <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>
//                       Password
//                     </label>
//                     <div className="relative">
//                       <Lock className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
//                       <input
//                         type={showPassword ? 'text' : 'password'}
//                         name="password"
//                         value={formData.password}
//                         onChange={handleInputChange}
//                         onBlur={() => handleBlur('password')}
//                         className={`w-full pl-12 pr-14 py-4 ${themeClasses.input} border rounded-2xl focus:outline-none focus:ring-2 ${themeClasses.inputFocus} transition-all duration-300 text-lg ${
//                           errors.password && touched.password
//                             ? 'border-red-400 focus:ring-red-400/20' 
//                             : ''
//                         }`}
//                         placeholder="Enter your password"
//                       />
//                       <motion.button
//                         type="button"
//                         whileHover={{ scale: 1.1 }}
//                         whileTap={{ scale: 0.9 }}
//                         onClick={() => setShowPassword(!showPassword)}
//                         className={`absolute right-4 top-1/2 transform -translate-y-1/2 ${isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'} transition-colors`}
//                       >
//                         {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                       </motion.button>
//                     </div>
//                     <AnimatePresence>
//                       {errors.password && touched.password && (
//                         <motion.div
//                           initial={{ opacity: 0, y: -10, height: 0 }}
//                           animate={{ opacity: 1, y: 0, height: 'auto' }}
//                           exit={{ opacity: 0, y: -10, height: 0 }}
//                           className="flex items-center gap-2 mt-2 text-red-500 text-sm"
//                         >
//                           <AlertCircle className="w-4 h-4" />
//                           {errors.password}
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </div>

//                   {/* Remember Me & Forgot Password */}
//                   <div className="flex items-center justify-between">
//                     <label className="flex items-center cursor-pointer">
//                       <input
//                         type="checkbox"
//                         name="rememberMe"
//                         checked={formData.rememberMe}
//                         onChange={handleInputChange}
//                         className="sr-only"
//                       />
//                       <div className={`w-5 h-5 rounded-md border-2 mr-3 flex items-center justify-center transition-all duration-200 ${
//                         formData.rememberMe 
//                           ? 'bg-blue-500 border-blue-500' 
//                           : `${isDarkMode ? 'border-gray-600 hover:border-gray-500' : 'border-gray-300 hover:border-gray-400'}`
//                       }`}>
//                         {formData.rememberMe && (
//                           <motion.div
//                             initial={{ scale: 0 }}
//                             animate={{ scale: 1 }}
//                             transition={{ type: "spring", stiffness: 300 }}
//                           >
//                             <CheckCircle className="w-3 h-3 text-white" />
//                           </motion.div>
//                         )}
//                       </div>
//                       <span className={`text-sm ${themeClasses.textSecondary}`}>Remember me</span>
//                     </label>
//                     <button
//                       type="button"
//                       className="text-sm text-blue-500 hover:text-blue-600 transition-colors font-medium"
//                       onClick={() => alert('Forgot Password clicked')}
//                     >
//                       Forgot password?
//                     </button>
//                   </div>

//                   {/* Submit Button */}
//                   <motion.button
//                     type="submit"
//                     disabled={isLoading}
//                     whileHover={{ scale: 1.02 }}
//                     whileTap={{ scale: 0.98 }}
//                     className={`w-full ${themeClasses.button} text-white py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg`}
//                   >
//                     {isLoading ? (
//                       <motion.div
//                         animate={{ rotate: 360 }}
//                         transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
//                         className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
//                       />
//                     ) : (
//                       <>
//                         Sign In
//                         <ArrowRight className="w-5 h-5" />
//                       </>
//                     )}
//                   </motion.button>
//                 </form>

//                 {/* Divider */}
//                 <div className="my-8">
//                   <div className="relative">
//                     <div className="absolute inset-0 flex items-center">
//                       <div className={`w-full border-t ${isDarkMode ? 'border-gray-600' : 'border-gray-300'}`}></div>
//                     </div>
//                     <div className="relative flex justify-center text-sm">
//                       <span className={`px-4 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} ${themeClasses.textSecondary}`}>Or continue with</span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Social Login */}
//                 <div className="grid grid-cols-2 gap-4">
//                   <motion.button
//                     whileHover={{ scale: 1.02 }}
//                     whileTap={{ scale: 0.98 }}
//                     className={`flex items-center justify-center px-4 py-3 ${themeClasses.socialButton} border rounded-xl transition-all duration-300 ${themeClasses.text}`}
//                   >
//                     <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
//                       <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
//                       <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
//                       <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
//                       <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
//                     </svg>
//                     Google
//                   </motion.button>

//                   <motion.button
//                     whileHover={{ scale: 1.02 }}
//                     whileTap={{ scale: 0.98 }}
//                     className={`flex items-center justify-center px-4 py-3 ${themeClasses.socialButton} border rounded-xl transition-all duration-300 ${themeClasses.text}`}
//                   >
//                     <svg className="w-5 h-5 mr-2" fill="#1877F2" viewBox="0 0 24 24">
//                       <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
//                     </svg>
//                     Facebook
//                   </motion.button>
//                 </div>

//                 {/* Sign Up Link */}
//                 <p className={`text-center mt-8 ${themeClasses.textSecondary}`}>
//                   Don't have an account?{' '}
//                   <button
//                     onClick={() => alert('Sign Up clicked')}
//                     className="text-blue-500 hover:text-blue-600 font-semibold transition-colors"
//                   >
//                     Sign up
//                   </button>
//                 </p>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default SignIn;



// "use client";

// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Eye, EyeOff, Mail, Lock, ArrowRight, CheckCircle, AlertCircle, User, Shield } from 'lucide-react';
// import { useRouter } from 'next/navigation';
// import { signIn, getSession } from 'next-auth/react';
// import { useTheme } from '@/contexts/ThemeContext'; // Global theme

// const SignIn = () => {
//   const { isDarkMode, theme } = useTheme(); // Use global theme
//   const router = useRouter();
  
//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     rememberMe: false
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [isLoading, setIsLoading] = useState(false);
//   const [touched, setTouched] = useState({});

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
    
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
//   };

//   const handleBlur = (field) => {
//     setTouched(prev => ({ ...prev, [field]: true }));
//     validateField(field, formData[field]);
//   };

//   const validateField = (field, value) => {
//     const newErrors = { ...errors };
    
//     switch (field) {
//       case 'email':
//         if (!value) {
//           newErrors.email = 'Email is required';
//         } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
//           newErrors.email = 'Please enter a valid email address';
//         } else {
//           delete newErrors.email;
//         }
//         break;
//       case 'password':
//         if (!value) {
//           newErrors.password = 'Password is required';
//         } else if (value.length < 6) {
//           newErrors.password = 'Password must be at least 6 characters';
//         } else {
//           delete newErrors.password;
//         }
//         break;
//     }
    
//     setErrors(newErrors);
//     return !newErrors[field];
//   };

//   const validateForm = () => {
//     const emailValid = validateField('email', formData.email);
//     const passwordValid = validateField('password', formData.password);
    
//     setTouched({ email: true, password: true });
//     return emailValid && passwordValid;
//   };

//   // NextAuth authentication function
//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!validateForm()) return;
    
//     setIsLoading(true);
//     setErrors({}); // Clear previous errors
    
//     try {
//       console.log('🚀 Attempting login for:', formData.email);
      
//       const result = await signIn('credentials', {
//         email: formData.email,
//         password: formData.password,
//         redirect: false, // Don't auto redirect
//       });

//       console.log('📊 Login result:', result);

//       if (result?.error) {
//         console.log('❌ Login failed:', result.error);
//         setErrors({ 
//           email: result.error,
//           password: result.error
//         });
//         setTouched({ email: true, password: true });
//         return;
//       }

//       if (result?.ok) {
//         console.log('✅ Login successful, redirecting...');
        
//         // Get updated session
//         const session = await getSession();
//         console.log('📋 Session data:', session);
        
//         // Redirect to profile or dashboard
//         router.push('/profile');
//       }

//     } catch (error) {
//       console.error('🚫 Login error:', error);
//       setErrors({ 
//         email: 'Something went wrong. Please try again.',
//         password: 'Something went wrong. Please try again.'
//       });
//       setTouched({ email: true, password: true });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Social login handlers
//   const handleGoogleLogin = async () => {
//     console.log('Google login clicked');
//     // Implement Google OAuth here
//     // After successful login, redirect to profile
//     // router.push('/profile');
//   };

//   const handleFacebookLogin = async () => {
//     console.log('Facebook login clicked');
//     // Implement Facebook OAuth here
//     // After successful login, redirect to profile
//     // router.push('/profile');
//   };

//   const containerVariants = {
//     hidden: { opacity: 0, scale: 0.95 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: { duration: 0.6, staggerChildren: 0.1 }
//     }
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, x: -20 },
//     visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
//   };

//   const imageVariants = {
//     hidden: { opacity: 0, x: 20 },
//     visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2 } }
//   };

//   return (
//     <div 
//       className="min-h-screen flex items-center justify-center p-3 transition-all duration-500"
//       style={{ 
//         background: isDarkMode 
//           ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)'
//           : 'linear-gradient(135deg, #F9FAFB 0%, #FFFFFF 50%, #F3F4F6 100%)'
//       }}
//     >
//       {/* Main Container */}
//       <motion.div
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible"
//         className="w-full max-w-6xl mx-auto"
//       >
//         {/* Card with Side-by-Side Layout */}
//         <div 
//           className="backdrop-blur-xl rounded-3xl shadow-2xl border overflow-hidden transition-all duration-500"
//           style={{ 
//             backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.9)' : 'rgba(255, 255, 255, 0.9)',
//             borderColor: theme.border
//           }}
//         >
//           <div className="flex flex-col lg:flex-row min-h-[700px]">
            
//             {/* Left Side - Image Section */}
//             <motion.div 
//               variants={imageVariants}
//               className="lg:w-1/2 relative overflow-hidden flex items-center justify-center p-8 lg:p-12"
//               style={{
//                 background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`
//               }}
//             >
//               {/* Background Pattern */}
//               <div className="absolute inset-0 opacity-20">
//                 <svg className="w-full h-full" viewBox="0 0 100 100">
//                   <defs>
//                     <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
//                       <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
//                     </pattern>
//                   </defs>
//                   <rect width="100" height="100" fill="url(#grid)" />
//                 </svg>
//               </div>

//               {/* Content */}
//               <div className="relative z-10 text-center text-white max-w-md mx-auto">
//                 <motion.div
//                   animate={{ 
//                     y: [0, -10, 0],
//                     scale: [1, 1.02, 1]
//                   }}
//                   transition={{ 
//                     duration: 6, 
//                     repeat: Infinity,
//                     ease: "easeInOut"
//                   }}
//                   className="mb-8"
//                 >
//                   {/* Logo Placeholder */}
//                   <div className="w-48 h-48 lg:w-64 lg:h-64 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center mb-8 mx-auto border border-white/30 shadow-2xl">
//                     <div className="text-center">
//                       <Shield className="w-16 h-16 lg:w-20 lg:h-20 text-white mb-4 mx-auto" />
//                       <p className="text-lg font-bold mb-2">Motion Pro</p>
//                       <p className="text-sm text-white/80">Productivity App</p>
//                     </div>
//                   </div>
//                 </motion.div>

//                 <motion.h2 
//                   initial={{ opacity: 0, y: 30 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.3 }}
//                   className="text-3xl lg:text-4xl font-bold mb-4"
//                   style={{ fontFamily: '"Playfair Display", serif' }}
//                 >
//                   Welcome Back!
//                 </motion.h2>
//                 <motion.p 
//                   initial={{ opacity: 0, y: 30 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.5 }}
//                   className="text-lg text-white/90 leading-relaxed"
//                   style={{ fontFamily: '"Inter", sans-serif' }}
//                 >
//                   Sign in to your account and continue your productivity journey with our powerful tools.
//                 </motion.p>

//                 {/* Database Authentication Info */}
//                 <motion.div
//                   initial={{ opacity: 0, y: 30 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.7 }}
//                   className="mt-8 p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20"
//                 >
//                   <p className="text-sm font-semibold mb-2">Secure Database Authentication:</p>
//                   <p className="text-xs text-white/80">Create account to get started</p>
//                   <p className="text-xs text-white/80">Your data is encrypted & protected</p>
//                 </motion.div>

//                 {/* Floating Elements */}
//                 <motion.div
//                   animate={{ 
//                     x: [0, 25, 0],
//                     y: [0, -20, 0],
//                     rotate: [0, 10, 0]
//                   }}
//                   transition={{ 
//                     duration: 8, 
//                     repeat: Infinity,
//                     ease: "easeInOut"
//                   }}
//                   className="absolute top-8 right-8 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center"
//                 >
//                   <CheckCircle className="w-6 h-6 text-white" />
//                 </motion.div>

//                 <motion.div
//                   animate={{ 
//                     x: [0, -20, 0],
//                     y: [0, 20, 0],
//                     rotate: [0, -8, 0]
//                   }}
//                   transition={{ 
//                     duration: 10, 
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                     delay: 2
//                   }}
//                   className="absolute bottom-8 left-8 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
//                 >
//                   <User className="w-5 h-5 text-white" />
//                 </motion.div>
//               </div>
//             </motion.div>

//             {/* Right Side - Form Section */}
//             <motion.div 
//               variants={itemVariants}
//               className="lg:w-1/2 p-8 lg:p-12 flex items-center justify-center"
//             >
//               <div className="w-full max-w-md mx-auto">
//                 {/* Header */}
//                 <div className="text-center mb-8">
//                   <h1 
//                     className="text-3xl lg:text-4xl font-bold mb-3"
//                     style={{ 
//                       color: theme.textMain,
//                       fontFamily: '"Playfair Display", serif'
//                     }}
//                   >
//                     Sign In
//                   </h1>
//                   <p 
//                     className="text-lg"
//                     style={{ 
//                       color: theme.textSecondary,
//                       fontFamily: '"Inter", sans-serif'
//                     }}
//                   >
//                     Welcome back! Please enter your details.
//                   </p>
//                 </div>

//                 {/* Form */}
//                 <form onSubmit={handleSubmit} className="space-y-6">
//                   {/* Email Field */}
//                   <div>
//                     <label 
//                       className="block text-sm font-medium mb-2"
//                       style={{ 
//                         color: theme.textMain,
//                         fontFamily: '"Inter", sans-serif'
//                       }}
//                     >
//                       Email Address
//                     </label>
//                     <div className="relative">
//                       <Mail 
//                         className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5"
//                         style={{ color: theme.textSecondary }}
//                       />
//                       <input
//                         type="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleInputChange}
//                         onBlur={() => handleBlur('email')}
//                         className="w-full pl-12 pr-4 py-4 border rounded-2xl focus:outline-none focus:ring-2 transition-all duration-300 text-lg"
//                         style={{
//                           backgroundColor: theme.surface,
//                           borderColor: errors.email && touched.email ? '#EF4444' : theme.border,
//                           color: theme.textMain,
//                           '--tw-ring-color': errors.email && touched.email ? 'rgba(239, 68, 68, 0.2)' : `${theme.primary}20`
//                         }}
//                         placeholder="Enter your email"
//                       />
//                       {!errors.email && formData.email && touched.email && (
//                         <CheckCircle className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
//                       )}
//                     </div>
//                     <AnimatePresence>
//                       {errors.email && touched.email && (
//                         <motion.div
//                           initial={{ opacity: 0, y: -10, height: 0 }}
//                           animate={{ opacity: 1, y: 0, height: 'auto' }}
//                           exit={{ opacity: 0, y: -10, height: 0 }}
//                           className="flex items-center gap-2 mt-2 text-red-500 text-sm"
//                         >
//                           <AlertCircle className="w-4 h-4" />
//                           {errors.email}
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </div>

//                   {/* Password Field */}
//                   <div>
//                     <label 
//                       className="block text-sm font-medium mb-2"
//                       style={{ 
//                         color: theme.textMain,
//                         fontFamily: '"Inter", sans-serif'
//                       }}
//                     >
//                       Password
//                     </label>
//                     <div className="relative">
//                       <Lock 
//                         className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5"
//                         style={{ color: theme.textSecondary }}
//                       />
//                       <input
//                         type={showPassword ? 'text' : 'password'}
//                         name="password"
//                         value={formData.password}
//                         onChange={handleInputChange}
//                         onBlur={() => handleBlur('password')}
//                         className="w-full pl-12 pr-14 py-4 border rounded-2xl focus:outline-none focus:ring-2 transition-all duration-300 text-lg"
//                         style={{
//                           backgroundColor: theme.surface,
//                           borderColor: errors.password && touched.password ? '#EF4444' : theme.border,
//                           color: theme.textMain,
//                           '--tw-ring-color': errors.password && touched.password ? 'rgba(239, 68, 68, 0.2)' : `${theme.primary}20`
//                         }}
//                         placeholder="Enter your password"
//                       />
//                       <motion.button
//                         type="button"
//                         whileHover={{ scale: 1.1 }}
//                         whileTap={{ scale: 0.9 }}
//                         onClick={() => setShowPassword(!showPassword)}
//                         className="absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors"
//                         style={{ color: theme.textSecondary }}
//                       >
//                         {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                       </motion.button>
//                     </div>
//                     <AnimatePresence>
//                       {errors.password && touched.password && (
//                         <motion.div
//                           initial={{ opacity: 0, y: -10, height: 0 }}
//                           animate={{ opacity: 1, y: 0, height: 'auto' }}
//                           exit={{ opacity: 0, y: -10, height: 0 }}
//                           className="flex items-center gap-2 mt-2 text-red-500 text-sm"
//                         >
//                           <AlertCircle className="w-4 h-4" />
//                           {errors.password}
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </div>

//                   {/* Remember Me & Forgot Password */}
//                   <div className="flex items-center justify-between">
//                     <label className="flex items-center cursor-pointer">
//                       <input
//                         type="checkbox"
//                         name="rememberMe"
//                         checked={formData.rememberMe}
//                         onChange={handleInputChange}
//                         className="sr-only"
//                       />
//                       <div 
//                         className={`w-5 h-5 rounded-md border-2 mr-3 flex items-center justify-center transition-all duration-200 ${
//                           formData.rememberMe 
//                             ? 'border-blue-500' 
//                             : ''
//                         }`}
//                         style={{
//                           backgroundColor: formData.rememberMe ? theme.primary : 'transparent',
//                           borderColor: formData.rememberMe ? theme.primary : theme.border
//                         }}
//                       >
//                         {formData.rememberMe && (
//                           <motion.div
//                             initial={{ scale: 0 }}
//                             animate={{ scale: 1 }}
//                             transition={{ type: "spring", stiffness: 300 }}
//                           >
//                             <CheckCircle className="w-3 h-3 text-white" />
//                           </motion.div>
//                         )}
//                       </div>
//                       <span 
//                         className="text-sm"
//                         style={{ 
//                           color: theme.textSecondary,
//                           fontFamily: '"Inter", sans-serif'
//                         }}
//                       >
//                         Remember me
//                       </span>
//                     </label>
//                     <button
//                       type="button"
//                       className="text-sm font-medium transition-colors"
//                       style={{ color: theme.primary }}
//                       onClick={() => alert('Forgot Password clicked')}
//                     >
//                       Forgot password?
//                     </button>
//                   </div>

//                   {/* Submit Button */}
//                   <motion.button
//                     type="submit"
//                     disabled={isLoading}
//                     whileHover={{ scale: 1.02 }}
//                     whileTap={{ scale: 0.98 }}
//                     className="w-full text-white py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
//                     style={{
//                       background: `linear-gradient(to right, ${theme.primary}, ${theme.accent})`,
//                       fontFamily: '"Inter", sans-serif'
//                     }}
//                   >
//                     {isLoading ? (
//                       <motion.div
//                         animate={{ rotate: 360 }}
//                         transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
//                         className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
//                       />
//                     ) : (
//                       <>
//                         Sign In
//                         <ArrowRight className="w-5 h-5" />
//                       </>
//                     )}
//                   </motion.button>
//                 </form>

//                 {/* Divider */}
//                 <div className="my-8">
//                   <div className="relative">
//                     <div className="absolute inset-0 flex items-center">
//                       <div 
//                         className="w-full border-t"
//                         style={{ borderColor: theme.border }}
//                       ></div>
//                     </div>
//                     <div className="relative flex justify-center text-sm">
//                       <span 
//                         className="px-4"
//                         style={{ 
//                           backgroundColor: theme.surface,
//                           color: theme.textSecondary,
//                           fontFamily: '"Inter", sans-serif'
//                         }}
//                       >
//                         Or continue with
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Social Login */}
//                 <div className="grid grid-cols-2 gap-4">
//                   <motion.button
//                     whileHover={{ scale: 1.02 }}
//                     whileTap={{ scale: 0.98 }}
//                     onClick={handleGoogleLogin}
//                     className="flex items-center justify-center px-4 py-3 border rounded-xl transition-all duration-300"
//                     style={{
//                       backgroundColor: theme.surface,
//                       borderColor: theme.border,
//                       color: theme.textMain
//                     }}
//                   >
//                     <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
//                       <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
//                       <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
//                       <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
//                       <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
//                     </svg>
//                     Google
//                   </motion.button>

//                   <motion.button
//                     whileHover={{ scale: 1.02 }}
//                     whileTap={{ scale: 0.98 }}
//                     onClick={handleFacebookLogin}
//                     className="flex items-center justify-center px-4 py-3 border rounded-xl transition-all duration-300"
//                     style={{
//                       backgroundColor: theme.surface,
//                       borderColor: theme.border,
//                       color: theme.textMain
//                     }}
//                   >
//                     <svg className="w-5 h-5 mr-2" fill="#1877F2" viewBox="0 0 24 24">
//                       <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
//                     </svg>
//                     Facebook
//                   </motion.button>
//                 </div>

//                 {/* Sign Up Link */}
//                 <p 
//                   className="text-center mt-8"
//                   style={{ 
//                     color: theme.textSecondary,
//                     fontFamily: '"Inter", sans-serif'
//                   }}
//                 >
//                   Don't have an account?{' '}
//                   <button
//                     onClick={() => router.push('/signup')}
//                     className="font-semibold transition-colors"
//                     style={{ color: theme.primary }}
//                   >
//                     Sign up
//                   </button>
//                 </p>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default SignIn;



'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, ArrowRight, CheckCircle, AlertCircle, User, Shield } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { signIn, useSession } from 'next-auth/react';
import { useTheme } from '@/contexts/ThemeContext';

const SignIn = () => {
  // Debug log to track when component renders
  console.log('🔍 SignIn component rendering - Path:', typeof window !== 'undefined' ? window.location.pathname : 'server-side');
  
  const { isDarkMode, theme } = useTheme();
  const router = useRouter();
  const { data: session, status } = useSession();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [touched, setTouched] = useState({});

  // Redirect if already logged in - ONLY on signin page
  useEffect(() => {
    console.log('SignIn useEffect - Session status:', status);
    console.log('SignIn useEffect - Session data:', session);
    console.log('SignIn useEffect - Current pathname:', typeof window !== 'undefined' ? window.location.pathname : 'server-side');
    
    // Only redirect if we're actually on the signin page
    if (status === 'authenticated' && session && typeof window !== 'undefined' && window.location.pathname === '/signin') {
      console.log('User already logged in on signin page, redirecting to dashboard...');
      router.push('/dashboard');
    }
  }, [session, status, router]);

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
    validateField(field, formData[field]);
  };

  const validateField = (field, value) => {
    const newErrors = { ...errors };
    
    switch (field) {
      case 'email':
        if (!value) {
          newErrors.email = 'Email is required';
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
          newErrors.email = 'Please enter a valid email address';
        } else {
          delete newErrors.email;
        }
        break;
      case 'password':
        if (!value) {
          newErrors.password = 'Password is required';
        } else if (value.length < 6) {
          newErrors.password = 'Password must be at least 6 characters';
        } else {
          delete newErrors.password;
        }
        break;
    }
    
    setErrors(newErrors);
    return !newErrors[field];
  };

  const validateForm = () => {
    const emailValid = validateField('email', formData.email);
    const passwordValid = validateField('password', formData.password);
    
    setTouched({ email: true, password: true });
    return emailValid && passwordValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    setErrors({});
    
    try {
      console.log('Attempting login with:', formData.email);
      
      const result = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false
      });
      
      console.log('SignIn result:', result);
      
      if (result?.error) {
        console.log('Login failed with error:', result.error);
        setErrors({
          email: result.error,
          password: result.error
        });
        setTouched({ email: true, password: true });
      } else if (result?.ok) {
        console.log('Login successful! Redirecting...');
        
        // Wait a bit for session to update, then redirect
        setTimeout(() => {
          console.log('Executing redirect to dashboard');
          router.push('/dashboard');
        }, 100);
      }
      
    } catch (error) {
      console.error('Login error:', error);
      setErrors({
        email: 'Something went wrong. Please try again.',
        password: 'Something went wrong. Please try again.'
      });
      setTouched({ email: true, password: true });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signIn('google', { callbackUrl: '/dashboard' });
    } catch (error) {
      console.error('Google login error:', error);
    }
  };

  const handleFacebookLogin = async () => {
    try {
      await signIn('facebook', { callbackUrl: '/dashboard' });
    } catch (error) {
      console.error('Facebook login error:', error);
    }
  };

  // Don't render if already authenticated
  if (status === 'authenticated') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  const imageVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2 } }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-3 transition-all duration-500"
      style={{ 
        background: isDarkMode 
          ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)'
          : 'linear-gradient(135deg, #F9FAFB 0%, #FFFFFF 50%, #F3F4F6 100%)'
      }}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-6xl mx-auto"
      >
        <div 
          className="backdrop-blur-xl rounded-3xl shadow-2xl border overflow-hidden transition-all duration-500"
          style={{ 
            backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.9)' : 'rgba(255, 255, 255, 0.9)',
            borderColor: theme.border
          }}
        >
          <div className="flex flex-col lg:flex-row min-h-[700px]">
            
            {/* Left Side - Image Section */}
            <motion.div 
              variants={imageVariants}
              className="lg:w-1/2 relative overflow-hidden flex items-center justify-center p-8 lg:p-12"
              style={{
                background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`
              }}
            >
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <defs>
                    <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                      <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100" height="100" fill="url(#grid)" />
                </svg>
              </div>

              <div className="relative z-10 text-center text-white max-w-md mx-auto">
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
                  <div className="w-48 h-48 lg:w-64 lg:h-64 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center mb-8 mx-auto border border-white/30 shadow-2xl">
                    <div className="text-center">
                      <Shield className="w-16 h-16 lg:w-20 lg:h-20 text-white mb-4 mx-auto" />
                      <p className="text-lg font-bold mb-2">ECO sync</p>
                      <p className="text-sm text-white/80">Productivity App</p>
                    </div>
                  </div>
                </motion.div>

                <motion.h2 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl lg:text-4xl font-bold mb-4"
                >
                  Welcome Back!
                </motion.h2>
                
                <motion.p 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-lg text-white/90 leading-relaxed"
                >
                  Sign in to your account and manage your tasks efficiently.
                </motion.p>

                {/* Test Credentials */}
              
              </div>
            </motion.div>

            {/* Right Side - Form Section */}
            <motion.div 
              variants={itemVariants}
              className="lg:w-1/2 p-8 lg:p-12 flex items-center justify-center"
            >
              <div className="w-full max-w-md mx-auto">
                <div className="text-center mb-8">
                  <h1 
                    className="text-3xl lg:text-4xl font-bold mb-3"
                    style={{ color: theme.textMain }}
                  >
                    Sign In
                  </h1>
                  <p 
                    className="text-lg"
                    style={{ color: theme.textSecondary }}
                  >
                    Welcome back! Please enter your details.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Email Field */}
                  <div>
                    <label 
                      className="block text-sm font-medium mb-2"
                      style={{ color: theme.textMain }}
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail 
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5"
                        style={{ color: theme.textSecondary }}
                      />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onBlur={() => handleBlur('email')}
                        className="w-full pl-12 pr-4 py-4 border rounded-2xl focus:outline-none focus:ring-2 transition-all duration-300 text-lg"
                        style={{
                          backgroundColor: theme.surface,
                          borderColor: errors.email && touched.email ? '#EF4444' : theme.border,
                          color: theme.textMain
                        }}
                        placeholder="Enter your email"
                      />
                      {!errors.email && formData.email && touched.email && (
                        <CheckCircle className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
                      )}
                    </div>
                    <AnimatePresence>
                      {errors.email && touched.email && (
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

                  {/* Password Field */}
                  <div>
                    <label 
                      className="block text-sm font-medium mb-2"
                      style={{ color: theme.textMain }}
                    >
                      Password
                    </label>
                    <div className="relative">
                      <Lock 
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5"
                        style={{ color: theme.textSecondary }}
                      />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        onBlur={() => handleBlur('password')}
                        className="w-full pl-12 pr-14 py-4 border rounded-2xl focus:outline-none focus:ring-2 transition-all duration-300 text-lg"
                        style={{
                          backgroundColor: theme.surface,
                          borderColor: errors.password && touched.password ? '#EF4444' : theme.border,
                          color: theme.textMain
                        }}
                        placeholder="Enter your password"
                      />
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors"
                        style={{ color: theme.textSecondary }}
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </motion.button>
                    </div>
                    <AnimatePresence>
                      {errors.password && touched.password && (
                        <motion.div
                          initial={{ opacity: 0, y: -10, height: 0 }}
                          animate={{ opacity: 1, y: 0, height: 'auto' }}
                          exit={{ opacity: 0, y: -10, height: 0 }}
                          className="flex items-center gap-2 mt-2 text-red-500 text-sm"
                        >
                          <AlertCircle className="w-4 h-4" />
                          {errors.password}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="rememberMe"
                        checked={formData.rememberMe}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <div 
                        className={`w-5 h-5 rounded-md border-2 mr-3 flex items-center justify-center transition-all duration-200 ${
                          formData.rememberMe ? 'border-blue-500' : ''
                        }`}
                        style={{
                          backgroundColor: formData.rememberMe ? theme.primary : 'transparent',
                          borderColor: formData.rememberMe ? theme.primary : theme.border
                        }}
                      >
                        {formData.rememberMe && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <CheckCircle className="w-3 h-3 text-white" />
                          </motion.div>
                        )}
                      </div>
                      <span 
                        className="text-sm"
                        style={{ color: theme.textSecondary }}
                      >
                        Remember me
                      </span>
                    </label>
                    <button
                      type="button"
                      className="text-sm font-medium transition-colors"
                      style={{ color: theme.primary }}
                      onClick={() => alert('Forgot Password clicked')}
                    >
                      Forgot password?
                    </button>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full text-white py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                    style={{
                      background: `linear-gradient(to right, ${theme.primary}, ${theme.accent})`
                    }}
                  >
                    {isLoading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      <>
                        Sign In
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </motion.button>
                </form>

                {/* Divider */}
                <div className="my-8">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div 
                        className="w-full border-t"
                        style={{ borderColor: theme.border }}
                      ></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span 
                        className="px-4"
                        style={{ 
                          backgroundColor: theme.surface,
                          color: theme.textSecondary
                        }}
                      >
                        Or continue with
                      </span>
                    </div>
                  </div>
                </div>

                {/* Social Login */}
                <div className="grid grid-cols-2 gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleGoogleLogin}
                    className="flex items-center justify-center px-4 py-3 border rounded-xl transition-all duration-300"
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
                    onClick={handleFacebookLogin}
                    className="flex items-center justify-center px-4 py-3 border rounded-xl transition-all duration-300"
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
                </div>

                {/* Sign Up Link */}
                <p 
                  className="text-center mt-8"
                  style={{ color: theme.textSecondary }}
                >
                  Don't have an account?{' '}
                  <button
                    onClick={() => router.push('/signup')}
                    className="font-semibold transition-colors"
                    style={{ color: theme.primary }}
                  >
                    Sign up
                  </button>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SignIn;