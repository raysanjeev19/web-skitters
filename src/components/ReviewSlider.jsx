"use client";
import React, { useState, useEffect } from "react";

const reviews = [
  {
    name: "Rahul Sharma",
    review: "TickTick has completely changed the way I manage tasks. Super smooth experience!",
    role: "Software Engineer",
    company: "Google"
  },
  {
    name: "Aarav Patel",
    review: "The sync across devices is flawless. I can switch from my laptop to mobile anytime.",
    role: "Product Manager",
    company: "Microsoft"
  },
  {
    name: "Sneha Kapoor",
    review: "UI is so clean and intuitive. Planning my day has never been this easy!",
    role: "UX Designer",
    company: "Adobe"
  },
  {
    name: "Vikram Singh",
    review: "Love the calendar integration. Helps me stay on top of everything effortlessly.",
    role: "Marketing Director",
    company: "HubSpot"
  },
  {
    name: "Priya Mehta",
    review: "Custom reminders and smart lists are a lifesaver for my work routine.",
    role: "Consultant",
    company: "McKinsey"
  },
  {
    name: "Aditya Rao",
    review: "One of the most reliable productivity apps I've ever used.",
    role: "Entrepreneur",
    company: "Startup Founder"
  },
  {
    name: "Ananya Gupta",
    review: "The design is minimal yet powerful. Exactly what I wanted!",
    role: "Creative Director",
    company: "Figma"
  },
  {
    name: "Kunal Verma",
    review: "Recurring tasks feature is fantastic. Keeps me consistent.",
    role: "Operations Manager",
    company: "Slack"
  }
];

const ReviewCard = ({ review, name, role, company }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-xl hover:shadow-blue-100/50 hover:-translate-y-1 hover:border-blue-200 transition-all duration-300 h-full cursor-pointer group w-80 flex-shrink-0">
      {/* Stars */}
      <div className="flex items-center mb-3">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="w-4 h-4 text-yellow-400 mr-0.5 group-hover:text-yellow-500 transition-colors duration-200" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
          </svg>
        ))}
      </div>

      {/* Review Text */}
      <p className="text-gray-700 text-sm leading-relaxed mb-4 group-hover:text-gray-900 transition-colors duration-200">
        "{review}"
      </p>

      {/* User Info */}
      <div className="flex items-center">
        <div className="w-9 h-9 bg-gray-100 group-hover:bg-blue-100 rounded-full flex items-center justify-center text-gray-600 group-hover:text-blue-600 font-medium text-xs mr-3 transition-all duration-200">
          {name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <div className="font-medium text-gray-900 text-sm group-hover:text-blue-900 transition-colors duration-200">{name}</div>
          <div className="text-xs text-gray-500 group-hover:text-gray-600 transition-colors duration-200">{role} at {company}</div>
        </div>
      </div>
    </div>
  );
};

const ReviewSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        if (isDesktop) {
          // Desktop: move by 1 card, but don't go beyond showing the last card
          return prevIndex >= reviews.length - 3 ? 0 : prevIndex + 1;
        } else {
          // Mobile: move by 1 card
          return (prevIndex + 1) % reviews.length;
        }
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [isDesktop]);

  const getTransformValue = () => {
    if (isDesktop) {
      // Desktop: 320px (card width) + 24px (gap)
      return currentIndex * 344;
    } else {
      // Mobile: full card width
      return currentIndex * 100;
    }
  };

  return (
    <div className="max-w-7xl mx-auto mt-16 px-6">
      {/* Header */}
     

      {/* Reviews Slider */}
      <div className="overflow-hidden mb-8">
        <div 
          className="flex transition-transform duration-700 ease-in-out gap-6"
          style={{
            transform: isDesktop 
              ? `translateX(-${getTransformValue()}px)` 
              : `translateX(-${getTransformValue()}%)`
          }}
        >
          {reviews.map((review, index) => (
            <div key={index} className={isDesktop ? "" : "w-full flex-shrink-0 flex justify-center"}>
              <ReviewCard {...review} />
            </div>
          ))}
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center space-x-2">
        {isDesktop ? (
          // Desktop dots: based on card positions
          Array.from({ length: reviews.length - 2 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 hover:scale-125 ${
                index === currentIndex 
                  ? 'bg-blue-500 w-6 shadow-md' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))
        ) : (
          // Mobile dots: one for each review
          reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 hover:scale-125 ${
                index === currentIndex 
                  ? 'bg-blue-500 w-6 shadow-md' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))
        )}
      </div>

      {/* Trust Indicators */}
      <div className="mt-16 text-center">
        <div className="flex items-center justify-center space-x-8 text-gray-500 text-sm">
          <div className="flex items-center hover:text-green-600 transition-colors duration-200 cursor-pointer">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
            </svg>
            <span>10M+ Downloads</span>
          </div>
          <div className="flex items-center hover:text-yellow-600 transition-colors duration-200 cursor-pointer">
            <svg className="w-5 h-5 text-yellow-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            <span>4.8/5 Rating</span>
          </div>
          <div className="flex items-center hover:text-blue-600 transition-colors duration-200 cursor-pointer">
            <svg className="w-5 h-5 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
            </svg>
            <span>50K+ Teams</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewSlider;