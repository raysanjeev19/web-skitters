'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Camera, 
  Edit3, 
  Save, 
  X, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  User,
  Shield,
  Award,
  Activity,
  Clock,
  Upload,
  Check
} from 'lucide-react';

const ProfilePage = ({ isDarkMode, currentUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const fileInputRef = useRef(null);
  
  const [profileData, setProfileData] = useState({
    firstName: currentUser?.firstName || 'Dilip',
    lastName: currentUser?.lastName || 'Ray',
    email: currentUser?.email || 'raysanjeev190@gmail.com',
    phone: '+91 98765 43210',
    location: 'Mumbai, India',
    bio: 'Passionate about creating innovative solutions and managing projects efficiently. Love to collaborate with amazing teams.',
    joinDate: '2024-01-15',
    role: currentUser?.role || 'user',
    department: 'Product Management',
    timezone: 'Asia/Kolkata',
    language: 'English',
  });

  // Load saved profile image and data on component mount
  useEffect(() => {
    const savedProfileImage = localStorage.getItem('profileImage');
    const savedProfileData = localStorage.getItem('profileData');
    
    if (savedProfileImage) {
      setProfileImage(savedProfileImage);
    }
    
    if (savedProfileData) {
      try {
        const parsedData = JSON.parse(savedProfileData);
        setProfileData(prev => ({ ...prev, ...parsedData }));
      } catch (error) {
        console.error('Error parsing saved profile data:', error);
      }
    }
  }, []);

  // Save profile data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('profileData', JSON.stringify(profileData));
  }, [profileData]);

  const theme = {
    light: {
      bg: '#f0fdf4',           // Rest screen
      cardBg: '#ffffff',       // Cards background
      text: '#111827',         // Dark text for light mode
      textSecondary: '#6b7280',
      border: '#d1fae5',
      accent: '#22c55e',       // Buttons, models, tabs, shadows
      sidebar: '#10b981',      // Sidebar
      topBar: '#15803d',       // Top bar
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      gradient: 'linear-gradient(135deg, #15803d 0%, #10b981 100%)'
    },
    dark: {
      bg: '#1f2937',           // Rest screen
      cardBg: '#374151',       // Cards background - darker for contrast
      text: '#f9fafb',         // Light text for dark mode
      textSecondary: '#d1d5db',
      border: '#4b5563',
      accent: '#312e81',       // Buttons, models, tabs
      sidebar: '#10b981',      // Sidebar
      topBar: '#22c55e',       // Top bar
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      gradient: 'linear-gradient(135deg, #22c55e 0%, #312e81 100%)'
    }
  };

  const currentTheme = isDarkMode ? theme.dark : theme.light;

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Check file size (limit to 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB');
        return;
      }
      
      // Check file type
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageDataUrl = e.target.result;
        setProfileImage(imageDataUrl);
        
        // Save to localStorage
        localStorage.setItem('profileImage', imageDataUrl);
        
        // Trigger custom event to notify Layout component
        window.dispatchEvent(new CustomEvent('profileUpdated'));
        
        setShowImageUpload(false);
      };
      reader.onerror = () => {
        alert('Error reading file. Please try again.');
      };
      reader.readAsDataURL(file);
    }
  };

  const removeProfileImage = () => {
    setProfileImage(null);
    localStorage.removeItem('profileImage');
  };

  const saveProfile = () => {
    try {
      // Save profile data to localStorage
      localStorage.setItem('profileData', JSON.stringify(profileData));
      
      // Here you would typically save to database
      console.log('Saving profile:', profileData);
      
      // Show success message (you can replace this with a proper toast notification)
      alert('Profile saved successfully!');
      
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Error saving profile. Please try again.');
    }
  };

  const stats = [
    { label: 'Tasks Completed', value: '127', icon: Check, color: currentTheme.success },
    { label: 'Projects', value: '23', icon: Activity, color: currentTheme.accent },
    { label: 'Team Members', value: '8', icon: User, color: currentTheme.warning },
    { label: 'Hours Logged', value: '2,340', key: 'hours', icon: Clock, color: currentTheme.danger }
  ];

  return (
    <div className="min-h-screen p-6 font-['Poppins']" style={{ backgroundColor: currentTheme.bg }}>
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-3xl p-8 mb-8 overflow-hidden"
          style={{ background: currentTheme.gradient }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-24 h-24 bg-white rounded-full blur-2xl"></div>
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-6">
              {/* Profile Image */}
              <div className="relative group">
                <div className="w-32 h-32 rounded-full border-4 border-white/30 overflow-hidden bg-white/20 backdrop-blur-sm">
                  {profileImage ? (
                    <img 
                      src={profileImage} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                      onError={() => {
                        console.error('Error loading profile image');
                        removeProfileImage();
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white text-4xl font-bold font-['Poppins']">
                      {profileData.firstName?.charAt(0)}{profileData.lastName?.charAt(0)}
                    </div>
                  )}
                </div>
                
                <div className="absolute bottom-2 right-2 flex gap-1">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowImageUpload(true)}
                    className="w-10 h-10 bg-white text-gray-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
                    title="Upload Image"
                  >
                    <Camera className="w-5 h-5" />
                  </motion.button>
                  
                  {profileImage && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={removeProfileImage}
                      className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
                      title="Remove Image"
                    >
                      <X className="w-5 h-5" />
                    </motion.button>
                  )}
                </div>
              </div>

              {/* User Info */}
              <div className="text-white">
                <h1 className="text-4xl font-bold mb-2 font-['Poppins']">
                  {profileData.firstName} {profileData.lastName}
                </h1>
                <div className="flex items-center gap-2 mb-2">
                  <div className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium font-['Poppins']">
                    {profileData.role.charAt(0).toUpperCase() + profileData.role.slice(1)}
                  </div>
                  <div className="px-3 py-1 bg-white/20 rounded-full text-sm font-['Poppins']">
                    {profileData.department}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-white/80">
                  <div className="flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    <span className="font-['Poppins']">{profileData.email}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span className="font-['Poppins']">{profileData.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Edit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsEditing(!isEditing)}
              className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-xl font-medium flex items-center gap-2 hover:bg-white/30 transition-colors font-['Poppins']"
            >
              {isEditing ? <X className="w-5 h-5" /> : <Edit3 className="w-5 h-5" />}
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </motion.button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Stats & Quick Info */}
          <div className="space-y-6">
            
            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl p-6 border"
              style={{ 
                backgroundColor: currentTheme.cardBg, 
                borderColor: currentTheme.border,
                boxShadow: isDarkMode ? '0 8px 25px rgba(49, 46, 129, 0.15)' : '0 8px 25px rgba(34, 197, 94, 0.15)'
              }}
            >
              <h3 className="text-lg font-semibold mb-4 font-['Poppins']" style={{ color: currentTheme.text }}>
                Statistics
              </h3>
              <div className="space-y-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: stat.color + '20' }}
                      >
                        <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                      </div>
                      <span className="font-medium font-['Poppins']" style={{ color: currentTheme.text }}>
                        {stat.label}
                      </span>
                    </div>
                    <span className="text-2xl font-bold font-['Poppins']" style={{ color: stat.color }}>
                      {stat.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl p-6 border"
              style={{ 
                backgroundColor: currentTheme.cardBg, 
                borderColor: currentTheme.border,
                boxShadow: isDarkMode ? '0 8px 25px rgba(49, 46, 129, 0.15)' : '0 8px 25px rgba(34, 197, 94, 0.15)'
              }}
            >
              <h3 className="text-lg font-semibold mb-4 font-['Poppins']" style={{ color: currentTheme.text }}>
                Quick Info
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-['Poppins']" style={{ color: currentTheme.textSecondary }}>Member Since</span>
                  <span className="font-['Poppins']" style={{ color: currentTheme.text }}>
                    {new Date(profileData.joinDate).toLocaleDateString('en-US', { 
                      month: 'long', 
                      year: 'numeric' 
                    })}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-['Poppins']" style={{ color: currentTheme.textSecondary }}>Timezone</span>
                  <span className="font-['Poppins']" style={{ color: currentTheme.text }}>{profileData.timezone}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-['Poppins']" style={{ color: currentTheme.textSecondary }}>Language</span>
                  <span className="font-['Poppins']" style={{ color: currentTheme.text }}>{profileData.language}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-['Poppins']" style={{ color: currentTheme.textSecondary }}>Status</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-green-500 font-medium font-['Poppins']">Active</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Profile Details */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Personal Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl p-6 border"
              style={{ 
                backgroundColor: currentTheme.cardBg, 
                borderColor: currentTheme.border,
                boxShadow: isDarkMode ? '0 8px 25px rgba(49, 46, 129, 0.15)' : '0 8px 25px rgba(34, 197, 94, 0.15)'
              }}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold font-['Poppins']" style={{ color: currentTheme.text }}>
                  Personal Information
                </h3>
                {isEditing && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={saveProfile}
                    className="px-4 py-2 text-white rounded-lg flex items-center gap-2 font-['Poppins']"
                    style={{ 
                      backgroundColor: currentTheme.accent,
                      boxShadow: isDarkMode ? '0 4px 15px rgba(49, 46, 129, 0.3)' : '0 4px 15px rgba(34, 197, 94, 0.3)'
                    }}
                  >
                    <Save className="w-4 h-4" />
                    Save Changes
                  </motion.button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* First Name */}
                <div>
                  <label className="block text-sm font-medium mb-2 font-['Poppins']" style={{ color: currentTheme.text }}>
                    First Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:border-transparent font-['Poppins']"
                      style={{
                        backgroundColor: currentTheme.bg,
                        borderColor: currentTheme.border,
                        color: currentTheme.text,
                        '--tw-ring-color': currentTheme.accent + '40'
                      }}
                    />
                  ) : (
                    <div className="p-3 rounded-lg font-['Poppins']" style={{ backgroundColor: currentTheme.bg, color: currentTheme.text }}>
                      {profileData.firstName}
                    </div>
                  )}
                </div>

                {/* Last Name */}
                <div>
                  <label className="block text-sm font-medium mb-2 font-['Poppins']" style={{ color: currentTheme.text }}>
                    Last Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:border-transparent font-['Poppins']"
                      style={{
                        backgroundColor: currentTheme.bg,
                        borderColor: currentTheme.border,
                        color: currentTheme.text,
                        '--tw-ring-color': currentTheme.accent + '40'
                      }}
                    />
                  ) : (
                    <div className="p-3 rounded-lg font-['Poppins']" style={{ backgroundColor: currentTheme.bg, color: currentTheme.text }}>
                      {profileData.lastName}
                    </div>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium mb-2 font-['Poppins']" style={{ color: currentTheme.text }}>
                    Email Address
                  </label>
                  <div className="p-3 rounded-lg flex items-center gap-2 font-['Poppins']" style={{ backgroundColor: currentTheme.bg, color: currentTheme.textSecondary }}>
                    <Mail className="w-4 h-4" />
                    {profileData.email}
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium mb-2 font-['Poppins']" style={{ color: currentTheme.text }}>
                    Phone Number
                  </label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:border-transparent font-['Poppins']"
                      style={{
                        backgroundColor: currentTheme.bg,
                        borderColor: currentTheme.border,
                        color: currentTheme.text,
                        '--tw-ring-color': currentTheme.accent + '40'
                      }}
                    />
                  ) : (
                    <div className="p-3 rounded-lg flex items-center gap-2 font-['Poppins']" style={{ backgroundColor: currentTheme.bg, color: currentTheme.text }}>
                      <Phone className="w-4 h-4" />
                      {profileData.phone}
                    </div>
                  )}
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium mb-2 font-['Poppins']" style={{ color: currentTheme.text }}>
                    Location
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:border-transparent font-['Poppins']"
                      style={{
                        backgroundColor: currentTheme.bg,
                        borderColor: currentTheme.border,
                        color: currentTheme.text,
                        '--tw-ring-color': currentTheme.accent + '40'
                      }}
                    />
                  ) : (
                    <div className="p-3 rounded-lg flex items-center gap-2 font-['Poppins']" style={{ backgroundColor: currentTheme.bg, color: currentTheme.text }}>
                      <MapPin className="w-4 h-4" />
                      {profileData.location}
                    </div>
                  )}
                </div>

                {/* Department */}
                <div>
                  <label className="block text-sm font-medium mb-2 font-['Poppins']" style={{ color: currentTheme.text }}>
                    Department
                  </label>
                  {isEditing ? (
                    <select
                      value={profileData.department}
                      onChange={(e) => handleInputChange('department', e.target.value)}
                      className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:border-transparent font-['Poppins']"
                      style={{
                        backgroundColor: currentTheme.bg,
                        borderColor: currentTheme.border,
                        color: currentTheme.text,
                        '--tw-ring-color': currentTheme.accent + '40'
                      }}
                    >
                      <option value="Product Management">Product Management</option>
                      <option value="Engineering">Engineering</option>
                      <option value="Design">Design</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Sales">Sales</option>
                    </select>
                  ) : (
                    <div className="p-3 rounded-lg font-['Poppins']" style={{ backgroundColor: currentTheme.bg, color: currentTheme.text }}>
                      {profileData.department}
                    </div>
                  )}
                </div>
              </div>

              {/* Bio */}
              <div className="mt-6">
                <label className="block text-sm font-medium mb-2 font-['Poppins']" style={{ color: currentTheme.text }}>
                  Bio
                </label>
                {isEditing ? (
                  <textarea
                    value={profileData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    rows={4}
                    className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:border-transparent resize-none font-['Poppins']"
                    style={{
                      backgroundColor: currentTheme.bg,
                      borderColor: currentTheme.border,
                      color: currentTheme.text,
                      '--tw-ring-color': currentTheme.accent + '40'
                    }}
                  />
                ) : (
                  <div className="p-3 rounded-lg font-['Poppins']" style={{ backgroundColor: currentTheme.bg, color: currentTheme.text }}>
                    {profileData.bio}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Image Upload Modal */}
      <AnimatePresence>
        {showImageUpload && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 font-['Poppins']"
            onClick={() => setShowImageUpload(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="rounded-2xl p-6 w-full max-w-md"
              style={{ 
                backgroundColor: isDarkMode ? '#312e81' : '#22c55e',
                boxShadow: isDarkMode ? '0 20px 25px rgba(49, 46, 129, 0.4)' : '0 20px 25px rgba(34, 197, 94, 0.4)'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
                  <Upload className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white font-['Poppins']">
                  Upload Profile Picture
                </h3>
                <p className="text-sm mb-6 text-white/80 font-['Poppins']">
                  Choose a photo that represents you well (max 5MB)
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 py-3 rounded-lg font-medium font-['Poppins']"
                    style={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      color: 'white',
                      border: '1px solid rgba(255, 255, 255, 0.3)'
                    }}
                  >
                    Choose File
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowImageUpload(false)}
                    className="px-6 py-3 rounded-lg font-medium font-['Poppins']"
                    style={{ 
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      color: 'white'
                    }}
                  >
                    Cancel
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfilePage;