import React from "react";
import { motion } from "framer-motion";

const Resource = () => {
  const resourceArticles = [
    {
      id: 1,
      title: "ADHD Daily Routine Guide: Time Management Strategies That Actually Work",
      description: "Time can be slippery when you have ADHD. You might lose track of it, underestimate how long tasks will take, or struggle to stick to a schedule. This can make daily routines feel overwhelming and chaotic.",
      image: "./homepage/adhd-routine.png", // Replace with your actual image path
      category: "Time Management",
      readTime: "5 min read",
      gradient: "from-blue-400 to-purple-500"
    },
    {
      id: 2,
      title: "How I Use TickTick's Calendar to Stay Organized",
      description: "Why a Calendar Changed Everything Not long ago, my days felt like constant chaos. I'd remember that important meeting 5 minutes before it started, forget about deadlines until the last minute.",
      image: "./homepage/calendar-guide.png", // Replace with your actual image path
      category: "Organization",
      readTime: "4 min read",
      gradient: "from-indigo-400 to-blue-500"
    },
    {
      id: 3,
      title: "Mastering Your To-Do List: The Ultimate Guide to Boosting Productivity",
      description: "In today's fast-moving world, we are constantly juggling work projects, household responsibilities, and personal goals. Without a clear system to track and prioritize our tasks.",
      image: "./homepage/todo-guide.png", // Replace with your actual image path
      category: "Productivity",
      readTime: "6 min read",
      gradient: "from-cyan-400 to-teal-500"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    rest: { scale: 1 },
    hover: { 
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const cardHoverVariants = {
    rest: { 
      y: 0, 
      boxShadow: "0 10px 25px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" 
    },
    hover: { 
      y: -8, 
      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 25px 50px -12px rgba(0, 0, 0, 0.15)",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="w-full py-35 bg-gradient-to-br from-red-100 via-blue-100 via-yellow-100 to-white">
      <div className="max-w-7xl mx-auto px-6 ">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Productivity Hub
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover practical strategies to manage your time and organize your life more effectively.
          </p>
        </motion.div>

        {/* Articles Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {resourceArticles.map((article, index) => (
            <motion.article
              key={article.id}
              variants={cardVariants}
              whileHover="hover"
              initial="rest"
              className="group cursor-pointer"
              onClick={() => handleArticleClick(article.title)}
            >
              <motion.div
                variants={cardHoverVariants}
                className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 h-full flex flex-col"
              >
                {/* Image Container */}
                <div className="relative overflow-hidden h-64">
                  <motion.div
                    variants={imageVariants}
                    className="w-full h-full"
                  >
                    {/* Random mountain images */}
                    <div className="w-full h-full relative">
                      {index === 0 && (
                        <div className="w-full h-full bg-gradient-to-b from-indigo-500 to-teal-500 relative overflow-hidden">
                          {/* Mountain range with snow peaks */}
                          <svg className="absolute bottom-0 w-full h-full" viewBox="0 0 400 200" fill="none">
                            <path d="M0 200 L45 90 L90 110 L135 65 L180 85 L225 45 L270 75 L315 55 L360 70 L400 60 L400 200 Z" 
                                  fill="rgba(59, 130, 246, 0.9)"/>
                            <path d="M0 200 L75 135 L120 150 L165 100 L210 120 L255 80 L300 100 L345 90 L400 95 L400 200 Z" 
                                  fill="rgba(6, 182, 212, 0.7)"/>
                            {/* Snow caps */}
                            <path d="M225 45 L240 55 L255 50 L270 60 L285 55 L300 65" 
                                  stroke="white" strokeWidth="3" fill="none"/>
                          </svg>
                          {/* Aurora effect */}
                          <motion.div
                            animate={{ opacity: [0.3, 0.7, 0.3] }}
                            transition={{ duration: 5, repeat: Infinity }}
                            className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-green-300/30 to-transparent"
                          />
                          {/* Moon */}
                          <motion.div
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 6, repeat: Infinity }}
                            className="absolute top-6 right-8 w-10 h-10 bg-gray-100 rounded-full shadow-lg"
                          />
                        </div>
                      )}
                      
                      {index === 1 && (
                        <div className="w-full h-full bg-gradient-to-b from-emerald-400 to-lime-500 relative overflow-hidden">
                          {/* Forest mountains */}
                          <svg className="absolute bottom-0 w-full h-full" viewBox="0 0 400 200" fill="none">
                            <path d="M0 200 L35 120 L70 135 L105 95 L140 110 L175 75 L210 95 L245 65 L280 85 L315 70 L350 80 L385 75 L400 80 L400 200 Z" 
                                  fill="rgba(34, 197, 94, 0.8)"/>
                            <path d="M0 200 L55 150 L90 165 L125 125 L160 140 L195 105 L230 125 L265 100 L300 115 L335 105 L370 110 L400 105 L400 200 Z" 
                                  fill="rgba(132, 204, 22, 0.6)"/>
                          </svg>
                          {/* Trees */}
                          <motion.div
                            animate={{ sway: [0, 3, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute bottom-16 left-8"
                          >
                            <div className="w-2 h-8 bg-amber-700"></div>
                            <div className="w-6 h-6 bg-green-600 rounded-full -mt-2 -ml-2"></div>
                          </motion.div>
                          {/* Sun rays */}
                          <motion.div
                            animate={{ rotate: [0, 180, 360] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute top-4 right-4 w-8 h-8"
                          >
                            <div className="w-full h-full bg-yellow-300 rounded-full">
                              <div className="absolute top-0 left-1/2 w-0.5 h-2 bg-yellow-400 -translate-x-1/2 -translate-y-2"></div>
                              <div className="absolute bottom-0 left-1/2 w-0.5 h-2 bg-yellow-400 -translate-x-1/2 translate-y-2"></div>
                              <div className="absolute left-0 top-1/2 w-2 h-0.5 bg-yellow-400 -translate-x-2 -translate-y-1/2"></div>
                              <div className="absolute right-0 top-1/2 w-2 h-0.5 bg-yellow-400 translate-x-2 -translate-y-1/2"></div>
                            </div>
                          </motion.div>
                        </div>
                      )}
                      
                      {index === 2 && (
                        <div className="w-full h-full bg-gradient-to-b from-rose-400 to-orange-500 relative overflow-hidden">
                          {/* Desert mountains */}
                          <svg className="absolute bottom-0 w-full h-full" viewBox="0 0 400 200" fill="none">
                            <path d="M0 200 L50 130 L100 145 L150 105 L200 125 L250 85 L300 115 L350 95 L400 105 L400 200 Z" 
                                  fill="rgba(251, 113, 133, 0.8)"/>
                            <path d="M0 200 L80 160 L130 175 L180 135 L230 155 L280 115 L330 145 L380 125 L400 135 L400 200 Z" 
                                  fill="rgba(249, 115, 22, 0.6)"/>
                          </svg>
                          {/* Cactus */}
                          <div className="absolute bottom-20 left-12">
                            <div className="w-3 h-12 bg-green-500 rounded-full"></div>
                            <div className="w-2 h-6 bg-green-500 rounded-full absolute top-2 -left-2"></div>
                            <div className="w-2 h-4 bg-green-500 rounded-full absolute top-6 -right-1"></div>
                          </div>
                          {/* Heat waves */}
                          <motion.div
                            animate={{ 
                              scaleY: [1, 1.2, 1],
                              opacity: [0.3, 0.6, 0.3]
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-orange-300/40 to-transparent"
                          />
                          {/* Desert sun */}
                          <motion.div
                            animate={{ 
                              scale: [1, 1.1, 1],
                              rotate: [0, 360]
                            }}
                            transition={{ 
                              scale: { duration: 4, repeat: Infinity },
                              rotate: { duration: 15, repeat: Infinity, ease: "linear" }
                            }}
                            className="absolute top-8 right-8 w-12 h-12 bg-yellow-400 rounded-full shadow-xl"
                          />
                        </div>
                      )}
                    </div>
                  </motion.div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                    {article.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                    {article.description}
                  </p>
                  
                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-xs text-gray-500 font-medium">
                      {article.readTime}
                    </span>
                    
                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center text-blue-600 text-sm font-semibold group-hover:text-blue-700"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleArticleClick(article.title);
                      }}
                    >
                      Read More
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>

        {/* Second Row of Articles */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
        >
          {[
            {
              id: 4,
              title: "12 Time Management Tips You Need to Master in 2025",
              description: "From optimizing your daily routine to achieving long-term goals, we've gathered 12 time management strategies that will transform your productivity in the new year.",
              category: "Time Management",
              readTime: "7 min read",
              gradient: "from-indigo-600 to-purple-600"
            },
            {
              id: 5,
              title: "Deep Work Explained: How to Stay Focused in a Distracted World",
              description: "In the age of information overload, our attention is constantly being fragmented by countless trivial notifications, social media updates, and digital interruptions.",
              category: "Focus",
              readTime: "8 min read",
              gradient: "from-teal-500 to-cyan-600"
            },
            {
              id: 6,
              title: "10 Proven Task Management Tips to Boost Productivity",
              description: "Does your to-do list feel like an endless mountain, no matter how hard you climb, the peak remains out of reach? You're not alone in this struggle with task management.",
              category: "Task Management",
              readTime: "5 min read",
              gradient: "from-purple-600 to-pink-600"
            }
          ].map((article, index) => (
            <motion.article
              key={article.id}
              variants={cardVariants}
              whileHover="hover"
              initial="rest"
              className="group cursor-pointer"
              onClick={() => handleArticleClick(article.title)}
            >
              <motion.div
                variants={cardHoverVariants}
                className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 h-full flex flex-col"
              >
                {/* Image Container */}
                <div className="relative overflow-hidden h-64">
                  <motion.div
                    variants={imageVariants}
                    className="w-full h-full"
                  >
                    {/* Random placeholder illustrations */}
                    <div className={`w-full h-full bg-gradient-to-br ${article.gradient} flex items-center justify-center relative`}>
                      {index === 0 && (
                        <div className="relative">
                          {/* 2025 Calendar illustration */}
                          <div className="w-40 h-32 bg-white/20 rounded-2xl flex flex-col items-center justify-center relative">
                            <div className="w-24 h-20 bg-white/40 rounded-lg flex flex-col">
                              <div className="h-6 bg-white/60 rounded-t-lg flex items-center justify-center">
                                <span className="text-xs font-bold text-indigo-800">2025</span>
                              </div>
                              <div className="flex-1 grid grid-cols-4 gap-1 p-2">
                                {[...Array(8)].map((_, i) => (
                                  <div key={i} className={`w-2 h-2 rounded-sm ${i < 3 ? 'bg-green-400' : 'bg-white/60'}`}></div>
                                ))}
                              </div>
                            </div>
                            {/* Floating checkmarks */}
                            <motion.div
                              animate={{ 
                                y: [0, -15, 0],
                                rotate: [0, 10, 0]
                              }}
                              transition={{ 
                                duration: 4, 
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                              className="absolute -top-4 -right-6 w-8 h-8 bg-green-400/80 rounded-full flex items-center justify-center"
                            >
                              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                              </svg>
                            </motion.div>
                            <motion.div
                              animate={{ 
                                scale: [1, 1.2, 1],
                                opacity: [0.8, 1, 0.8]
                              }}
                              transition={{ 
                                duration: 3, 
                                repeat: Infinity,
                                delay: 1
                              }}
                              className="absolute -bottom-2 -left-4 w-6 h-6 bg-orange-400/70 rounded-full flex items-center justify-center"
                            >
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                              </svg>
                            </motion.div>
                          </div>
                        </div>
                      )}
                      
                      {index === 1 && (
                        <div className="relative">
                          {/* Deep work illustration */}
                          <div className="w-40 h-32 bg-white/20 rounded-2xl flex items-center justify-center relative">
                            {/* Person at computer */}
                            <div className="w-20 h-24 bg-white/40 rounded-lg relative">
                              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gray-700 rounded-full"></div>
                              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-12 h-8 bg-blue-400 rounded-md"></div>
                              {/* Screen glow */}
                              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-2 bg-cyan-300/60 rounded-full blur-sm"></div>
                            </div>
                            {/* Focus indicators */}
                            <motion.div
                              animate={{ 
                                opacity: [0.5, 1, 0.5],
                                scale: [1, 1.1, 1]
                              }}
                              transition={{ 
                                duration: 2, 
                                repeat: Infinity
                              }}
                              className="absolute -top-6 left-4 w-4 h-4 bg-yellow-300/80 rounded-full"
                            />
                            <motion.div
                              animate={{ 
                                opacity: [0.5, 1, 0.5],
                                scale: [1, 1.1, 1]
                              }}
                              transition={{ 
                                duration: 2, 
                                repeat: Infinity,
                                delay: 0.5
                              }}
                              className="absolute -top-2 right-6 w-3 h-3 bg-green-300/80 rounded-full"
                            />
                          </div>
                        </div>
                      )}
                      
                      {index === 2 && (
                        <div className="relative">
                          {/* Task management hourglass */}
                          <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center relative">
                            {/* Hourglass shape */}
                            <div className="relative">
                              <div className="w-16 h-8 bg-yellow-300/60 rounded-t-full"></div>
                              <div className="w-4 h-4 bg-yellow-400/80 mx-auto relative">
                                <motion.div
                                  animate={{ 
                                    scaleY: [1, 0.5, 1],
                                    opacity: [1, 0.7, 1]
                                  }}
                                  transition={{ 
                                    duration: 3, 
                                    repeat: Infinity
                                  }}
                                  className="w-full h-full bg-yellow-500 rounded-sm"
                                />
                              </div>
                              <div className="w-16 h-8 bg-purple-300/60 rounded-b-full"></div>
                              {/* Floating particles */}
                              <motion.div
                                animate={{ 
                                  y: [0, 20, 0],
                                  opacity: [1, 0, 1]
                                }}
                                transition={{ 
                                  duration: 2, 
                                  repeat: Infinity,
                                  ease: "linear"
                                }}
                                className="absolute top-4 left-1/2 w-1 h-1 bg-yellow-400 rounded-full"
                              />
                            </div>
                            {/* Productivity indicators */}
                            <motion.div
                              animate={{ 
                                rotate: [0, 360]
                              }}
                              transition={{ 
                                duration: 8, 
                                repeat: Infinity,
                                ease: "linear"
                              }}
                              className="absolute -top-4 -right-4 w-8 h-8 border-2 border-pink-300 rounded-full flex items-center justify-center"
                            >
                              <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                            </motion.div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                    {article.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                    {article.description}
                  </p>
                  
                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-xs text-gray-500 font-medium">
                      {article.readTime}
                    </span>
                    
                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center text-blue-600 text-sm font-semibold group-hover:text-blue-700"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleArticleClick(article.title);
                      }}
                    >
                      Read More
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>

        {/* More Button - Beautifully Designed */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover="hover"
            whileTap="tap"
            variants={{
              hover: { 
                scale: 1.05,
                boxShadow: "0 20px 40px -8px rgba(59, 130, 246, 0.3)"
              },
              tap: { scale: 0.95 }
            }}
            className="group relative inline-flex items-center justify-center"
            onClick={() => handleArticleClick("TickTick productivity resources")}
          >
            {/* Background with gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 rounded-2xl blur-sm opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Main button */}
            <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-12 py-4 rounded-2xl transition-all duration-300 flex items-center gap-3 shadow-lg">
              <span className="text-lg">More</span>
              
              {/* Animated arrow */}
              <motion.div
                variants={{
                  hover: { x: 5, rotate: 90 }
                }}
                transition={{ duration: 0.3 }}
                className="flex items-center"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.div>
              
              {/* Shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                animate={{
                  x: ['-100%', '100%']
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3,
                  ease: "easeInOut"
                }}
              />
            </div>
            
            {/* Floating particles */}
            <motion.div
              className="absolute -top-2 -left-2 w-2 h-2 bg-blue-400 rounded-full opacity-60"
              animate={{
                y: [0, -10, 0],
                opacity: [0.6, 1, 0.6]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute -bottom-2 -right-2 w-3 h-3 bg-purple-400 rounded-full opacity-60"
              animate={{
                y: [0, 10, 0],
                opacity: [0.6, 1, 0.6]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Resource;