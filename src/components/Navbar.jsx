// "use client";

// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Sun, Moon, Menu, X, Sparkles } from 'lucide-react';
// import Link from 'next/link';  // ✅ Next.js Link

// const Navbar = () => {
//   const [isDarkMode, setIsDarkMode] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const toggleTheme = () => setIsDarkMode(!isDarkMode);
//   const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

//   const themeClasses = {
//     background: isDarkMode 
//       ? 'bg-slate-800/90 border-slate-600/30' 
//       : 'bg-white/95 border-gray-300/50',
//     text: isDarkMode ? '#F9FAFB' : '#111827',
//     logo: isDarkMode ? 'text-indigo-400' : 'text-indigo-600',
//     link: isDarkMode 
//       ? 'text-slate-300 hover:text-indigo-400' 
//       : 'text-slate-700 hover:text-indigo-600',
//   };

//   const navVariants = {
//     hidden: { y: -100, opacity: 0 },
//     visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
//   };

//   const linkVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
//     hover: { scale: 1.05, transition: { duration: 0.2 } }
//   };

//   const navItems = [
//     { name: "Features", path: "/features" },
//     { name: "Download", path: "/download" },
//     { name: "Premium", path: "/premium" },
//     { name: "Resources", path: "/resources" },
//     { name: "Sign In", path: "/signin" },
//   ];

//   return (
//     <>
//       <motion.nav 
//         variants={navVariants}
//         initial="hidden"
//         animate="visible"
//         className={`fixed top-0 left-0 w-full ${themeClasses.background} backdrop-blur-xl shadow-xl border-b z-50 transition-all duration-500`}
//       >
//         <div className="flex items-center justify-between px-6 lg:px-10 py-4 max-w-[1400px] mx-auto">
          
//           {/* ✅ Logo */}
//           {/* <div className="flex items-center gap-6">
//             <Link href="/" className="flex items-center gap-3">
//               <motion.div 
//                 whileHover={{ scale: 1.05 }}
//                 transition={{ duration: 0.2 }}
//                 className="flex items-center gap-3"
//               >
//                 <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
//                   <span className="text-white font-bold text-lg">M</span>
//                 </div>
//                 <span 
//                   className={`font-bold text-2xl ${themeClasses.logo}`}
//                 >
//                   Motion
//                   <span className="text-xs ml-1 px-2 py-0.5 text-white rounded-full font-normal bg-gradient-to-r from-indigo-500 to-cyan-400">
//                     Pro
//                   </span>
//                 </span>
//               </motion.div>
//             </Link>
//           </div> */}
//                     {/* ✅ Logo */}
//                     <div className="flex items-center gap-6">
//             <Link href="/" className="flex items-center gap-3">
//               <motion.div 
//                 whileHover={{ scale: 1.05 }}
//                 transition={{ duration: 0.2 }}
//                 className="flex items-center gap-3"
//               >
//                 {/* Inline SVG Logo */}
//                 <svg
//                   width="160"
//                   height="50"
//                   viewBox="0 0 300 100"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-10"
//                 >
//                   {/* Icon */}
//                   <rect x="10" y="20" width="35" height="30" rx="5" fill="url(#grad)" />
//                   <rect x="50" y="20" width="35" height="30" rx="5" fill="url(#grad)" />
//                   <rect x="10" y="60" width="35" height="30" rx="5" fill="url(#grad)" />
//                   <rect x="50" y="60" width="35" height="30" rx="5" fill="url(#grad)" />

//                   {/* Text */}
//                   <text
//                     x="100"
//                     y="70"
//                     fontFamily="Inter, sans-serif"
//                     fontSize="45"
//                     fontWeight="700"
//                     fill="currentColor"
//                     className={themeClasses.logo}
//                   >
//                     EcoSync
//                   </text>

//                   {/* Gradient */}
//                   <defs>
//                     <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
//                       <stop offset="0%" stopColor="#29ac7cff" />
//                       <stop offset="100%" stopColor="#032f21ff" />
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </motion.div>
//             </Link>
//           </div>


//           {/* ✅ Desktop Nav Links */}
//           <div className="hidden lg:flex items-center gap-8">
//             <ul className="flex gap-8 font-medium">
//               {navItems.map((item, index) => (
//                 <motion.li
//                   key={item.name}
//                   variants={linkVariants}
//                   initial="hidden"
//                   animate="visible"
//                   whileHover="hover"
//                   transition={{ delay: index * 0.1 }}
//                 >
//                   <Link 
//                     href={item.path}
//                     className={`${themeClasses.link} transition-all duration-300`}
//                   >
//                     {item.name}
//                   </Link>
//                 </motion.li>
//               ))}
//             </ul>

//             {/* ✅ Sign Up Button */}
//             <Link href="/signup">
//               <motion.button 
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="relative px-7 py-3 rounded-full font-semibold transition-all duration-300 text-white bg-gradient-to-r from-indigo-600 to-teal-500 shadow-lg"
//               >
//                 <span className="flex items-center gap-2">
//                   <Sparkles className="w-4 h-4" />
//                   Sign Up for Free
//                 </span>
//               </motion.button>
//             </Link>

//             {/* ✅ Enhanced Theme Toggle - Like Image */}
//             <div className="flex items-center gap-3">
//               <span 
//                 className={`text-sm font-semibold transition-all duration-300 ${
//                   !isDarkMode ? 'opacity-100' : 'opacity-50'
//                 }`}
//                 style={{ 
//                   color: themeClasses.text,
//                   fontFamily: '"Inter", sans-serif'
//                 }}
//               >
//                 Light
//               </span>
              
//               <motion.button
//                 onClick={toggleTheme}
//                 className="relative w-16 h-8 rounded-full transition-all duration-500 shadow-lg"
//                 style={{
//                   backgroundColor: isDarkMode ? '#374151' : '#60A5FA',
//                 }}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 {/* Toggle Circle */}
//                 <motion.div
//                   className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center"
//                   animate={{
//                     x: isDarkMode ? 32 : 4,
//                   }}
//                   transition={{
//                     type: "spring",
//                     stiffness: 500,
//                     damping: 30
//                   }}
//                 >
//                   {/* Sun/Moon Icon inside circle */}
//                   <motion.div
//                     animate={{ rotate: isDarkMode ? 180 : 0 }}
//                     transition={{ duration: 0.3 }}
//                   >
//                     {isDarkMode ? (
//                       <Moon className="w-3 h-3 text-gray-600" />
//                     ) : (
//                       <Sun className="w-3 h-3 text-yellow-500" />
//                     )}
//                   </motion.div>
//                 </motion.div>

//                 {/* Optional: Small dots for decoration */}
//                 <div className="absolute top-3 left-3 w-1 h-1 bg-white/30 rounded-full" />
//                 <div className="absolute top-2 right-4 w-0.5 h-0.5 bg-white/20 rounded-full" />
//               </motion.button>
              
//               <span 
//                 className={`text-sm font-semibold transition-all duration-300 ${
//                   isDarkMode ? 'opacity-100' : 'opacity-50'
//                 }`}
//                 style={{ 
//                   color: themeClasses.text,
//                   fontFamily: '"Inter", sans-serif'
//                 }}
//               >
//                 Dark
//               </span>
//             </div>
//           </div>

//           {/* ✅ Mobile Menu Button */}
//           <div className="flex lg:hidden items-center gap-3">
//             {/* Mobile Theme Toggle */}
//             <motion.button
//               onClick={toggleTheme}
//               className="relative w-12 h-6 rounded-full transition-all duration-500"
//               style={{
//                 backgroundColor: isDarkMode ? '#374151' : '#60A5FA',
//               }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <motion.div
//                 className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md flex items-center justify-center"
//                 animate={{
//                   x: isDarkMode ? 24 : 2,
//                 }}
//                 transition={{
//                   type: "spring",
//                   stiffness: 500,
//                   damping: 30
//                 }}
//               >
//                 {isDarkMode ? (
//                   <Moon className="w-2.5 h-2.5 text-gray-600" />
//                 ) : (
//                   <Sun className="w-2.5 h-2.5 text-yellow-500" />
//                 )}
//               </motion.div>
//             </motion.button>

//             <motion.button
//               onClick={toggleMobileMenu}
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.9 }}
//               className="p-2 rounded-xl"
//               style={{ color: themeClasses.text }}
//             >
//               <AnimatePresence mode="wait">
//                 {isMobileMenuOpen ? (
//                   <motion.div
//                     key="close"
//                     initial={{ rotate: -90, opacity: 0 }}
//                     animate={{ rotate: 0, opacity: 1 }}
//                     exit={{ rotate: 90, opacity: 0 }}
//                     transition={{ duration: 0.2 }}
//                   >
//                     <X className="w-6 h-6" />
//                   </motion.div>
//                 ) : (
//                   <motion.div
//                     key="menu"
//                     initial={{ rotate: 90, opacity: 0 }}
//                     animate={{ rotate: 0, opacity: 1 }}
//                     exit={{ rotate: -90, opacity: 0 }}
//                     transition={{ duration: 0.2 }}
//                   >
//                     <Menu className="w-6 h-6" />
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </motion.button>
//           </div>
//         </div>

//         {/* ✅ Mobile Menu */}
//         <AnimatePresence>
//           {isMobileMenuOpen && (
//             <motion.div
//               initial={{ opacity: 0, y: -20, scale: 0.95 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               exit={{ opacity: 0, y: -20, scale: 0.95 }}
//               transition={{ duration: 0.3 }}
//               className={`lg:hidden ${themeClasses.background} backdrop-blur-xl border-t shadow-xl`}
//             >
//               <div className="px-6 py-6 space-y-6">
//                 <div className="space-y-4">
//                   {navItems.map((item, index) => (
//                     <motion.div
//                       key={item.name}
//                       initial={{ opacity: 0, x: -20 }}
//                       animate={{ opacity: 1, x: 0 }}
//                       transition={{ delay: index * 0.1 }}
//                     >
//                       <Link 
//                         href={item.path}
//                         onClick={toggleMobileMenu}
//                         className={`block py-3 ${themeClasses.link} font-medium transition-colors duration-300 text-base`}
//                       >
//                         {item.name}
//                       </Link>
//                     </motion.div>
//                   ))}
//                 </div>

//                 <motion.div 
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 0.5 }}
//                   className="flex flex-col gap-3 pt-4 border-t"
//                   style={{ borderColor: isDarkMode ? '#374151' : '#E5E7EB' }}
//                 >
//                   <Link href="/signup" onClick={toggleMobileMenu}>
//                     <motion.button 
//                       whileHover={{ scale: 1.02 }} 
//                       whileTap={{ scale: 0.98 }} 
//                       className="w-full py-3.5 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-white bg-gradient-to-r from-indigo-600 to-teal-500"
//                     >
//                       <Sparkles className="w-4 h-4" />
//                       Sign Up for Free
//                     </motion.button>
//                   </Link>
//                 </motion.div>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.nav>

//       <div className="h-20"></div>
//     </>
//   );
// };

// export default Navbar;

"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, Sparkles, Cloud } from 'lucide-react';
import Link from 'next/link';  // ✅ Next.js Link

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const themeClasses = {
    background: isDarkMode 
      ? 'bg-slate-900/95 border-slate-700/30' 
      : 'bg-sky-50/95 border-gray-300/50',
    text: isDarkMode ? '#F9FAFB' : '#111827',
    logo: isDarkMode ? 'text-indigo-400' : 'text-indigo-600',
    link: isDarkMode 
      ? 'text-slate-300 hover:text-indigo-400' 
      : 'text-slate-700 hover:text-indigo-600',
  };

  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const linkVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    hover: { scale: 1.05, transition: { duration: 0.2 } }
  };

  const navItems = [
    { name: "Features", path: "/features" },
    { name: "Download", path: "/download" },
    { name: "Premium", path: "/premium" },
    { name: "Resources", path: "/resources" },
    { name: "Sign In", path: "/signin" },
  ];

  return (
    <>
     

      {/* 🌐 Navbar */}
      <motion.nav 
        variants={navVariants}
        initial="hidden"
        animate="visible"
        className={`fixed top-0 left-0 w-full ${themeClasses.background} backdrop-blur-xl  z-50 transition-all duration-500`}
      >
        <div className="flex items-center justify-between  py-5 max-w-[1500px] mx-auto">
          
          {/* ✅ Logo */}
         <div className="flex items-center gap-6">
  <Link href="/" className="flex items-center gap-3">
    <motion.div 
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-3"
    >
      <svg
        width="160"
        height="50"
        viewBox="0 0 300 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10"
      >
        {/* Blocks */}
        <rect x="10" y="20" width="35" height="30" rx="5" fill="url(#grad)" />
        <rect x="50" y="20" width="35" height="30" rx="5" fill="url(#grad)" />
        <rect x="10" y="60" width="35" height="30" rx="5" fill="url(#grad)" />
        <rect x="50" y="60" width="35" height="30" rx="5" fill="url(#grad)" />

        {/* Logo Text */}
        <text
          x="100"
          y="70"
          fontFamily="Inter, sans-serif"
          fontSize="45"
          fontWeight="700"
          fill="currentColor"
          className={`transition-colors duration-300 ${
            isDarkMode ? "text-white" : "text-gray-900"
          }`}
        >
          EcoSync
        </text>

        {/* Gradient for blocks */}
        <defs>
          <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#29ac7cff" />
            <stop offset="100%" stopColor="#032f21ff" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  </Link>
</div>


          {/* ✅ Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex gap-8 font-medium">
              {navItems.map((item, index) => (
                <motion.li
                  key={item.name}
                  variants={linkVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  transition={{ delay: index * 0.1 }}
                >
                  <Link 
                    href={item.path}
                    className={`${themeClasses.link} transition-all duration-300`}
                  >
                    {item.name}
                  </Link>
                </motion.li>
              ))}
            </ul>

            {/* ✅ Sign Up Button */}
            <Link href="/signup">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-2 py-2 rounded-full font-semibold transition-all duration- text-white bg-gradient-to-r from-indigo-500 to-teal-400 shadow-lg"
              >
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Sign Up For Free
                </span>
              </motion.button>
            </Link>

            {/* 🌗 Theme Toggle */}
            <div className="flex items-center ">
              <span className={`text-sm font-semibold ${!isDarkMode ? 'opacity-100' : 'opacity-50'}`} style={{ color: themeClasses.text }}></span>
              
              <motion.button
                onClick={toggleTheme}
                className="relative w-16 h-8 rounded-full transition-all duration-500 shadow-2xl"
                style={{ backgroundColor: isDarkMode ? '#1e293b' : '#60A5FA' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center"
                  animate={{ x: isDarkMode ? 32 : 4 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  {isDarkMode ? <Moon className="w-3 h-3 text-gray-600" /> : <Sun className="w-3 h-3 text-yellow-500" />}
                </motion.div>
              </motion.button>
              
              <span className={`text-sm font-semibold ${isDarkMode ? 'opacity-100' : 'opacity-50'}`} style={{ color: themeClasses.text }}></span>
            </div>
          </div>

          {/* ✅ Mobile Menu Button */}
          <div className="flex lg:hidden items-center ">
            {/* Mobile Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              className="relative w-12 h-6 rounded-full transition-all duration-500"
              style={{ backgroundColor: isDarkMode ? '#1e293b' : '#60A5FA' }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md flex items-center justify-center"
                animate={{ x: isDarkMode ? 24 : 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                {isDarkMode ? <Moon className="w-2.5 h-2.5 text-gray-600" /> : <Sun className="w-2.5 h-2.5 text-yellow-500" />}
              </motion.div>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <motion.button
              onClick={toggleMobileMenu}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-xl"
              style={{ color: themeClasses.text }}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      <div className="h-20"></div>
    </>
  );
};

export default Navbar;
