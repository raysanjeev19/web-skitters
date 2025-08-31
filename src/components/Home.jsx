// import React from "react";
// import Navbar from "./Navbar";
// import FeaturesSlider from "./Slider";

// import { motion } from "framer-motion";

// const fadeInUp = {
//   hidden: { opacity: 0, y: 50 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
// };

// const Home = ({
//   desktopWidth = "830px",
//   desktopHeight = "auto",
//   mobileWidth = "280px",
//   mobileHeight = "530px",
// }) => {
//   return (
//     <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen">
//       {/* Navbar */}
//       <Navbar />

//       {/* Hero Section */}
//       <section className="flex gap-4 flex-col items-center text-center pt-40 px-6">
//         <motion.h1
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-4xl md:text-6xl font-bold text-gray-900 leading-snug"
//         >
//           Stay Organized, Stay Creative.
//         </motion.h1>

//         <motion.p
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-gray-800 mt-3 text-lg max-w-xl"
//         >
//           Join millions of people to capture ideas, organize life, and do
//           something creative.
//         </motion.p>

//         {/* Buttons */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="flex gap-4 mt-8"
//         >
//           <button className="bg-blue-500 text-white px-8 py-3 rounded-full shadow hover:bg-blue-400 transition">
//             Get Started
//           </button>
//           <button className="border border-blue-500 text-blue-600 px-8 py-3 rounded-full hover:bg-blue-50 transition">
//             Download
//           </button>
//         </motion.div>

//         {/* Hero Images */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="relative mt-16 flex flex-col md:flex-row items-center justify-center"
//         >
//           {/* Desktop App Image */}
//           <img
//             src="/home/homepage1.jpg"
//             alt="desktop app"
//             style={{ width: desktopWidth, height: desktopHeight }}
//             className="rounded-3xl shadow-2xl border border-gray-200 md:relative md:left-[-110px]"
//           />

//           {/* Mobile App Image */}
//           <img
//             src="/home/Homepage2.jpg"
//             alt="mobile app"
//             style={{ width: mobileWidth, height: mobileHeight }}
//             className="rounded-3xl shadow-xl border border-gray-200 md:absolute md:right-[-5%] md:bottom-[-30px]"
//           />
//         </motion.div>
//       </section>

//       {/* Awards Section */}
//       <motion.section
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="text-center mt-28 px-6"
//       >
//         <div className="flex flex-wrap justify-center gap-10">
//           {["homepage7.png", "homepage8.png", "homepage9.png", "homepage10.png"].map(
//             (img, index) => (
//               <img
//                 key={index}
//                 src={`/home/${img}`}
//                 alt={`award-${index + 1}`}
//                 className="award-img"
//               />
//             )
//           )}
//         </div>
//       </motion.section>
    
//         {/* Features Slider */}
//         <FeaturesSlider />

// <section>
//     hvhjg
// </section>


//     </div>
//   );
// };

// export default Home;




// import React from "react";
// import Navbar from "./Navbar";
// import FeaturesSlider from "./Slider";
// import ReviewSlider from "./ReviewSlider";
// import { motion } from "framer-motion";

// const fadeInUp = {
//   hidden: { opacity: 0, y: 50 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
// };

// const Home = ({
//   desktopWidth = "830px",
//   desktopHeight = "auto",
//   mobileWidth = "280px",
//   mobileHeight = "530px",
// }) => {
//   return (
//     <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen">
//       {/* Navbar */}
//       <Navbar />

//       {/* Hero Section */}
//       <section className="flex gap-4 flex-col items-center text-center pt-40 px-6">
//         <motion.h1
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-4xl md:text-6xl font-bold text-gray-900 leading-snug"
//         >
//           Stay Organized, Stay Creative.
//         </motion.h1>

//         <motion.p
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-gray-800 mt-3 text-lg max-w-xl"
//         >
//           Join millions of people to capture ideas, organize life, and do
//           something creative.
//         </motion.p>

//         {/* Buttons */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="flex gap-4 mt-8"
//         >
//           <button className="bg-blue-500 text-white px-8 py-3 rounded-full shadow hover:bg-blue-400 transition">
//             Get Started
//           </button>
//           <button className="border border-blue-500 text-blue-600 px-8 py-3 rounded-full hover:bg-blue-50 transition">
//             Download
//           </button>
//         </motion.div>

//         {/* Hero Images */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="relative mt-16 flex flex-col md:flex-row items-center justify-center"
//         >
//           {/* Desktop App Image */}
//           <img
//             src="/home/homepage1.jpg"
//             alt="desktop app"
//             style={{ width: desktopWidth, height: desktopHeight }}
//             className="rounded-3xl shadow-2xl border border-gray-200 md:relative md:left-[-110px]"
//           />

//           {/* Mobile App Image */}
//           <img
//             src="/home/Homepage2.jpg"
//             alt="mobile app"
//             style={{ width: mobileWidth, height: mobileHeight }}
//             className="rounded-3xl shadow-xl border border-gray-200 md:absolute md:right-[-5%] md:bottom-[-30px]"
//           />
//         </motion.div>
//       </section>

//       {/* Awards Section */}
//       <motion.section
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="text-center mt-28 px-6"
//       >
//         <div className="flex flex-wrap justify-center gap-10">
//           {["homepage7.png", "homepage8.png", "homepage9.png", "homepage10.png"].map(
//             (img, index) => (
//               <img
//                 key={index}
//                 src={`/home/${img}`}
//                 alt={`award-${index + 1}`}
//                 className="award-img"
//               />
//             )
//           )}
//         </div>
//       </motion.section>

//       {/* Features Slider */}
//       <FeaturesSlider />

//       {/* ✅ TickTick Features Section */}
//       <section className="max-w-6xl mx-auto mt-32 px-6">
//         {/* Titles OUTSIDE the card */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
//             Powerful and intuitive features
//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//             Simplify your daily planning
//           </p>
//         </motion.div>

//         {/* Card with tabs + content */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="mt-8 bg-white rounded-3xl shadow-lg px-6 md:px-10 py-10"
//         >
//           {/* Tabs */}
//           <div className="flex flex-wrap justify-center gap-4">
//             {[
//               "Calendar",
//               "Kanban",
//               "Timeline",
//               "Eisenhower Matrix",
//               "Sticky Note",
//             ].map((tab, i) => (
//               <button
//                 key={i}
//                 className={`px-6 py-2 rounded-full border transition ${
//                   tab === "Calendar"
//                     ? "bg-blue-100 text-blue-600 border-blue-200"
//                     : "bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200"
//                 }`}
//               >
//                 {tab}
//               </button>
//             ))}
//           </div>

//           {/* Content */}
//           <div className="flex flex-col md:flex-row items-center gap-10 mt-12">
//             {/* Left - Image */}
//             <div className="flex-1 flex justify-center">
//               <img
//                 src="/home/calendar-demo.png"
//                 alt="calendar"
//                 className="rounded-2xl shadow-xl border border-gray-200"
//               />
//             </div>

//             {/* Right - Text */}
//             <div className="flex-1">
//               <h3 className="text-2xl font-semibold text-gray-900 mb-6">
//                 Efficient Calendar Views
//               </h3>
//               <ul className="space-y-4 text-gray-700">
//                 <li>✅ Monthly View gives a clear overall layout.</li>
//                 <li>✅ Weekly View clarifies busy and free intervals.</li>
//                 <li>✅ Agenda View ensures tasks are executed in order.</li>
//                 <li>✅ Multi-Day View enables dynamic adjustments.</li>
//                 <li>✅ Multi-Week View lets you shift weeks for changes.</li>
//               </ul>
//             </div>
//           </div>
//         </motion.div>
//       </section>
//        <section>
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center mt-20 px-6"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
           
//             Rich and diverse features

//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//           Meet your unique needs
//           </p>
          
//        </motion.div>

//        </section>
//        {/* ✅ Sync Across Platforms Section */}
// <motion.section
//   variants={fadeInUp}
//   initial="hidden"
//   whileInView="show"
//   viewport={{ once: true }}
//   className="max-w-6xl mx-auto mt-32 px-6"
// >
//   <div className="bg-blue-500 text-white rounded-3xl px-8 md:px-16 py-14 flex flex-col md:flex-row items-center gap-10">
//     {/* Left Side - Text */}
//     <div className="flex-1">
//       <h2 className="text-3xl md:text-4xl font-bold">
//         Sync across all platforms
//       </h2>
//       <p className="text-lg mt-4 text-blue-100 leading-relaxed">
//         Whether it's your phone, computer, tablet, or watch, TickTick offers 
//         real-time sync and seamless connection.
//       </p>
//       <button className="mt-8 border border-white rounded-full px-8 py-3 hover:bg-white hover:text-blue-600 transition">
//         Download
//       </button>
//     </div>

//     {/* Right Side - Image */}
//     <div className="flex-1 flex justify-center">
//       <img
//         src="/home/sync.png" 
//         alt="Sync across platforms"
//         className="w-full max-w-lg object-contain"
//       />
//     </div>
//   </div>
// </motion.section>


// <section>
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center mt-20 px-6"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
           
//           Recommended by top media
          

//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//           Standing out among other apps
//           </p>
          
//        </motion.div>

//        </section>
//        {/* ✅ Featured In Section */}
// <motion.section
//   variants={fadeInUp}
//   initial="hidden"
//   whileInView="show"
//   viewport={{ once: true }}
//   className="max-w-6xl mx-auto mt-24 px-6"
// >
//   <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center justify-items-center">
//     {[
//       "mkbhd.png",
//       "wirecutter.png",
//       "verge.png",
//       "mashable.png",
//       "digitaltrends.png",
//       "lifehacker.png",
//       "gizmodo.png",
//       "androidcentral.png",
//       "androidauthority.png",
//       "makeuseof.png",
//     ].map((logo, i) => (
//       <img
//         key={i}
//         src={`/home/${logo}`}
//         alt={`logo-${i}`}
//         className="h-10 object-contain grayscale hover:grayscale-0 transition"
//       />
//     ))}
//   </div>
// </motion.section>
// <section>
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center mt-20 px-6"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
           
         
//           Highly rated by users

          

//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//           Ongoing updates to stay preferred
//           </p>
          
//        </motion.div>

//        </section>
      
        
//        <ReviewSlider />
//       <section> hvhjg </section>
//     </div>
//   );
// };

// export default Home;




// import React from "react";
// import Navbar from "./Navbar";
// import FeaturesSlider from "./Slider";
// import Footer from "./Footer";
// import ReviewSlider from "./ReviewSlider";

// import { motion } from "framer-motion";

// const fadeInUp = {
//   hidden: { opacity: 0, y: 50 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
// };

// const Home = ({
//   desktopWidth = "830px",
//   desktopHeight = "auto",
//   mobileWidth = "280px",
//   mobileHeight = "530px",
// }) => {
//   return (
//     <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen">
//       {/* Navbar */}
//       <Navbar />

//       {/* Hero Section */}
//       <section className="flex gap-4 flex-col items-center text-center pt-40 px-6">
//         <motion.h1
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-4xl md:text-6xl font-bold text-gray-900 leading-snug"
//         >
//           Stay Organized, Stay Creative.
//         </motion.h1>

//         <motion.p
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-gray-800 mt-3 text-lg max-w-xl"
//         >
//           Join millions of people to capture ideas, organize life, and do
//           something creative.
//         </motion.p>

//         {/* Buttons */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="flex gap-4 mt-8"
//         >
//           <button className="bg-blue-500 text-white px-8 py-3 rounded-full shadow hover:bg-blue-400 transition">
//             Get Started
//           </button>
//           <button className="border border-blue-500 text-blue-600 px-8 py-3 rounded-full hover:bg-blue-50 transition">
//             Download
//           </button>
//         </motion.div>

//         {/* Hero Images */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="relative mt-16 flex flex-col md:flex-row items-center justify-center"
//         >
//           {/* Desktop App Image */}
//           <img
//             src="/home/homepage1.jpg"
//             alt="desktop app"
//             style={{ width: desktopWidth, height: desktopHeight }}
//             className="rounded-3xl shadow-2xl border border-gray-200 md:relative md:left-[-110px]"
//           />

//           {/* Mobile App Image */}
//           <img
//             src="/home/Homepage2.jpg"
//             alt="mobile app"
//             style={{ width: mobileWidth, height: mobileHeight }}
//             className="rounded-3xl shadow-xl border border-gray-200 md:absolute md:right-[-5%] md:bottom-[-30px]"
//           />
//         </motion.div>
//       </section>

//       {/* Awards Section */}
//       <motion.section
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="text-center mt-28 px-6"
//       >
//         <div className="flex flex-wrap justify-center gap-10">
//           {[
//             "homepage7.png",
//             "homepage8.png",
//             "homepage9.png",
//             "homepage10.png",
//           ].map((img, index) => (
//             <img
//               key={index}
//               src={`/home/${img}`}
//               alt={`award-${index + 1}`}
//               className="award-img"
//             />
//           ))}
//         </div>
//       </motion.section>

//       {/* Features Slider */}
//       <FeaturesSlider />

//       {/* ✅ TickTick Features Section */}
//       <section className="max-w-6xl mx-auto mt-32 px-6">
//         {/* Titles OUTSIDE the card */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
//             Powerful and intuitive features
//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//             Simplify your daily planning
//           </p>
//         </motion.div>

//         {/* Card with tabs + content */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="mt-8 bg-white rounded-3xl shadow-lg px-6 md:px-10 py-10"
//         >
//           {/* Tabs */}
//           <div className="flex flex-wrap justify-center gap-4">
//             {[
//               "Calendar",
//               "Kanban",
//               "Timeline",
//               "Eisenhower Matrix",
//               "Sticky Note",
//             ].map((tab, i) => (
//               <button
//                 key={i}
//                 className={`px-6 py-2 rounded-full border transition ${
//                   tab === "Calendar"
//                     ? "bg-blue-100 text-blue-600 border-blue-200"
//                     : "bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200"
//                 }`}
//               >
//                 {tab}
//               </button>
//             ))}
//           </div>

//           {/* Content */}
//           <div className="flex flex-col md:flex-row items-center gap-10 mt-12">
//             {/* Left - Image */}
//             <div className="flex-1 flex justify-center">
//               <img
//                 src="../home/Homepage6.jpg"
//                 alt="calendar"
//                 className="rounded-2xl shadow-xl border border-gray-200"
//               />
//             </div>

//             {/* Right - Text */}
//             <div className="flex-1">
//               <h3 className="text-2xl font-semibold text-gray-900 mb-6">
//                 Efficient Calendar Views
//               </h3>
//               <ul className="space-y-4 text-gray-700">
//                 <li>✅ Monthly View gives a clear overall layout.</li>
//                 <li>✅ Weekly View clarifies busy and free intervals.</li>
//                 <li>✅ Agenda View ensures tasks are executed in order.</li>
//                 <li>✅ Multi-Day View enables dynamic adjustments.</li>
//                 <li>✅ Multi-Week View lets you shift weeks for changes.</li>
//               </ul>
//             </div>
//           </div>
//         </motion.div>
//       </section>

//       {/* Rich & diverse features */}
//       <section>
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center mt-20 px-6"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
//             Rich and diverse features
//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//             Meet your unique needs
//           </p>
//         </motion.div>
//       </section>

//       {/* ✅ Sync Across Platforms Section */}
//       <motion.section
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="max-w-6xl mx-auto mt-32 px-6"
//       >
//         <div className="bg-blue-500 text-white rounded-3xl px-8 md:px-16 py-14 flex flex-col md:flex-row items-center gap-10">
//           {/* Left Side - Text */}
//           <div className="flex-1">
//             <h2 className="text-3xl md:text-4xl font-bold">
//               Sync across all platforms
//             </h2>
//             <p className="text-lg mt-4 text-blue-100 leading-relaxed">
//               Whether it's your phone, computer, tablet, or watch, TickTick
//               offers real-time sync and seamless connection.
//             </p>
//             <button className="mt-8 border border-white rounded-full px-8 py-3 hover:bg-white hover:text-blue-600 transition">
//               Download
//             </button>
//           </div>

//           {/* Right Side - Image */}
//           <div className="flex-1 flex justify-center">
//             <img
//               src="/home/sync.png"
//               alt="Sync across platforms"
//               className="w-full max-w-lg object-contain"
//             />
//           </div>
//         </div>
//       </motion.section>

//       {/* Recommended by top media */}
//       <section>
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center mt-20 px-6"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
//             Recommended by top media
//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//             Standing out among other apps
//           </p>
//         </motion.div>
//       </section>

//       {/* ✅ Featured In Section */}
//       <motion.section
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="max-w-6xl mx-auto mt-24 px-6"
//       >
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center justify-items-center">
//           {[
//             "mkbhd.png",
//             "wirecutter.png",
//             "verge.png",
//             "mashable.png",
//             "digitaltrends.png",
//             "lifehacker.png",
//             "gizmodo.png",
//             "androidcentral.png",
//             "androidauthority.png",
//             "makeuseof.png",
//           ].map((logo, i) => (
//             <img
//               key={i}
//               src={`/home/${logo}`}
//               alt={`logo-${i}`}
//               className="h-10 object-contain grayscale hover:grayscale-0 transition"
//             />
//           ))}
//         </div>
//       </motion.section>

//       {/* Highly rated by users */}
//       <section>
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center mt-20 px-6"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
//             Highly rated by users
//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//             Ongoing updates to stay preferred
//           </p>
//         </motion.div>
//       </section>

//       {/* ✅ Reviews */}
//       <ReviewSlider />

//       {/* ✅ Final Call To Action Section */}
//       <motion.section
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="text-center mt-32 mb-24 px-6"
//       >
//         <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
//           Ready to be more productive?
//         </h2>

//         <div className="flex justify-center gap-4 mt-8">
//           <button className="bg-blue-500 text-white px-8 py-3 rounded-full shadow hover:bg-blue-400 transition">
//             Get Started
//           </button>
//           <button className="border border-blue-500 text-blue-600 px-8 py-3 rounded-full hover:bg-blue-50 transition">
//             Download
//           </button>
//         </div>
//       </motion.section>
//       {/* Footer 👇 */}
      
//       {/* ✅ Footer Added */}
//       <Footer />

//     </div>
//   );
// };

// export default Home;



// "use client";
// import React from "react";
// import Navbar from "./Navbar";
// import FeaturesSlider from "./Slider";
// import Footer from "./Footer";
// import ReviewSlider from "./ReviewSlider";
// import { motion } from "framer-motion";
// import { CheckCircle2 } from "lucide-react"; // ✅ Tick icon

// const fadeInUp = {
//   hidden: { opacity: 0, y: 50 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
// };

// const Home = ({
//   desktopWidth = "830px",
//   desktopHeight = "auto",
//   mobileWidth = "280px",
//   mobileHeight = "530px",
// }) => {
//   return (
//     <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen">
//       {/* Navbar */}
//       <Navbar />

//       {/* Hero Section */}
//       <section className="flex gap-4 flex-col items-center text-center pt-40 px-6">
//         <motion.h1
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-4xl md:text-6xl font-bold text-gray-900 leading-snug"
//         >
//           Stay Organized, Stay Creative.
//         </motion.h1>

//         <motion.p
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-gray-800 mt-3 text-lg max-w-xl"
//         >
//           Join millions of people to capture ideas, organize life, and do
//           something creative.
//         </motion.p>

//         {/* Buttons */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="flex gap-4 mt-8"
//         >
//           <button className="bg-blue-500 text-white px-8 py-3 rounded-full shadow hover:bg-blue-400 transition">
//             Get Started
//           </button>
//           <button className="border border-blue-500 text-blue-600 px-8 py-3 rounded-full hover:bg-blue-50 transition">
//             Download
//           </button>
//         </motion.div>

//         {/* Hero Images */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="relative mt-16 flex flex-col md:flex-row items-center justify-center"
//         >
//           {/* Desktop App Image */}
//           <img
//             src="/home/homepage1.jpg"
//             alt="desktop app"
//             style={{ width: desktopWidth, height: desktopHeight }}
//             className="rounded-3xl shadow-2xl border border-gray-200 md:relative md:left-[-110px]"
//           />

//           {/* Mobile App Image */}
//           <img
//             src="/home/Homepage2.jpg"
//             alt="mobile app"
//             style={{ width: mobileWidth, height: mobileHeight }}
//             className="rounded-3xl shadow-xl border border-gray-200 md:absolute md:right-[-5%] md:bottom-[-30px]"
//           />
//         </motion.div>
//       </section>

//       {/* Awards Section */}
//       <motion.section
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="text-center mt-28 px-6"
//       >
//         <div className="flex flex-wrap justify-center gap-10">
//           {[
//             "homepage7.png",
//             "homepage8.png",
//             "homepage9.png",
//             "homepage10.png",
//           ].map((img, index) => (
//             <img
//               key={index}
//               src={`/home/${img}`}
//               alt={`award-${index + 1}`}
//               className="award-img"
//             />
//           ))}
//         </div>
//       </motion.section>

//       {/* Features Slider */}
//       <FeaturesSlider />

//       {/* ✅ TickTick Features Section */}
//       <section className="max-w-6xl mx-auto mt-32 px-6">
//         {/* Titles OUTSIDE the card */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
//             Powerful and intuitive features
//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//             Simplify your daily planning
//           </p>
//         </motion.div>

//         {/* Card with tabs + content */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="mt-8 bg-white rounded-3xl shadow-lg px-6 md:px-10 py-10"
//         >
//           {/* Tabs */}
//           <div className="flex flex-wrap justify-center gap-4">
//             {[
//               "Calendar",
//               "Kanban",
//               "Timeline",
//               "Eisenhower Matrix",
//               "Sticky Note",
//             ].map((tab, i) => (
//               <button
//                 key={i}
//                 className={`px-6 py-2 rounded-full border transition ${
//                   tab === "Calendar"
//                     ? "bg-blue-100 text-blue-600 border-blue-200"
//                     : "bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200"
//                 }`}
//               >
//                 {tab}
//               </button>
//             ))}
//           </div>

//           {/* Content */}
//           <div className="flex flex-col md:flex-row items-center gap-10 mt-12">
//             {/* Left - Image */}
//             <div className="flex-1 flex justify-center">
//               <img
//                 src="../home/Homepage6.jpg"
//                 alt="calendar"
//                // className="rounded-2xl shadow-xl border border-gray-200"
//               />
//             </div>

//             {/* Right - Text */}
//             <div className="flex-1">
//               <h3 className="text-[38px] font-semibold text-gray-900 mb-8 leading-snug">
//                 Efficient Calendar Views
//               </h3>
//               <ul className="space-y-5 text-[16px] text-gray-700">
//                 {[
//                   "Monthly View gives a clear overall layout.",
//                   "Weekly View clarifies busy and free intervals.",
//                   "Agenda View ensures tasks are executed in order.",
//                   "Multi-Day View enables dynamic adjustments.",
//                   "Multi-Week View lets you shift weeks for changes.",
//                 ].map((text, index) => (
//                   <li key={index} className="flex items-start gap-3">
//                     <CheckCircle2 className="text-blue-500 w-5 h-5 flex-shrink-0 mt-1" />
//                     <span>{text}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </motion.div>
//       </section>

//       {/* Rich & diverse features */}
//       <section>
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center mt-20 px-6"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
//             Rich and diverse features
//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//             Meet your unique needs
//           </p>
//         </motion.div>
//       </section>

//       {/* ✅ Sync Across Platforms Section */}
//       <motion.section
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="max-w-6xl mx-auto mt-32 px-6"
//       >
//         <div className="bg-blue-500 text-white rounded-3xl px-8 md:px-16 py-14 flex flex-col md:flex-row items-center gap-10">
//           {/* Left Side - Text */}
//           <div className="flex-1">
//             <h2 className="text-3xl md:text-4xl font-bold">
//               Sync across all platforms
//             </h2>
//             <p className="text-lg mt-4 text-blue-100 leading-relaxed">
//               Whether it's your phone, computer, tablet, or watch, TickTick
//               offers real-time sync and seamless connection.
//             </p>
//             <button className="mt-8 border border-white rounded-full px-8 py-3 hover:bg-white hover:text-blue-600 transition">
//               Download
//             </button>
//           </div>

//           {/* Right Side - Image */}
//           <div className="flex-1 flex justify-center">
//             <img
//               src="/home/sync.png"
//               alt="Sync across platforms"
//               className="w-full max-w-lg object-contain"
//             />
//           </div>
//         </div>
//       </motion.section>

//       {/* Recommended by top media */}
//       <section>
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center mt-20 px-6"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
//             Recommended by top media
//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//             Standing out among other apps
//           </p>
//         </motion.div>
//       </section>

//       {/* ✅ Featured In Section */}
//       <motion.section
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="max-w-6xl mx-auto mt-24 px-6"
//       >
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center justify-items-center">
//           {[
//             "mkbhd.png",
//             "wirecutter.png",
//             "verge.png",
//             "mashable.png",
//             "digitaltrends.png",
//             "lifehacker.png",
//             "gizmodo.png",
//             "androidcentral.png",
//             "androidauthority.png",
//             "makeuseof.png",
//           ].map((logo, i) => (
//             <img
//               key={i}
//               src={`/home/${logo}`}
//               alt={`logo-${i}`}
//               className="h-10 object-contain grayscale hover:grayscale-0 transition"
//             />
//           ))}
//         </div>
//       </motion.section>

//       {/* Highly rated by users */}
//       <section>
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center mt-20 px-6"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
//             Highly rated by users
//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//             Ongoing updates to stay preferred
//           </p>
//         </motion.div>
//       </section>

//       {/* ✅ Reviews */}
//       <ReviewSlider />

//       {/* ✅ Final Call To Action Section */}
//       <motion.section
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="text-center mt-32 mb-24 px-6"
//       >
//         <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
//           Ready to be more productive?
//         </h2>

//         <div className="flex justify-center gap-4 mt-8">
//           <button className="bg-blue-500 text-white px-8 py-3 rounded-full shadow hover:bg-blue-400 transition">
//             Get Started
//           </button>
//           <button className="border border-blue-500 text-blue-600 px-8 py-3 rounded-full hover:bg-blue-50 transition">
//             Download
//           </button>
//         </div>
//       </motion.section>

//       {/* ✅ Footer */}
//       <Footer />
//     </div>
//   );
// };

// export default Home;


// "use client";
// import React, { useState } from "react";

// import FeaturesSlider from "./Slider";
// import Footer from "./Footer";
// import ReviewSlider from "./ReviewSlider";
// import { motion } from "framer-motion";
// import { CheckCircle2 } from "lucide-react"; // ✅ Tick icon

// const fadeInUp = {
//   hidden: { opacity: 0, y: 50 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
// };

// // ✅ Tabs Data
// const featuresData = {
//   Calendar: {
//     title: "Efficient Calendar Views",
//     image: "/home/Homepage6.jpg",
//     points: [
//       "Monthly View gives a clear overall layout.",
//       "Weekly View clarifies busy and free intervals.",
//       "Agenda View ensures tasks are executed in order.",
//       "Multi-Day View enables dynamic adjustments.",
//       "Multi-Week View lets you shift weeks for changes.",
//     ],
//   },
//   Kanban: {
//     title: "Organize with Kanban Boards",
//     image: "/home/homepage14.jpg",
//     points: [
//       "Visualize tasks in customizable boards.",
//       "Drag and drop to update progress easily.",
//       "Track workflows across multiple projects.",
//       "Improve productivity with clear stages.",
//       "Collaborate seamlessly with teammates.",
//     ],
//   },
//   Timeline: {
//     title: "Stay on Track with Timeline",
//     image: "/home/homepage11.jpg",
//     points: [
//       "Plan projects with a clear timeline view.",
//       "Set dependencies between tasks.",
//       "Identify overlaps and deadlines quickly.",
//       "Adjust schedules dynamically.",
//       "Keep everything aligned for delivery.",
//     ],
//   },
//   "Eisenhower Matrix": {
//     title: " Eisenhower Matrix",
//     image: "/home/homepage12.jpg",
//     points: [
//       "Sort tasks by urgency and importance.",
//       "Focus on what really matters.",
//       "Avoid getting stuck in low-priority work.",
//       "Develop effective time management skills.",
//       "Boost clarity and decision-making.",
//     ],
//   },
//   "Sticky Note": {
//     title: "Sticky Notes",
//     image: "/home/homepage13.jpg",
//     points: [
//       "Jot down ideas instantly.",
//       "Keep reminders visible at all times.",
//       "Organize thoughts flexibly.",
//       "Pin notes to boards or projects.",
//       "Turn quick notes into action items.",
//     ],
//   },
// };

// const Home = ({
//   desktopWidth = "830px",
//   desktopHeight = "auto",
//   mobileWidth = "280px",
//   mobileHeight = "530px",
// }) => {
//   // ✅ Active Tab State
//   const [activeTab, setActiveTab] = useState("Calendar");

//   return (
//     <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen">
   

//       {/* Hero Section */}
//       <section className="flex gap-4 flex-col items-center text-center pt-40 px-6">
//         <motion.h1
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-4xl md:text-6xl font-bold text-gray-900 leading-snug"
//         >
//           Stay Organized, Stay Creative.
//         </motion.h1>

//         <motion.p
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-gray-800 mt-3 text-lg max-w-xl"
//         >
//           Join millions of people to capture ideas, organize life, and do
//           something creative.
//         </motion.p>

//         {/* Buttons */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="flex gap-4 mt-8"
//         >
//           <button className="bg-blue-500 text-white px-8 py-3 rounded-full shadow hover:bg-blue-400 transition">
//             Get Started
//           </button>
//           <button className="border border-blue-500 text-blue-600 px-8 py-3 rounded-full hover:bg-blue-50 transition">
//             Download
//           </button>
//         </motion.div>

//         {/* Hero Images */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="relative mt-16 flex flex-col md:flex-row items-center justify-center"
//         >
//           {/* Desktop App Image */}
//           <img
//             src="/home/homepage1.jpg"
//             alt="desktop app"
//             style={{ width: desktopWidth, height: desktopHeight }}
//             className="rounded-3xl shadow-2xl border border-gray-200 md:relative md:left-[-110px]"
//           />

//           {/* Mobile App Image */}
//           <img
//             src="/home/Homepage2.jpg"
//             alt="mobile app"
//             style={{ width: mobileWidth, height: mobileHeight }}
//             className="rounded-3xl shadow-xl border border-gray-200 md:absolute md:right-[-5%] md:bottom-[-30px]"
//           />
//         </motion.div>
//       </section>

//       {/* Awards Section */}
//       <motion.section
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="text-center mt-28 px-6"
//       >
//         <div className="flex flex-wrap justify-center gap-10">
//           {[
//             "homepage7.png",
//             "homepage8.png",
//             "homepage9.png",
//             "homepage10.png",
//           ].map((img, index) => (
//             <img
//               key={index}
//               src={`/home/${img}`}
//               alt={`award-${index + 1}`}
//               className="award-img"
//             />
//           ))}
//         </div>
//       </motion.section>

//       {/* Features Slider */}
//       <FeaturesSlider />

//       {/* ✅ TickTick Features Section with Tabs */}
//       <section className="max-w-7xl mx-auto mt-38 px-9">
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
//             Powerful and intuitive features
//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//             Simplify your daily planning
//           </p>
//         </motion.div>

//         {/* Card with tabs + content */}
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="mt-8 bg-white rounded-3xl shadow-lg px-6 md:px-10 py-10"
//         >
//           {/* Tabs */}
//           <div className="flex flex-wrap justify-center gap-4">
//             {Object.keys(featuresData).map((tab) => (
//               <button
//                 key={tab}
//                 onClick={() => setActiveTab(tab)}
//                 className={`px-6 py-2 rounded-full border transition ${
//                   activeTab === tab
//                     ? "bg-blue-100 text-blue-600 border-blue-200"
//                     : "bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200"
//                 }`}
//               >
//                 {tab}
//               </button>
//             ))}
//           </div>

//           {/* Content */}
//           <div className="flex flex-col md:flex-row items-center gap-10 mt-12">
//             {/* Left - Image */}
//             <div className="flex-1 flex justify-center">
//               <img
//                 src={featuresData[activeTab].image}
//                 alt={activeTab}
//                // className="rounded-2xl shadow-xl border border-gray-200"
//               />
//             </div>

//             {/* Right - Text */}
//             <div className="flex-1">
//               <h3 className="text-[32px] font-semibold text-gray-900 mb-8 leading-snug">
//                 {featuresData[activeTab].title}
//               </h3>
//               <ul className="space-y-5 text-[16px] text-gray-700">
//                 {featuresData[activeTab].points.map((text, index) => (
//                   <li key={index} className="flex items-start gap-3">
//                     <CheckCircle2 className="text-blue-500 w-5 h-5 flex-shrink-0 mt-1" />
//                     <span>{text}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </motion.div>
//       </section>

//       {/* Rich & diverse features */}
//       <section>
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center mt-20 px-6"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
//             Rich and diverse features
//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//             Meet your unique needs
//           </p>
//         </motion.div>
//       </section>
// {/* ✅ Sync Across Platforms Section */}
// <motion.section
//   variants={fadeInUp}
//   initial="hidden"
//   whileInView="show"
//   viewport={{ once: true }}
//   className="flex justify-center mt-32 px-6"
// >
//   {/* Outer Card */}
//   <div
//     className="relative bg-blue-600 text-white rounded-3xl flex flex-col md:flex-row items-center gap-10 overflow-hidden"
//     style={{ width: "1200px", height: "605px" }}
//   >
//     {/* Background Circle Pattern 1 */}
//     <div className="absolute top-0 left-0 w-full h-full">
//       <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] rounded-full bg-blue-500 opacity-20"></div>
//       <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full bg-blue-400 opacity-10"></div>
//       <div className="absolute bottom-[-150px] right-[-150px] w-[500px] h-[500px] rounded-full bg-blue-500 opacity-10"></div>
//     </div>

//     {/* Background Circle Pattern 2 */}
//     <div className="absolute top-0 left-0 w-full h-full">
//       <div className="absolute left-[200px] w-[600px] h-[600px] rounded-full bg-blue-500 opacity-20"></div>
//       <div className="absolute left-[100px] w-[400px] h-[400px] rounded-full bg-blue-400 opacity-10"></div>
//       <div className="absolute left-[150px] w-[500px] h-[500px] rounded-full bg-blue-500 opacity-10"></div>
//     </div>

//     {/* Background Circle Pattern 3 */}
//     <div className="absolute top-0 left-0 w-full h-full">
//       <div className="absolute top-[200px] left-[-200px] w-[600px] h-[600px] rounded-full bg-blue-600 opacity-20"></div>
//       <div className="absolute top-[100px] left-[-100px] w-[400px] h-[400px] rounded-full bg-blue-400 opacity-10"></div>
//       <div className="absolute bottom-[150px] right-[-150px] w-[500px] h-[500px] rounded-full bg-blue-500 opacity-10"></div>
//     </div>

//     {/* Left Side - Text */}
//     <div className="flex-1 px-8 md:px-16 relative z-10">
//       <h2 className="text-3xl md:text-4xl font-bold">
//         Sync across all platforms
//       </h2>
//       <p className="text-lg mt-4 text-blue-100 leading-relaxed max-w-md">
//         Whether it's your phone, computer, tablet, or watch, TickTick offers
//         real-time sync and seamless connection.
//       </p>
//       <button className="mt-8 border border-white rounded-full px-8 py-3 hover:bg-white hover:text-blue-600 transition">
//         Download
//       </button>
//     </div>

//     {/* Right Side - Image (Zoomed) */}
//     <div className="flex-1 flex justify-center relative z-10">
//       <motion.img
//         src="/home/Homepage6.png"
//         alt="Sync across platforms"
//         className="rounded-3xl object-contain cursor-grab active:cursor-grabbing"
//         style={{ width: "1300px", height: "auto" }} // 👈 Easily change width/height
//         drag
//         dragConstraints={{ left: 0, right: 0 }}
//         whileHover={{ scale: 1.05 }}
//         transition={{ type: "spring", stiffness: 200, damping: 20 }}
//       />
//     </div>
//   </div>
// </motion.section>




//       {/* Recommended by top media */}
//       <section>
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center mt-20 px-6"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
//             Recommended by top media
//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//             Standing out among other apps
//           </p>
//         </motion.div>
//       </section>

//       {/* ✅ Featured In Section */}
//       <motion.section
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="max-w-6xl mx-auto mt-24 px-6"
//       >
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center justify-items-center">
//           {[
//             "media1.png",
//             "media2.png",
//             "media3.png",
//             "media4.png",
//             "media5.png",
//             "media6.png",
//             "media7.png",
//             "media8.png",
//             // "androidauthority.png",
//             // "makeuseof.png",
//           ].map((logo, i) => (
//             <img
//               key={i}
//               src={`/home/${logo}`}
//               alt={`logo-${i}`}
//               className="h-10 object-contain grayscale hover:grayscale-0 transition"
//             />
//           ))}
//         </div>
//       </motion.section>

//       {/* Highly rated by users */}
//       <section>
//         <motion.div
//           variants={fadeInUp}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="text-center mt-20 px-6"
//         >
//           <h2 className="text-blue-600 font-bold text-2xl md:text-3xl">
//             Highly rated by users
//           </h2>
//           <p className="text-gray-800 text-lg md:text-xl mt-2">
//             Ongoing updates to stay preferred
//           </p>
//         </motion.div>
//       </section>

//       {/* ✅ Reviews */}
//       <ReviewSlider />

//       {/* ✅ Final Call To Action Section */}
//       <motion.section
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="text-center mt-32 mb-24 px-6"
//       >
//         <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
//           Ready to be more productive?
//         </h2>

//         <div className="flex justify-center gap-4 mt-8">
//           <button className="bg-blue-500 text-white px-8 py-3 rounded-full shadow hover:bg-blue-400 transition">
//             Get Started
//           </button>
//           <button className="border border-blue-500 text-blue-600 px-8 py-3 rounded-full hover:bg-blue-50 transition">
//             Download
//           </button>
//         </div>
//       </motion.section>

     
//     </div>
//   );
// };

// export default Home;




"use client";
import React, { useState } from "react";

import FeaturesSlider from "./Slider";
import Footer from "./Footer";
import ReviewSlider from "./ReviewSlider";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react"; // ✅ Tick icon

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

// ✅ Tabs Data
const featuresData = {
  Calendar: {
    title: "Efficient Calendar Views",
    image: "/home/Homepage6.jpg",
    points: [
      "Monthly View gives a clear overall layout.",
      "Weekly View clarifies busy and free intervals.",
      "Agenda View ensures tasks are executed in order.",
      "Multi-Day View enables dynamic adjustments.",
      "Multi-Week View lets you shift weeks for changes.",
    ],
  },
  Kanban: {
    title: "Organize with Kanban Boards",
    image: "/home/homepage14.jpg",
    points: [
      "Visualize tasks in customizable boards.",
      "Drag and drop to update progress easily.",
      "Track workflows across multiple projects.",
      "Improve productivity with clear stages.",
      "Collaborate seamlessly with teammates.",
    ],
  },
  Timeline: {
    title: "Stay on Track with Timeline",
    image: "/home/homepage11.jpg",
    points: [
      "Plan projects with a clear timeline view.",
      "Set dependencies between tasks.",
      "Identify overlaps and deadlines quickly.",
      "Adjust schedules dynamically.",
      "Keep everything aligned for delivery.",
    ],
  },
  "Eisenhower Matrix": {
    title: " Eisenhower Matrix",
    image: "/home/homepage12.jpg",
    points: [
      "Sort tasks by urgency and importance.",
      "Focus on what really matters.",
      "Avoid getting stuck in low-priority work.",
      "Develop effective time management skills.",
      "Boost clarity and decision-making.",
    ],
  },
  "Sticky Note": {
    title: "Sticky Notes",
    image: "/home/homepage13.jpg",
    points: [
      "Jot down ideas instantly.",
      "Keep reminders visible at all times.",
      "Organize thoughts flexibly.",
      "Pin notes to boards or projects.",
      "Turn quick notes into action items.",
    ],
  },
};

const Home = ({
  desktopWidth = "830px",
  desktopHeight = "auto",
  mobileWidth = "280px",
  mobileHeight = "530px",
}) => {
  // ✅ Active Tab State
  const [activeTab, setActiveTab] = useState("Calendar");

  return (
    <div 
      className="min-h-screen"
      style={{ 
        background: 'linear-gradient(to bottom, #F9FAFB, #FFFFFF)'
      }}
    >
      {/* Hero Section */}
      <section className="flex gap-4 flex-col items-center text-center pt-40 px-6">
        <motion.h1
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold leading-snug"
          style={{ 
            color: '#111827',
            fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
          }}
        >
          Stay Organized, Stay Creative.
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-3 text-lg max-w-xl"
          style={{ 
            color: '#6B7280',
            fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
          }}
        >
          Join millions of people to capture ideas, organize life, and do
          something creative.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex gap-4 mt-8"
        >
          <button 
            className="px-8 py-3 rounded-full shadow transition text-white"
            style={{ 
              backgroundColor: '#4F46E5',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#3730A3'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#4F46E5'}
          >
            Get Started
          </button>
          <button 
            className="px-8 py-3 rounded-full transition"
            style={{ 
              border: '1px solid #4F46E5',
              color: '#4F46E5',
              backgroundColor: 'transparent',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#EEF2FF'}
            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
          >
            Download
          </button>
        </motion.div>

        {/* Hero Images */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative mt-16 flex flex-col md:flex-row items-center justify-center"
        >
          {/* Desktop App Image */}
          <img
            src="/home/homepage1.jpg"
            alt="desktop app"
            style={{ width: desktopWidth, height: desktopHeight, borderColor: '#E5E7EB' }}
            className="rounded-3xl shadow-2xl border md:relative md:left-[-110px]"
          />

          {/* Mobile App Image */}
          <img
            src="/home/Homepage2.jpg"
            alt="mobile app"
            style={{ width: mobileWidth, height: mobileHeight, borderColor: '#E5E7EB' }}
            className="rounded-3xl shadow-xl border md:absolute md:right-[-5%] md:bottom-[-30px]"
          />
        </motion.div>
      </section>

      {/* Awards Section */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="text-center mt-28 px-6"
      >
        <div className="flex flex-wrap justify-center gap-10">
          {[
            "homepage7.png",
            "homepage8.png",
            "homepage9.png",
            "homepage10.png",
          ].map((img, index) => (
            <img
              key={index}
              src={`/home/${img}`}
              alt={`award-${index + 1}`}
              className="award-img"
            />
          ))}
        </div>
      </motion.section>

      {/* Features Slider */}
      <FeaturesSlider />

      {/* ✅ TickTick Features Section with Tabs */}
      <section className="max-w-7xl mx-auto mt-38 px-9">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 
            className="font-bold text-2xl md:text-3xl"
            style={{ 
              color: '#4F46E5',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
          >
            Powerful and intuitive features
          </h2>
          <p 
            className="text-lg md:text-xl mt-2"
            style={{ 
              color: '#6B7280',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
          >
            Simplify your daily planning
          </p>
        </motion.div>

        {/* Card with tabs + content */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-8 rounded-3xl shadow-lg px-6 md:px-10 py-10"
          style={{ backgroundColor: '#FFFFFF' }}
        >
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4">
            {Object.keys(featuresData).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full border transition`}
                style={{
                  backgroundColor: activeTab === tab ? '#EEF2FF' : '#F3F4F6',
                  color: activeTab === tab ? '#4F46E5' : '#6B7280',
                  borderColor: activeTab === tab ? '#C7D2FE' : '#E5E7EB',
                  fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== tab) {
                    e.target.style.backgroundColor = '#F9FAFB';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== tab) {
                    e.target.style.backgroundColor = '#F3F4F6';
                  }
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex flex-col md:flex-row items-center gap-10 mt-12">
            {/* Left - Image */}
            <div className="flex-1 flex justify-center">
              <img
                src={featuresData[activeTab].image}
                alt={activeTab}
              />
            </div>

            {/* Right - Text */}
            <div className="flex-1">
              <h3 
                className="text-[32px] font-semibold mb-8 leading-snug"
                style={{ 
                  color: '#111827',
                  fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
                }}
              >
                {featuresData[activeTab].title}
              </h3>
              <ul className="space-y-5 text-[16px]">
                {featuresData[activeTab].points.map((text, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: '#4F46E5' }} />
                    <span 
                      style={{ 
                        color: '#6B7280',
                        fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
                      }}
                    >
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Rich & diverse features */}
      <section>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mt-20 px-6"
        >
          <h2 
            className="font-bold text-2xl md:text-3xl"
            style={{ 
              color: '#4F46E5',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
          >
            Rich and diverse features
          </h2>
          <p 
            className="text-lg md:text-xl mt-2"
            style={{ 
              color: '#6B7280',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
          >
            Meet your unique needs
          </p>
        </motion.div>
      </section>

      {/* ✅ Sync Across Platforms Section */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="flex justify-center mt-32 px-6"
      >
        {/* Outer Card */}
        <div
          className="relative text-white rounded-3xl flex flex-col md:flex-row items-center gap-10 overflow-hidden"
          style={{ 
            width: "1200px", 
            height: "605px",
            backgroundColor: '#4F46E5'
          }}
        >
          {/* Background Circle Pattern 1 */}
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] rounded-full opacity-20" style={{ backgroundColor: '#6366F1' }}></div>
            <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full opacity-10" style={{ backgroundColor: '#8B5CF6' }}></div>
            <div className="absolute bottom-[-150px] right-[-150px] w-[500px] h-[500px] rounded-full opacity-10" style={{ backgroundColor: '#6366F1' }}></div>
          </div>

          {/* Background Circle Pattern 2 */}
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute left-[200px] w-[600px] h-[600px] rounded-full opacity-20" style={{ backgroundColor: '#6366F1' }}></div>
            <div className="absolute left-[100px] w-[400px] h-[400px] rounded-full opacity-10" style={{ backgroundColor: '#8B5CF6' }}></div>
            <div className="absolute left-[150px] w-[500px] h-[500px] rounded-full opacity-10" style={{ backgroundColor: '#6366F1' }}></div>
          </div>

          {/* Background Circle Pattern 3 */}
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-[200px] left-[-200px] w-[600px] h-[600px] rounded-full opacity-20" style={{ backgroundColor: '#4F46E5' }}></div>
            <div className="absolute top-[100px] left-[-100px] w-[400px] h-[400px] rounded-full opacity-10" style={{ backgroundColor: '#8B5CF6' }}></div>
            <div className="absolute bottom-[150px] right-[-150px] w-[500px] h-[500px] rounded-full opacity-10" style={{ backgroundColor: '#6366F1' }}></div>
          </div>

          {/* Left Side - Text */}
          <div className="flex-1 px-8 md:px-16 relative z-10">
            <h2 
              className="text-3xl md:text-4xl font-bold"
              style={{ 
                color: '#FFFFFF',
                fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
              }}
            >
              Sync across all platforms
            </h2>
            <p 
              className="text-lg mt-4 leading-relaxed max-w-md"
              style={{ 
                color: '#C7D2FE',
                fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
              }}
            >
              Whether it's your phone, computer, tablet, or watch, TickTick offers
              real-time sync and seamless connection.
            </p>
            <button 
              className="mt-8 border rounded-full px-8 py-3 transition"
              style={{ 
                borderColor: '#FFFFFF',
                color: '#FFFFFF',
                backgroundColor: 'transparent',
                fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#FFFFFF';
                e.target.style.color = '#4F46E5';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#FFFFFF';
              }}
            >
              Download
            </button>
          </div>

          {/* Right Side - Image (Zoomed) */}
          <div className="flex-1 flex justify-center relative z-10">
            <motion.img
              src="/home/Homepage6.png"
              alt="Sync across platforms"
              className="rounded-3xl object-contain cursor-grab active:cursor-grabbing"
              style={{ width: "1300px", height: "auto" }} // 👈 Easily change width/height
              drag
              dragConstraints={{ left: 0, right: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            />
          </div>
        </div>
      </motion.section>

      {/* Recommended by top media */}
      <section>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mt-20 px-6"
        >
          <h2 
            className="font-bold text-2xl md:text-3xl"
            style={{ 
              color: '#4F46E5',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
          >
            Recommended by top media
          </h2>
          <p 
            className="text-lg md:text-xl mt-2"
            style={{ 
              color: '#6B7280',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
          >
            Standing out among other apps
          </p>
        </motion.div>
      </section>

      {/* ✅ Featured In Section */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto mt-24 px-6"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center justify-items-center">
          {[
            "media1.png",
            "media2.png",
            "media3.png",
            "media4.png",
            "media5.png",
            "media6.png",
            "media7.png",
            "media8.png",
          ].map((logo, i) => (
            <img
              key={i}
              src={`/home/${logo}`}
              alt={`logo-${i}`}
              className="h-10 object-contain grayscale hover:grayscale-0 transition"
            />
          ))}
        </div>
      </motion.section>

      {/* Highly rated by users */}
      <section>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mt-20 px-6"
        >
          <h2 
            className="font-bold text-2xl md:text-3xl"
            style={{ 
              color: '#4F46E5',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
          >
            Highly rated by users
          </h2>
          <p 
            className="text-lg md:text-xl mt-2"
            style={{ 
              color: '#6B7280',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
          >
            Ongoing updates to stay preferred
          </p>
        </motion.div>
      </section>

      {/* ✅ Reviews */}
      <ReviewSlider />

      {/* ✅ Final Call To Action Section */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="text-center mt-32 mb-24 px-6"
      >
        <h2 
          className="text-2xl md:text-3xl font-bold"
          style={{ 
            color: '#111827',
            fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
          }}
        >
          Ready to be more productive?
        </h2>

        <div className="flex justify-center gap-4 mt-8">
          <button 
            className="px-8 py-3 rounded-full shadow transition text-white"
            style={{ 
              backgroundColor: '#4F46E5',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#3730A3'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#4F46E5'}
          >
            Get Started
          </button>
          <button 
            className="px-8 py-3 rounded-full transition"
            style={{ 
              border: '1px solid #4F46E5',
              color: '#4F46E5',
              backgroundColor: 'transparent',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#EEF2FF'}
            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
          >
            Download
          </button>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;