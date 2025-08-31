// import React, { useState, useEffect, useRef } from "react";
// import { motion } from "framer-motion";
// import Draggable from "react-draggable";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";

// const fadeInUp = {
//   hidden: { opacity: 0, y: 50 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
// };



// // Calendar Images
// const calendarImages = [
//   { id: "monthly", src: "../feacture/feature6.png", label: "Monthly" },
//   { id: "weekly", src: "../feacture/feature8.png", label: "Weekly" },
//   { id: "agenda", src: "../feacture/feature7.png", label: "Agenda" },
//   { id: "multi-day", src: "../feacture/feature8.png", label: "Multi-Day" },
//   { id: "multi-week", src: "../feacture/feature9.png", label: "Multi-Week" },
// ];

// const Features = () => {
//   const [currentFeature, setCurrentFeature] = useState(0);
//   const [displayText, setDisplayText] = useState("");
//   const [isDeleting, setIsDeleting] = useState(false);
//   const [charIndex, setCharIndex] = useState(0);

//   const features = ["Features", "Productivity", "Efficiency"];

//   useEffect(() => {
//     const currentWord = features[currentFeature];
//     const timer = setTimeout(() => {
//       if (!isDeleting) {
//         if (charIndex < currentWord.length) {
//           setDisplayText((prev) => prev + currentWord[charIndex]);
//           setCharIndex((prev) => prev + 1);
//         } else {
//           setTimeout(() => setIsDeleting(true), 2000);
//         }
//       } else {
//         if (charIndex > 0) {
//           setDisplayText((prev) => prev.slice(0, -1));
//           setCharIndex((prev) => prev - 1);
//         } else {
//           setIsDeleting(false);
//           setCurrentFeature((prev) => (prev + 1) % features.length);
//         }
//       }
//     }, isDeleting ? 100 : 150);
//     return () => clearTimeout(timer);
//   }, [charIndex, isDeleting, currentFeature, features]);

//   // refs for draggable images
//   const nodeRef1 = useRef(null);
//   const nodeRef2 = useRef(null);
//   const nodeRef3 = useRef(null);

//   // Calendar state
//   const [activeTab, setActiveTab] = useState("monthly");
//   const [swiperRef, setSwiperRef] = useState(null);

//   const handleTabClick = (id, index) => {
//     setActiveTab(id);
//     swiperRef.slideTo(index);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      

//       {/* Hero Section */}
//       <section className="w-full py-12 bg-gradient-to-r from-blue-50 to-rose-50">
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="flex flex-col items-center justify-center text-center px-6 relative overflow-hidden"
//           style={{ width: "100%", height: "550px" }}
//         >
//           <div className="relative z-10 max-w-5xl mx-auto space-y-6">
//             <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
//               <span className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text text-transparent">
//                 Boost Your Productivity
//               </span>
//             </h1>
//             <h2 className="flex items-center justify-center gap-4 text-3xl md:text-5xl lg:text-6xl font-bold">
//               <span className="text-slate-700">with</span>
//               <span className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-3xl bg-gradient-to-br from-slate-800 via-slate-900 to-black text-white shadow-2xl">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="currentColor"
//                   viewBox="0 0 16 16"
//                   className="w-8 h-8"
//                 >
//                   <path d="M6 1H1v5h5V1zm9 0h-5v5h5V1zM6 10H1v5h5v-5zm9 0h-5v5h5v-5z" />
//                 </svg>
//               </span>
//               <span className="min-h-[1.2em] flex items-center">
//                 <span className="font-mono bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
//                   {displayText}
//                 </span>
//                 <span className="animate-pulse text-purple-500 ml-2 font-mono text-4xl">
//                   |
//                 </span>
//               </span>
//             </h2>
//           </div>
//         </motion.div>
//       </section>

//       {/* === Draggable Image Section === */}
//       <section className="relative w-full min-h-[1200px] bg-white overflow-visible px-12 py-12">
//         {/* Motion Heading */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-left max-w-4xl ml-12 mb-20"
//         >
//           <motion.h2
//             whileHover={{
//               rotate: [0, 3, -3, 2, -2, 0],
//               transition: { duration: 0.6 },
//             }}
//             className="text-4xl md:text-5xl font-extrabold leading-snug inline-block cursor-pointer"
//           >
//             <span className="text-blue-400">Effortless task management</span>
//           </motion.h2>

//           <motion.p
//             whileHover={{ x: [0, 5, -5, 3, -3, 0] }}
//             transition={{ duration: 0.6 }}
//             className="mt-4 text-2xl md:text-2xl font-bold text-gray-600 inline-block cursor-pointer"
//           >
//             Handle your work and personal tasks
//           </motion.p>
//         </motion.div>

//         {/* Draggable Images */}
//         <Draggable nodeRef={nodeRef1} bounds="parent">
//           <div
//             ref={nodeRef1}
//             className="absolute top-70 left-40 w-[490px] flex flex-col items-start"
//           >
//             <img
//               src="/feacture/feature3.png"
//               alt="First Feature"
//               className="w-full h-[420px] object-cover rounded-2xl shadow-xl pointer-events-none"
//             />
//             <div className="mt-7 w-full text-left">
//               <div className="flex items-center gap-3">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="w-6 h-6 text-blue-600"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M4 6h16M4 12h16M4 18h16"
//                   />
//                 </svg>
//                 <h3 className="text-lg font-semibold text-gray-900">List</h3>
//               </div>
//               <p className="text-base text-gray-600 mt-3">
//                 Manage tasks with list to keep your plans organized.
//               </p>
//             </div>
//           </div>
//         </Draggable>

//         <Draggable nodeRef={nodeRef2} bounds="parent">
//           <div
//             ref={nodeRef2}
//             className="absolute top-110 left-[550px] w-[490px] flex flex-col items-start"
//           >
//             <img
//               src="/feacture/feature2.png"
//               alt="Second Feature"
//               className="w-full h-[420px] object-cover rounded-2xl shadow-xl pointer-events-none"
//             />
//             <div className="mt-7 w-full text-left">
//               <div className="flex items-center gap-3">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="w-6 h-6 text-green-600"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M3 4h18M6 12h12m-9 8h6"
//                   />
//                 </svg>
//                 <h3 className="text-lg font-bold text-gray-800">Filter</h3>
//               </div>
//               <p className="text-base text-gray-900 mt-3 leading-relaxed">
//                 Use smart filters to focus on what matters most.
//               </p>
//             </div>
//           </div>
//         </Draggable>

//         <Draggable nodeRef={nodeRef3} bounds="parent">
//           <div
//             ref={nodeRef3}
//             className="absolute top-150 left-[910px] w-[490px] flex flex-col items-start"
//           >
//             <img
//               src="/feacture/feature1.png"
//               alt="Third Feature"
//               className="w-full  h-[420px] object-cover rounded-2xl shadow-xl "
//             />
//             <div className="mt-7 w-full text-left">
//               <div className="flex items-center gap-2">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="w-6 h-6 text-purple-600"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M7 7h.01M3 5a2 2 0 012-2h6l7 7-8 8-7-7V5z"
//                   />
//                 </svg>
//                 <h3 className="text-lg font-bold text-gray-800">Tag</h3>
//               </div>
//               <p className="text-base text-gray-900 mt-1 leading-relaxed">
//                 Add tags to tasks, making task management easier.
//               </p>
//             </div>
//           </div>
//         </Draggable>
//       </section>

// <section className="w-full flex flex-col items-center justify-center py-9 bg-white">
//   {/* === Section Heading === */}
//   <motion.div
//     variants={fadeInUp}
//     initial="hidden"
//     whileInView="show"
//     viewport={{ once: true }}
//     className="text-right max-w-5xl ml-145 mb-12"
//   >
//     <motion.h2
//       whileHover={{
//         rotate: [0, 3, 3, 2, 2, 0],
//         transition: { duration: 0.6 },
//       }}
//       className="text-4xl md:text-5xl font-extrabold leading-snug inline-block cursor-pointer text-blue-400"
//     >
//       Schedule your day

//     </motion.h2>

//     <motion.p
//       whileHover={{ x: [0, -10, -15, 3, -3, 0] }}
//       transition={{ duration: 0.6 }}
//       className="mt-4 text-2xl md:text-2xl font-bold text-gray-600"
//     >
//       Visualize your schedule on the Calendar
//     </motion.p>
//   </motion.div>

//   {/* === Swiper Carousel === */}
//   <div className="w-full flex justify-center">
//     <Swiper
//       onSwiper={setSwiperRef}
//       spaceBetween={0}
//       slidesPerView={1}
//       navigation={false}
//       allowTouchMove={true}
//       simulateTouch={true}
//       grabCursor={true}
//       centeredSlides={true}
//       className="w-full max-w-7xl"
//       onSlideChange={(swiper) => {
//         const newIndex = swiper.activeIndex;
//         setActiveTab(calendarImages[newIndex].id);
//       }}
//     >
//       {calendarImages.map((item) => (
//         <SwiperSlide key={item.id} className="flex justify-center">
//           <img
//             src={item.src}
//             alt={item.label}
//             className="w-full h-[600px] object-contain select-none"
//             draggable={false}
//           />
//         </SwiperSlide>
//       ))}
//     </Swiper>
//   </div>

//   {/* Tabs */}
//   <div className="flex gap-8 mt-6 text-lg font-semibold text-gray-600">
//     {calendarImages.map((item, index) => (
//       <div
//         key={item.id}
//         onClick={() => handleTabClick(item.id, index)}
//         className="relative cursor-pointer"
//       >
//         <span
//           className={`${
//             activeTab === item.id ? "text-black" : "text-gray-400"
//           } transition-colors`}
//         >
//           {item.label}
//         </span>

//         {activeTab === item.id && (
//           <motion.div
//             layoutId="underline"
//             className="absolute left-0 -bottom-1 h-[2px] w-full bg-black"
//             transition={{ type: "spring", stiffness: 400, damping: 30 }}
//           />
//         )}
//       </div>
//     ))}
//   </div>

//   {/* Description text */}
//   <p className="mt-6 max-w-2xl text-center text-gray-500">
//     The{" "}
//     {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} View offers a
//     clear overview. You can easily plan and check there.
//   </p>
// </section>

//   <section className="w-full flex flex-col justify-center items-center py-16 bg-white space-y-12">
//   {/* === Heading Motion Div === */}
//   <motion.div
//     variants={fadeInUp}
//     initial="hidden"
//     whileInView="show"
//     viewport={{ once: true }}
//     className="text-center max-w-4xl ml-12 mb-20"
//   >
//     <motion.h2
//       whileHover={{
//         rotate: [0, 3, -3, 2, -2, 0],
//         transition: { duration: 0.6 },
//       }}
//       className="text-4xl md:text-5xl font-extrabold leading-snug inline-block cursor-pointer"
//     >
//       <span className="text-blue-400">Rich efficiency tools</span>
//     </motion.h2>

//     <motion.p
//       whileHover={{ x: [0, -10, -15, 3, -3, 0] }}
//       transition={{ duration: 0.6 }}
//       className="mt-4 text-2xl md:text-2xl font-bold text-gray-600 "
//     >
//       Help you manage time better
//     </motion.p>
//   </motion.div>

//   {/* === Feature Card Motion Div === */}
//   <motion.div
//     variants={fadeInUp}
//     initial="hidden"
//     whileInView="show"
//     viewport={{ once: true }}
//     className="relative w-full max-w-6xl rounded-3xl shadow-2xl overflow-hidden bg-white"
//   >
//     {/* Background Card Image */}
//     <img
//       src="/feacture/feature10.png"
//       alt="Feature Card"
//       className="w-full h-[550px] object-cover"
//     />

//     {/* Centered Text on Image */}
//     <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
//       <h2 className="text-xl md:text-3xl font-bold text-blue-600 mb-2">
//         Rich Habit Tracker
//       </h2>
//       <p className="text-xl text-gray-600">
//         Detailed statistics and feedback  help you develop<br /> good habits
//       </p>
//     </div>
//   </motion.div>
// </section>

// <section className="w-full flex flex-col items-center justify-center py-1 bg-white space-y-1">
//   {/* === Existing Feature Card Section === */}
//   <motion.div
//     variants={fadeInUp}
//     initial="hidden"
//     whileInView="show"
//     viewport={{ once: true }}
//     className="relative w-full max-w-6xl rounded-3xl shadow-2xl overflow-hidden bg-white"
//   >
//     <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
//       <h2 className="text-xl md:text-3xl font-bold text-blue-600 mb-2">
//         Rich Habit Tracker
//       </h2>
//       <p className="text-xl text-gray-600">
//         Detailed statistics and feedback help you develop good habits
//       </p>
//     </div>
//   </motion.div>

//   {/* === Two New Cards Below Feature === */}
//   <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8">
//     {/* Card 1: Eisenhower Matrix */}
//     <div className="relative rounded-2xl shadow-xl overflow-hidden bg-gray-50 h-120">
//       <div className="absolute top-6 left-6 right-6">
//         <h3 className="text-2xl font-bold text-gray-900 mb-2">Eisenhower Matrix</h3>
//         <p className="text-gray-600 text-sm leading-relaxed">
//           Concentrate on important and urgent tasks to improve<br />
//           work efficiency.
//         </p>
//       </div>
//       <div className="absolute bottom-4 left-4 right-4">
//         <img
//           src="/feacture/feature11.png"
//           alt="Eisenhower Matrix"
//           className="w-full h-64 object-contain rounded-lg"
//         />
//       </div>
//     </div>

//     {/* Card 2: Pomodoro */}
//     <div className="relative rounded-2xl shadow-xl overflow-hidden bg-gray-50 h-120">
//       <div className="absolute top-6 left-6 right-6">
//         <h3 className="text-2xl font-bold text-gray-900 mb-2">Pomodoro</h3>
//         <p className="text-gray-600 text-sm leading-relaxed">
//           Break down complex tasks using the Pomodoro, stay<br />
//           focused, and conquer procrastination.
//         </p>
//       </div>
//       <div className="absolute top-30 left-4 right-4">
//         <img
//           src="/feacture/feature12.png"
//           alt="Pomodoro Timer"
//           className="w-300 h-110  rounded-lg"
//         />
//       </div>
//     </div>
//   </div>
// </section>
//     </div>
//   );
// };

// export default Features;




import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Draggable from "react-draggable";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

// Calendar Images
const calendarImages = [
  { id: "monthly", src: "../feacture/feature6.png", label: "Monthly" },
  { id: "weekly", src: "../feacture/feature8.png", label: "Weekly" },
  { id: "agenda", src: "../feacture/feature7.png", label: "Agenda" },
  { id: "multi-day", src: "../feacture/feature8.png", label: "Multi-Day" },
  { id: "multi-week", src: "../feacture/feature9.png", label: "Multi-Week" },
];

const Features = () => {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  const features = ["Features", "Productivity", "Efficiency"];

  useEffect(() => {
    const currentWord = features[currentFeature];
    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentWord.length) {
          setDisplayText((prev) => prev + currentWord[charIndex]);
          setCharIndex((prev) => prev + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (charIndex > 0) {
          setDisplayText((prev) => prev.slice(0, -1));
          setCharIndex((prev) => prev - 1);
        } else {
          setIsDeleting(false);
          setCurrentFeature((prev) => (prev + 1) % features.length);
        }
      }
    }, isDeleting ? 100 : 150);
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, currentFeature, features]);

  // refs for draggable images
  const nodeRef1 = useRef(null);
  const nodeRef2 = useRef(null);
  const nodeRef3 = useRef(null);

  // Calendar state
  const [activeTab, setActiveTab] = useState("monthly");
  const [swiperRef, setSwiperRef] = useState(null);

  const handleTabClick = (id, index) => {
    setActiveTab(id);
    swiperRef.slideTo(index);
  };

  return (
    <div 
      className="min-h-screen"
      style={{ 
        background: 'linear-gradient(135deg, #F9FAFB 0%, #FFFFFF 50%, #F9FAFB 100%)'
      }}
    >
      {/* Hero Section */}
      <section 
        className="w-full py-12"
        style={{ 
          background: 'linear-gradient(to right, #F9FAFB, #FFFFFF)'
        }}
      >
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center text-center px-6 relative overflow-hidden"
          style={{ width: "100%", height: "550px" }}
        >
          <div className="relative z-10 max-w-5xl mx-auto space-y-6">
            <h1 
              className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight"
              style={{ 
                fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
              }}
            >
              <span 
                className="bg-clip-text text-transparent"
                style={{ 
                  background: 'linear-gradient(to right, #111827, #4F46E5, #111827)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Boost Your Productivity
              </span>
            </h1>
            <h2 
              className="flex items-center justify-center gap-4 text-3xl md:text-5xl lg:text-6xl font-bold"
              style={{ 
                fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
              }}
            >
              <span style={{ color: '#6B7280' }}>with</span>
              <span 
                className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-3xl text-white shadow-2xl"
                style={{ 
                  background: 'linear-gradient(135deg, #111827 0%, #4F46E5 100%)'
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                  className="w-8 h-8"
                >
                  <path d="M6 1H1v5h5V1zm9 0h-5v5h5V1zM6 10H1v5h5v-5zm9 0h-5v5h5v-5z" />
                </svg>
              </span>
              <span className="min-h-[1.2em] flex items-center">
                <span 
                  className="font-mono bg-clip-text text-transparent"
                  style={{ 
                    background: 'linear-gradient(to right, #4F46E5, #14B8A6, #4F46E5)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  {displayText}
                </span>
                <span 
                  className="animate-pulse ml-2 font-mono text-4xl"
                  style={{ color: '#14B8A6' }}
                >
                  |
                </span>
              </span>
            </h2>
          </div>
        </motion.div>
      </section>

      {/* === Draggable Image Section === */}
      <section 
        className="relative w-full min-h-[1200px] overflow-visible px-12 py-12"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        {/* Motion Heading */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-left max-w-4xl ml-12 mb-20"
        >
          <motion.h2
            whileHover={{
              rotate: [0, 3, -3, 2, -2, 0],
              transition: { duration: 0.6 },
            }}
            className="text-4xl md:text-5xl font-extrabold leading-snug inline-block cursor-pointer"
            style={{ 
              color: '#4F46E5',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
          >
            Effortless task management
          </motion.h2>

          <motion.p
            whileHover={{ x: [0, 5, -5, 3, -3, 0] }}
            transition={{ duration: 0.6 }}
            className="mt-4 text-2xl md:text-2xl font-bold inline-block cursor-pointer"
            style={{ 
              color: '#6B7280',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
          >
            Handle your work and personal tasks
          </motion.p>
        </motion.div>

        {/* Draggable Images */}
        <Draggable nodeRef={nodeRef1} bounds="parent">
          <div
            ref={nodeRef1}
            className="absolute top-70 left-40 w-[490px] flex flex-col items-start"
          >
            <img
              src="/feacture/feature3.png"
              alt="First Feature"
              className="w-full h-[420px] object-cover rounded-2xl shadow-xl pointer-events-none"
            />
            <div className="mt-7 w-full text-left">
              <div className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  style={{ color: '#4F46E5' }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
                <h3 
                  className="text-lg font-semibold"
                  style={{ 
                    color: '#111827',
                    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
                  }}
                >
                  List
                </h3>
              </div>
              <p 
                className="text-base mt-3"
                style={{ 
                  color: '#6B7280',
                  fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
                }}
              >
                Manage tasks with list to keep your plans organized.
              </p>
            </div>
          </div>
        </Draggable>

        <Draggable nodeRef={nodeRef2} bounds="parent">
          <div
            ref={nodeRef2}
            className="absolute top-110 left-[550px] w-[490px] flex flex-col items-start"
          >
            <img
              src="/feacture/feature2.png"
              alt="Second Feature"
              className="w-full h-[420px] object-cover rounded-2xl shadow-xl pointer-events-none"
            />
            <div className="mt-7 w-full text-left">
              <div className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  style={{ color: '#14B8A6' }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 4h18M6 12h12m-9 8h6"
                  />
                </svg>
                <h3 
                  className="text-lg font-bold"
                  style={{ 
                    color: '#111827',
                    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
                  }}
                >
                  Filter
                </h3>
              </div>
              <p 
                className="text-base mt-3 leading-relaxed"
                style={{ 
                  color: '#6B7280',
                  fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
                }}
              >
                Use smart filters to focus on what matters most.
              </p>
            </div>
          </div>
        </Draggable>

        <Draggable nodeRef={nodeRef3} bounds="parent">
          <div
            ref={nodeRef3}
            className="absolute top-150 left-[910px] w-[490px] flex flex-col items-start"
          >
            <img
              src="/feacture/feature1.png"
              alt="Third Feature"
              className="w-full h-[420px] object-cover rounded-2xl shadow-xl"
            />
            <div className="mt-7 w-full text-left">
              <div className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  style={{ color: '#8B5CF6' }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 7h.01M3 5a2 2 0 012-2h6l7 7-8 8-7-7V5z"
                  />
                </svg>
                <h3 
                  className="text-lg font-bold"
                  style={{ 
                    color: '#111827',
                    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
                  }}
                >
                  Tag
                </h3>
              </div>
              <p 
                className="text-base mt-1 leading-relaxed"
                style={{ 
                  color: '#6B7280',
                  fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
                }}
              >
                Add tags to tasks, making task management easier.
              </p>
            </div>
          </div>
        </Draggable>
      </section>

      <section 
        className="w-full flex flex-col items-center justify-center py-9"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        {/* === Section Heading === */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-right max-w-5xl ml-145 mb-12"
        >
          <motion.h2
            whileHover={{
              rotate: [0, 3, 3, 2, 2, 0],
              transition: { duration: 0.6 },
            }}
            className="text-4xl md:text-5xl font-extrabold leading-snug inline-block cursor-pointer"
            style={{ 
              color: '#4F46E5',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
          >
            Schedule your day
          </motion.h2>

          <motion.p
            whileHover={{ x: [0, -10, -15, 3, -3, 0] }}
            transition={{ duration: 0.6 }}
            className="mt-4 text-2xl md:text-2xl font-bold"
            style={{ 
              color: '#6B7280',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
          >
            Visualize your schedule on the Calendar
          </motion.p>
        </motion.div>

        {/* === Swiper Carousel === */}
        <div className="w-full flex justify-center">
          <Swiper
            onSwiper={setSwiperRef}
            spaceBetween={0}
            slidesPerView={1}
            navigation={false}
            allowTouchMove={true}
            simulateTouch={true}
            grabCursor={true}
            centeredSlides={true}
            className="w-full max-w-7xl"
            onSlideChange={(swiper) => {
              const newIndex = swiper.activeIndex;
              setActiveTab(calendarImages[newIndex].id);
            }}
          >
            {calendarImages.map((item) => (
              <SwiperSlide key={item.id} className="flex justify-center">
                <img
                  src={item.src}
                  alt={item.label}
                  className="w-full h-[600px] object-contain select-none"
                  draggable={false}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Tabs */}
        <div 
          className="flex gap-8 mt-6 text-lg font-semibold"
          style={{ 
            color: '#6B7280',
            fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
          }}
        >
          {calendarImages.map((item, index) => (
            <div
              key={item.id}
              onClick={() => handleTabClick(item.id, index)}
              className="relative cursor-pointer"
            >
              <span
                className={`transition-colors`}
                style={{ 
                  color: activeTab === item.id ? '#111827' : '#9CA3AF'
                }}
              >
                {item.label}
              </span>

              {activeTab === item.id && (
                <motion.div
                  layoutId="underline"
                  className="absolute left-0 -bottom-1 h-[2px] w-full"
                  style={{ backgroundColor: '#111827' }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Description text */}
        <p 
          className="mt-6 max-w-2xl text-center"
          style={{ 
            color: '#6B7280',
            fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
          }}
        >
          The{" "}
          {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} View offers a
          clear overview. You can easily plan and check there.
        </p>
      </section>

      <section 
        className="w-full flex flex-col justify-center items-center py-16 space-y-12"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        {/* === Heading Motion Div === */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center max-w-4xl ml-12 mb-20"
        >
          <motion.h2
            whileHover={{
              rotate: [0, 3, -3, 2, -2, 0],
              transition: { duration: 0.6 },
            }}
            className="text-4xl md:text-5xl font-extrabold leading-snug inline-block cursor-pointer"
            style={{ 
              color: '#4F46E5',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
          >
            Rich efficiency tools
          </motion.h2>

          <motion.p
            whileHover={{ x: [0, -10, -15, 3, -3, 0] }}
            transition={{ duration: 0.6 }}
            className="mt-4 text-2xl md:text-2xl font-bold"
            style={{ 
              color: '#6B7280',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
          >
            Help you manage time better
          </motion.p>
        </motion.div>

        {/* === Feature Card Motion Div === */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative w-full max-w-6xl rounded-3xl shadow-2xl overflow-hidden"
          style={{ backgroundColor: '#FFFFFF' }}
        >
          {/* Background Card Image */}
          <img
            src="/feacture/feature10.png"
            alt="Feature Card"
            className="w-full h-[550px] object-cover"
          />

          {/* Centered Text on Image */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <h2 
              className="text-xl md:text-3xl font-bold mb-2"
              style={{ 
                color: '#4F46E5',
                fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
              }}
            >
              Rich Habit Tracker
            </h2>
            <p 
              className="text-xl"
              style={{ 
                color: '#6B7280',
                fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
              }}
            >
              Detailed statistics and feedback help you develop<br /> good habits
            </p>
          </div>
        </motion.div>
      </section>

      <section 
        className="w-full flex flex-col items-center justify-center py-1 space-y-1"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        {/* === Existing Feature Card Section === */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative w-full max-w-6xl rounded-3xl shadow-2xl overflow-hidden"
          style={{ backgroundColor: '#FFFFFF' }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <h2 
              className="text-xl md:text-3xl font-bold mb-2"
              style={{ 
                color: '#4F46E5',
                fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
              }}
            >
              Rich Habit Tracker
            </h2>
            <p 
              className="text-xl"
              style={{ 
                color: '#6B7280',
                fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
              }}
            >
              Detailed statistics and feedback help you develop good habits
            </p>
          </div>
        </motion.div>

        {/* === Two New Cards Below Feature === */}
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Eisenhower Matrix */}
          <div 
            className="relative rounded-2xl shadow-xl overflow-hidden h-120"
            style={{ backgroundColor: '#F9FAFB' }}
          >
            <div className="absolute top-6 left-6 right-6">
              <h3 
                className="text-2xl font-bold mb-2"
                style={{ 
                  color: '#111827',
                  fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
                }}
              >
                Eisenhower Matrix
              </h3>
              <p 
                className="text-sm leading-relaxed"
                style={{ 
                  color: '#6B7280',
                  fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
                }}
              >
                Concentrate on important and urgent tasks to improve<br />
                work efficiency.
              </p>
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <img
                src="/feacture/feature11.png"
                alt="Eisenhower Matrix"
                className="w-full h-64 object-contain rounded-lg"
              />
            </div>
          </div>

          {/* Card 2: Pomodoro */}
          <div 
            className="relative rounded-2xl shadow-xl overflow-hidden h-120"
            style={{ backgroundColor: '#F9FAFB' }}
          >
            <div className="absolute top-6 left-6 right-6">
              <h3 
                className="text-2xl font-bold mb-2"
                style={{ 
                  color: '#111827',
                  fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
                }}
              >
                Pomodoro
              </h3>
              <p 
                className="text-sm leading-relaxed"
                style={{ 
                  color: '#6B7280',
                  fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
                }}
              >
                Break down complex tasks using the Pomodoro, stay<br />
                focused, and conquer procrastination.
              </p>
            </div>
            <div className="absolute top-30 left-4 right-4">
              <img
                src="/feacture/feature12.png"
                alt="Pomodoro Timer"
                className="w-300 h-110 rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;