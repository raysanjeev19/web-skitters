import React, { useState } from "react";
import { motion } from "framer-motion";

const Download = () => {
  const [hoveredPlatform, setHoveredPlatform] = useState(null);

  const platforms = [
    {
      id: "ios",
      name: "iOS & iPadOS",
      icon: (
        <svg className="w-16 h-16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
        </svg>
      ),
      downloadIcon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      hoverBg: "bg-blue-500"
    },
    {
      id: "android",
      name: "Android",
      icon: (
        <svg className="w-16 h-16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0001.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1518-.5703.416.416 0 00-.5703.1518l-2.0223 3.503C15.5902 8.2439 13.8533 7.8508 12 7.8508s-3.5902.3931-5.1367 1.0989L4.841 5.4467a.4161.4161 0 00-.5703-.1518.4161.4161 0 00-.1518.5703l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396"/>
        </svg>
      ),
      downloadIcon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      color: "text-green-500",
      bgColor: "bg-green-50",
      hoverBg: "bg-green-500"
    },
    {
      id: "windows",
      name: "Windows",
      icon: (
        <svg className="w-16 h-16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.351"/>
        </svg>
      ),
      downloadIcon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      hoverBg: "bg-blue-600"
    },
    {
      id: "macos",
      name: "macOS",
      icon: (
        <svg className="w-16 h-16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987c6.62 0 11.987-5.367 11.987-11.987C24.004 5.367 18.637.001 12.017.001zM8.232 8.85c0-.831.671-1.502 1.5-1.502c.829 0 1.5.671 1.5 1.502s-.671 1.5-1.5 1.5c-.829.001-1.5-.669-1.5-1.5zm7.036 0c0-.831.671-1.502 1.5-1.502s1.5.671 1.5 1.502s-.671 1.5-1.5 1.5s-1.5-.669-1.5-1.5zM12.017 18.188c-1.867 0-3.582-.729-4.848-2.045l.732-.732c1.008 1.045 2.408 1.694 4.116 1.694s3.108-.65 4.116-1.694l.732.732c-1.267 1.316-2.981 2.045-4.848 2.045z"/>
        </svg>
      ),
      downloadIcon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      color: "text-gray-700",
      bgColor: "bg-gray-50",
      hoverBg: "bg-gray-700"
    },
    {
      id: "linux",
      name: "Linux",
      icon: (
        <svg className="w-16 h-16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a3.61 3.61 0 00.742 2.165c.158.24.499.629.926.619.427-.01 1.316-.955 2.4-2.094.147-.155.267-.32.39-.5.5 3.076 2.221 4.9 3.41 6.12 1.15 1.184 2.702 1.867 4.566 1.867 1.864 0 3.416-.683 4.566-1.867 1.189-1.22 2.91-3.044 3.41-6.12.123.18.243.345.39.5 1.084 1.139 1.973 2.084 2.4 2.094.427.01.768-.379.926-.619.302-.462.556-1.08.742-2.165.123-.805-.009-1.657-.287-2.489-.589-1.771-1.831-3.47-2.716-4.521-.75-1.067-.974-1.928-1.05-3.02-.065-1.491 1.056-5.965-3.17-6.298-.165-.013-.325-.021-.48-.021z"/>
        </svg>
      ),
      downloadIcon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      hoverBg: "bg-yellow-600"
    },
    {
      id: "extension",
      name: "Extension",
      icon: (
        <div className="grid grid-cols-2 gap-1 w-16 h-16">
          <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center">
            <span className="text-xs text-white font-bold">G</span>
          </div>
          <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
            <span className="text-xs text-white font-bold">C</span>
          </div>
          <div className="w-5 h-5 rounded-full bg-red-400 flex items-center justify-center">
            <span className="text-xs text-white font-bold">F</span>
          </div>
          <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
            <span className="text-xs text-white font-bold">M</span>
          </div>
        </div>
      ),
      downloadIcon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      hoverBg: "bg-purple-500"
    }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -50 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 50 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  return (
    <section className="w-full py-20 bg-gradient-to-br from-blue-100 via-red-50 via-yellow-50 to-white relative overflow-hidden">
      {/* Gradient Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-red-500/5 via-yellow-500/5 to-white/10"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 py-4">
            Use TickTick across all platforms
          </h2>
          <p className="text-xl font-semibold text-gray-700">
            Enjoy powerful features on all platforms, or use our{" "}
            <span className="text-blue-500 underline cursor-pointer hover:text-blue-600">
              web app
            </span>
          </p>
        </motion.div>

        {/* Platform Cards */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 mx-auto max-w-6xl"
        >
          {platforms.map((platform, index) => (
            <motion.div
              key={platform.id}
              className="flex flex-col items-center group cursor-pointer"
              onMouseEnter={() => setHoveredPlatform(platform.id)}
              onMouseLeave={() => setHoveredPlatform(null)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Card - Only Logo */}
              <div className={`
                relative overflow-hidden rounded-2xl w-26 h-26 flex items-center justify-center
                transition-all duration-300 ease-in-out shadow-xl
                ${hoveredPlatform === platform.id 
                  ? 'bg-white text-blue-500 shadow-3xl' 
                  : `bg-white ${platform.color} hover:shadow-2xl`
                }
              `}>
                
                {/* Icon/Download Arrow Animation */}
                <motion.div
                  animate={{
                    scale: hoveredPlatform === platform.id ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center justify-center"
                >
                  {hoveredPlatform === platform.id ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="text-blue-500"
                    >
                      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </motion.div>
                  ) : (
                    <motion.div
                      className="w-16 h-16"
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center' 
                      }}
                    >
                      {platform.icon}
                    </motion.div>
                  )}
                </motion.div>
              </div>

              {/* Platform Name - Outside Card */}
              <motion.div
                className="mt-4 text-center"
                animate={{
                  opacity: 1,
                }}
                transition={{ duration: 0.2 }}
              >
                <h3 className="text-sm font-semibold text-gray-700">
                  {hoveredPlatform === platform.id ? 'Download' : platform.name}
                </h3>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info - Bottom Section */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg transition-all duration-300 hover:bg-white/90 border border-white/50">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">
              Syncs across all your devices instantly
            </span>
          </div>
        </motion.div>
<section>
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="flex justify-center"
  >
    <img src="./home/Homepage6.png" alt="Homepage Preview" />
  </motion.div>
</section>

      </div>
    </section>
  );
};

export default Download;