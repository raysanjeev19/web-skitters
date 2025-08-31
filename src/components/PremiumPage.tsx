"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, 
  X, 
  Crown, 
  Zap, 
  Shield, 
  Calendar,
  Users,
  BarChart3,
  Clock,
  Star,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Infinity,
  Target,
  Rocket,
  Globe,
  Lock,
  Smartphone,
  Monitor,
  Tablet,
  Award,
  TrendingUp,
  Brain,
  Lightbulb
} from 'lucide-react';

const PremiumPage = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('annual');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Enhanced theme with more sophisticated colors
  const theme = {
    background: isDarkMode ? '#0F172A' : '#F9FAFB',
    surface: isDarkMode ? '#1E293B' : '#FFFFFF',
    surfaceElevated: isDarkMode ? '#334155' : '#F8FAFC',
    primary: isDarkMode ? '#6366F1' : '#4F46E5',
    accent: isDarkMode ? '#22D3EE' : '#14B8A6',
    secondary: isDarkMode ? '#8B5CF6' : '#7C3AED',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    textMain: isDarkMode ? '#F9FAFB' : '#111827',
    textSecondary: isDarkMode ? '#9CA3AF' : '#6B7280',
    textMuted: isDarkMode ? '#6B7280' : '#9CA3AF',
    border: isDarkMode ? '#374151' : '#E5E7EB',
    borderLight: isDarkMode ? '#475569' : '#F3F4F6'
  };

  // Enhanced premium features with more detailed benefits
  const premiumFeatures = [
    {
      icon: <Calendar className="w-10 h-10" />,
      title: "Advanced Calendar Suite",
      subtitle: "Master your time",
      description: "Multiple calendar layouts, timeline view, Gantt charts, and drag-and-drop scheduling with smart conflict detection",
      benefits: ["Timeline & Gantt views", "Smart scheduling", "Conflict detection", "Multi-calendar sync"],
      color: theme.primary,
      gradient: `linear-gradient(135deg, ${theme.primary}20, ${theme.accent}20)`
    },
    {
      icon: <BarChart3 className="w-10 h-10" />,
      title: "Productivity Analytics",
      subtitle: "Data-driven insights", 
      description: "Comprehensive reports on your productivity patterns, habit tracking, goal achievement metrics, and personalized recommendations",
      benefits: ["Detailed reports", "Habit tracking", "Goal metrics", "AI insights"],
      color: theme.accent,
      gradient: `linear-gradient(135deg, ${theme.accent}20, ${theme.secondary}20)`
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Team Collaboration Pro",
      subtitle: "Work together seamlessly",
      description: "Unlimited team members, real-time collaboration, advanced permissions, team analytics, and project templates",
      benefits: ["Unlimited members", "Real-time sync", "Advanced permissions", "Team insights"],
      color: theme.secondary,
      gradient: `linear-gradient(135deg, ${theme.secondary}20, ${theme.primary}20)`
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "Smart Automation",
      subtitle: "Work smarter, not harder",
      description: "Intelligent task creation, workflow automation, IFTTT & Zapier integration, smart recurring tasks, and AI-powered suggestions",
      benefits: ["Smart workflows", "Auto-categorization", "Integration hub", "AI assistance"],
      color: theme.warning,
      gradient: `linear-gradient(135deg, ${theme.warning}20, ${theme.accent}20)`
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Enterprise Security",
      subtitle: "Your data, protected",
      description: "End-to-end encryption, priority support, advanced backup, SOC 2 compliance, and dedicated account management",
      benefits: ["End-to-end encryption", "Priority support", "Advanced backup", "Compliance ready"],
      color: theme.success,
      gradient: `linear-gradient(135deg, ${theme.success}20, ${theme.primary}20)`
    },
    {
      icon: <Brain className="w-10 h-10" />,
      title: "AI-Powered Insights",
      subtitle: "Intelligence meets productivity",
      description: "Smart task suggestions, productivity forecasting, workload optimization, and personalized efficiency recommendations",
      benefits: ["Smart suggestions", "Workload optimization", "Predictive insights", "Personal coach"],
      color: theme.primary,
      gradient: `linear-gradient(135deg, ${theme.primary}20, ${theme.secondary}20)`
    }
  ];

  // Enhanced pricing plans with more details
  const pricingPlans = [
    {
      id: 'free',
      name: 'Free',
      price: { monthly: 0, annual: 0 },
      description: 'Perfect for getting started',
      subtitle: 'Essential task management',
      features: [
        'Up to 99 tasks per list',
        '5 active projects',
        'Basic calendar view',
        'Cross-platform sync',
        'Email support',
        'Basic templates',
        'Mobile & web apps'
      ],
      limitations: [
        'Limited integrations',
        'Basic reporting only',
        'No team collaboration',
        'Standard support only'
      ],
      popular: false,
      buttonText: 'Current Plan',
      buttonStyle: 'secondary' as const,
      badge: null,
      icon: <Target className="w-6 h-6" />
    },
    {
      id: 'premium',
      name: 'Premium',
      price: { monthly: 4.99, annual: 47.99 },
      description: 'Unlock your full potential',
      subtitle: 'Everything you need to excel',
      features: [
        'Unlimited tasks & projects',
        'Advanced calendar views',
        'Team collaboration (up to 10)',
        'Detailed productivity analytics',
        'Priority email support',
        'Advanced filters & search',
        'Custom themes & layouts',
        'Time tracking & Pomodoro',
        'Habit tracking & goals',
        'Automation rules',
        'Export & advanced backup',
        'Premium templates library',
        'Integration with 50+ apps'
      ],
      limitations: [],
      popular: true,
      buttonText: 'Start Free Trial',
      buttonStyle: 'primary' as const,
      badge: 'Most Popular',
      icon: <Crown className="w-6 h-6" />,
      savings: selectedPlan === 'annual' ? 'Save $12/year' : null
    },
    {
      id: 'business',
      name: 'Business',
      price: { monthly: 9.99, annual: 99.99 },
      description: 'For teams and organizations',
      subtitle: 'Scale your productivity',
      features: [
        'Everything in Premium',
        'Unlimited team members',
        'Advanced team management',
        'Department organization',
        'Custom branding & white-label',
        'Advanced security controls',
        'Admin dashboard & controls',
        'Bulk user management',
        'Advanced integrations & API',
        'Custom workflows & automations',
        'Dedicated account manager',
        'SLA support (99.9% uptime)',
        'Advanced compliance features'
      ],
      limitations: [],
      popular: false,
      buttonText: 'Contact Sales',
      buttonStyle: 'secondary' as const,
      badge: 'Enterprise',
      icon: <Rocket className="w-6 h-6" />,
      savings: selectedPlan === 'annual' ? 'Save $20/year' : null
    }
  ];

  // Enhanced FAQ with more comprehensive answers
  const faqs = [
    {
      question: "What's included in the Premium subscription?",
      answer: "Premium includes unlimited tasks and projects, advanced calendar views with timeline and Gantt charts, team collaboration for up to 10 members, detailed productivity analytics, priority support, custom themes, time tracking, habit tracking, automation rules, and integration with 50+ popular apps like Slack, Google Calendar, and Notion.",
      category: "Features"
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Absolutely! You can cancel your Premium subscription at any time from your account settings. Your Premium features will remain active until the end of your current billing period, and you can always resubscribe later without losing your data.",
      category: "Billing"
    },
    {
      question: "Is there a free trial available?",
      answer: "Yes! We offer a comprehensive 14-day free trial of Premium with full access to all features. No credit card required to start your trial. You can experience the full power of Premium before making any commitment.",
      category: "Trial"
    },
    {
      question: "Do you offer discounts for students or nonprofits?",
      answer: "Yes, we provide 50% off Premium for students with valid .edu email addresses and qualifying nonprofit organizations. We also offer team discounts for groups of 5+ users. Contact our support team to verify your eligibility and get your discount code.",
      category: "Discounts"
    },
    {
      question: "How does team collaboration work?",
      answer: "Premium allows you to create shared projects, invite team members, assign tasks with due dates and priorities, set granular permissions, track team progress with analytics, and collaborate in real-time across all devices. Business plan offers unlimited team members and advanced admin controls.",
      category: "Collaboration"
    },
    {
      question: "What integrations are available?",
      answer: "Premium includes integrations with 50+ popular apps including Google Calendar, Slack, Notion, Trello, GitHub, Zapier, IFTTT, and many more. We're constantly adding new integrations based on user feedback. Business plan includes API access for custom integrations.",
      category: "Integrations"
    }
  ];

  // Stats for social proof - Enhanced with more text
  const stats = [
    { number: "2M+", label: "Active Users Worldwide", sublabel: "Growing daily", icon: <Users className="w-6 h-6" /> },
    { number: "50M+", label: "Tasks Completed", sublabel: "Productivity goals achieved", icon: <Check className="w-6 h-6" /> },
    { number: "99.9%", label: "Uptime Guarantee", sublabel: "Always available", icon: <Shield className="w-6 h-6" /> },
    { number: "4.8/5", label: "User Rating", sublabel: "App Store & Play Store", icon: <Star className="w-6 h-6" /> }
  ];

  return (
    <div 
      className="min-h-screen transition-all duration-500"
      style={{ backgroundColor: theme.background }}
    >
      {/* Enhanced Hero Section */}
      <section className="relative overflow-hidden py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center relative z-10">
            {/* Premium Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full mb-8 backdrop-blur-sm"
              style={{ 
                backgroundColor: isDarkMode ? 'rgba(99, 102, 241, 0.15)' : 'rgba(79, 70, 229, 0.1)',
                color: theme.primary,
                border: `2px solid ${isDarkMode ? 'rgba(99, 102, 241, 0.3)' : 'rgba(79, 70, 229, 0.3)'}`
              }}
            >
              <Crown className="w-5 h-5" />
              <span style={{ fontFamily: '"Inter", sans-serif' }} className="text-lg font-semibold">
                Upgrade to Premium
              </span>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" style={{ color: theme.warning }} />
                ))}
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-8xl font-bold mb-8 leading-tight"
              style={{ 
                color: theme.textMain,
                fontFamily: '"Playfair Display", serif'
              }}
            >
              Unlock Your
              <br />
              <span 
                className="bg-gradient-to-r bg-clip-text text-transparent relative"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${theme.primary}, ${theme.accent}, ${theme.secondary})`
                }}
              >
                Full Potential
                {/* Animated underline */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 1 }}
                  className="absolute bottom-4 left-0 w-full h-2 rounded-full origin-left"
                  style={{ 
                    background: `linear-gradient(90deg, ${theme.accent}40, ${theme.primary}40)`
                  }}
                />
              </span>
            </motion.h1>

            {/* Enhanced Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="max-w-4xl mx-auto mb-12"
            >
              <p
                className="text-2xl md:text-3xl mb-6 leading-relaxed"
                style={{ 
                  color: theme.textSecondary,
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                Transform your productivity with advanced features, unlimited collaboration, and AI-powered insights
              </p>
              
              {/* Key benefits chips */}
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                {['Unlimited Tasks', '14-Day Free Trial', 'Cancel Anytime', 'Premium Support'].map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm"
                    style={{ 
                      backgroundColor: isDarkMode ? 'rgba(99, 102, 241, 0.1)' : 'rgba(79, 70, 229, 0.08)',
                      color: theme.primary,
                      border: `1px solid ${theme.primary}20`
                    }}
                  >
                    {benefit}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Enhanced CTA Buttons - Smaller and Better Design */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              {/* Primary Button - Start Free Trial */}
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group relative px-7 py-3.5 rounded-4xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl overflow-hidden"
                style={{ 
                  backgroundColor: theme.primary,
                  color: '#FFFFFF',
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10 flex items-center gap-3">
                  <Sparkles className="w-3 h-5 group-hover:rotate-12 transition-transform duration-300" />
                  <span>Start Free Trial</span>
                  <div 
                    className="px-2 py-0.5 text-xs rounded-full font-medium"
                    style={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      color: '#FFFFFF'
                    }}
                  >
                    14 days
                  </div>
                </div>
              </motion.button>
              
              {/* Secondary Button - View Demo */}
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group px-7 py-3.5 rounded-4xl font-semibold text-lg transition-all duration-300 border-2 hover:shadow-lg backdrop-blur-sm relative overflow-hidden"
                style={{ 
                  color: theme.primary,
                  borderColor: theme.primary,
                  backgroundColor: isDarkMode ? 'rgba(99, 102, 241, 0.05)' : 'rgba(79, 70, 229, 0.05)',
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                {/* Hover fill effect */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  style={{ backgroundColor: theme.primary }}
                />
                
                <div className="relative z-10 flex items-center gap-3">
                  <Monitor className="w-3 h-5" />
                  <span>View Demo</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </motion.button>
            </motion.div>

            {/* Simple Social Proof Stats - No Counting Animation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    ease: "easeOut"
                  }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -5,
                    transition: { duration: 0.3 }
                  }}
                  className="text-center group cursor-pointer"
                >
                  {/* Icon */}
                  <motion.div 
                    className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
                    style={{ 
                      backgroundColor: isDarkMode ? 'rgba(99, 102, 241, 0.1)' : 'rgba(79, 70, 229, 0.1)',
                      color: theme.primary
                    }}
                    whileHover={{
                      backgroundColor: isDarkMode ? 'rgba(99, 102, 241, 0.2)' : 'rgba(79, 70, 229, 0.15)',
                      rotate: 5,
                      transition: { duration: 0.3 }
                    }}
                  >
                    {stat.icon}
                  </motion.div>
                  
                  {/* Number */}
                  <motion.div 
                    className="text-xl md:text-2xl font-bold mb-2"
                    style={{ color: theme.textMain, fontFamily: '"Inter", sans-serif' }}
                  >
                    {stat.number}
                  </motion.div>
                  
                  {/* Label with sublabel */}
                  <motion.div 
                    className="relative"
                    style={{ color: theme.textSecondary, fontFamily: '"Inter", sans-serif' }}
                  >
                    <div className="text-sm font-semibold mb-1">
                      {stat.label}
                    </div>
                    <div className="text-xs opacity-85">
                      {stat.sublabel}
                    </div>
                    
                    {/* Simple underline that appears on hover */}
                    <motion.div
                      className="absolute -bottom-1 left-1/2 h-0.5 bg-current origin-center"
                      style={{ width: 0, x: "-50%", backgroundColor: theme.primary }}
                      whileHover={{ width: "80%" }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Background Elements - Simplified and Safe */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10 blur-3xl"
            style={{ backgroundColor: theme.primary }}
          />
          <div 
            className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10 blur-3xl"
            style={{ backgroundColor: theme.accent }}
          />
          <div 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 blur-3xl"
            style={{ backgroundColor: theme.secondary }}
          />
        </div>
      </section>

      {/* Enhanced Premium Features Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                 style={{ 
                   backgroundColor: isDarkMode ? 'rgba(99, 102, 241, 0.1)' : 'rgba(79, 70, 229, 0.1)',
                   color: theme.primary
                 }}>
              <Lightbulb className="w-4 h-4" />
              <span className="text-sm font-medium">Premium Features</span>
            </div>
            
            <h2 
              className="text-5xl md:text-6xl font-bold mb-8"
              style={{ 
                color: theme.textMain,
                fontFamily: '"Playfair Display", serif'
              }}
            >
              Supercharge Your
              <br />
              <span style={{ color: theme.primary }}>Productivity</span>
            </h2>
            
            <p 
              className="text-2xl max-w-4xl mx-auto leading-relaxed"
              style={{ 
                color: theme.textSecondary,
                fontFamily: '"Inter", sans-serif'
              }}
            >
              Discover powerful tools and features that will revolutionize your productivity workflow
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {premiumFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group cursor-pointer h-full"
              >
                <div 
                  className="rounded-3xl p-8 h-full transition-all duration-500 border hover:shadow-2xl relative overflow-hidden"
                  style={{ 
                    backgroundColor: theme.surface,
                    borderColor: theme.border
                  }}
                >
                  {/* Hover gradient overlay */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: feature.gradient }}
                  />
                  
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon and Header */}
                    <div className="mb-6">
                      <div 
                        className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300"
                        style={{ 
                          backgroundColor: `${feature.color}15`,
                          color: feature.color
                        }}
                      >
                        {feature.icon}
                      </div>
                      
                      <div className="mb-3">
                        <h3 
                          className="text-2xl font-bold mb-2 group-hover:text-current transition-colors duration-300"
                          style={{ 
                            color: theme.textMain,
                            fontFamily: '"Inter", sans-serif'
                          }}
                        >
                          {feature.title}
                        </h3>
                        <p 
                          className="text-sm font-medium mb-3"
                          style={{ 
                            color: feature.color,
                            fontFamily: '"Inter", sans-serif'
                          }}
                        >
                          {feature.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <p 
                      className="text-lg leading-relaxed mb-6"
                      style={{ 
                        color: theme.textSecondary,
                        fontFamily: '"Inter", sans-serif'
                      }}
                    >
                      {feature.description}
                    </p>

                    {/* Benefits List */}
                    <div className="space-y-3">
                      {feature.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div 
                            className="w-5 h-5 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: `${feature.color}20` }}
                          >
                            <Check className="w-3 h-3" style={{ color: feature.color }} />
                          </div>
                          <span 
                            className="text-sm font-medium"
                            style={{ 
                              color: theme.textSecondary,
                              fontFamily: '"Inter", sans-serif'
                            }}
                          >
                            {benefit}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Learn More Link */}
                    <div className="mt-6 pt-6 border-t" style={{ borderColor: theme.borderLight }}>
                      <button 
                        className="flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all duration-300"
                        style={{ color: feature.color }}
                      >
                        Learn more
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Pricing Section */}
      <section className="py-24 px-6" style={{ backgroundColor: theme.surface }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                 style={{ 
                   backgroundColor: isDarkMode ? 'rgba(99, 102, 241, 0.1)' : 'rgba(79, 70, 229, 0.1)',
                   color: theme.primary
                 }}>
              <Crown className="w-4 h-4" />
              <span className="text-sm font-medium">Pricing Plans</span>
            </div>
            
            <h2 
              className="text-5xl md:text-6xl font-bold mb-8"
              style={{ 
                color: theme.textMain,
                fontFamily: '"Playfair Display", serif'
              }}
            >
              Choose Your
              <br />
              <span style={{ color: theme.primary }}>Perfect Plan</span>
            </h2>
            
            {/* Enhanced Plan Toggle */}
            <div className="flex items-center justify-center gap-6 mb-8">
              <span 
                className={`text-xl font-semibold transition-all duration-300 ${selectedPlan === 'monthly' ? '' : 'opacity-50'}`}
                style={{ 
                  color: theme.textMain,
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                Monthly
              </span>
              
              <button
                onClick={() => setSelectedPlan(selectedPlan === 'monthly' ? 'annual' : 'monthly')}
                className="relative w-16 h-9 rounded-full transition-all duration-300 shadow-inner"
                style={{ 
                  backgroundColor: theme.primary,
                  boxShadow: `inset 0 2px 4px rgba(0, 0, 0, 0.2)`
                }}
              >
                <motion.div 
                  animate={{ x: selectedPlan === 'annual' ? 28 : 4 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="absolute top-1 w-7 h-7 bg-white rounded-full shadow-lg"
                />
              </button>
              
              <div className="flex items-center gap-3">
                <span 
                  className={`text-xl font-semibold transition-all duration-300 ${selectedPlan === 'annual' ? '' : 'opacity-50'}`}
                  style={{ 
                    color: theme.textMain,
                    fontFamily: '"Inter", sans-serif'
                  }}
                >
                  Annual
                </span>
                <div 
                  className="px-3 py-1 text-xs font-bold rounded-full text-white"
                  style={{ backgroundColor: theme.success }}
                >
                  20% OFF
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative group"
              >
                {/* Popular Badge */}
                {plan.badge && (
                  <div 
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-6 py-2 rounded-full text-white text-sm font-bold z-10 shadow-lg"
                    style={{ backgroundColor: plan.popular ? theme.accent : theme.secondary }}
                  >
                    {plan.badge}
                  </div>
                )}
                
                <div 
                  className={`rounded-3xl p-8 h-full transition-all duration-500 border-2 relative overflow-hidden ${
                    plan.popular ? 'scale-105 shadow-2xl' : 'hover:shadow-xl'
                  }`}
                  style={{ 
                    backgroundColor: theme.background,
                    borderColor: plan.popular ? theme.primary : theme.border
                  }}
                >
                  {/* Gradient overlay for popular plan */}
                  {plan.popular && (
                    <div 
                      className="absolute inset-0 opacity-5"
                      style={{ 
                        background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`
                      }}
                    />
                  )}

                  <div className="relative z-10">
                    {/* Plan Header */}
                    <div className="text-center mb-8">
                      <div className="flex items-center justify-center gap-3 mb-4">
                        <div 
                          className="w-12 h-12 rounded-xl flex items-center justify-center"
                          style={{ 
                            backgroundColor: isDarkMode ? 'rgba(99, 102, 241, 0.1)' : 'rgba(79, 70, 229, 0.1)',
                            color: theme.primary
                          }}
                        >
                          {plan.icon}
                        </div>
                      </div>
                      
                      <h3 
                        className="text-3xl font-bold mb-2"
                        style={{ 
                          color: theme.textMain,
                          fontFamily: '"Inter", sans-serif'
                        }}
                      >
                        {plan.name}
                      </h3>
                      
                      <p 
                        className="text-lg font-medium mb-2"
                        style={{ 
                          color: theme.textSecondary,
                          fontFamily: '"Inter", sans-serif'
                        }}
                      >
                        {plan.description}
                      </p>
                      
                      <p 
                        className="text-sm"
                        style={{ 
                          color: theme.textMuted,
                          fontFamily: '"Inter", sans-serif'
                        }}
                      >
                        {plan.subtitle}
                      </p>
                      
                      {/* Pricing */}
                      <div className="mt-6 mb-4">
                        <div className="flex items-baseline justify-center gap-2">
                          <span 
                            className="text-6xl font-bold"
                            style={{ 
                              color: theme.textMain,
                              fontFamily: '"Inter", sans-serif'
                            }}
                          >
                            ${plan.price[selectedPlan]}
                          </span>
                          {plan.price[selectedPlan] > 0 && (
                            <span 
                              className="text-xl"
                              style={{ 
                                color: theme.textSecondary,
                                fontFamily: '"Inter", sans-serif'
                              }}
                            >
                              /{selectedPlan === 'monthly' ? 'month' : 'year'}
                            </span>
                          )}
                        </div>
                        
                        {plan.savings && selectedPlan === 'annual' && (
                          <div 
                            className="mt-2 text-sm font-semibold"
                            style={{ color: theme.success }}
                          >
                            {plan.savings}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-8">
                      <h4 
                        className="font-bold text-lg mb-6"
                        style={{ 
                          color: theme.textMain,
                          fontFamily: '"Inter", sans-serif'
                        }}
                      >
                        Everything included:
                      </h4>
                      
                      <div className="space-y-4 max-h-80 overflow-y-auto">
                        {plan.features.map((feature, idx) => (
                          <motion.div 
                            key={idx} 
                            className="flex items-start gap-3"
                            whileHover={{ x: 4 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div 
                              className="w-6 h-6 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0"
                              style={{ backgroundColor: `${theme.success}20` }}
                            >
                              <Check className="w-4 h-4" style={{ color: theme.success }} />
                            </div>
                            <span 
                              className="text-sm leading-relaxed"
                              style={{ 
                                color: theme.textSecondary,
                                fontFamily: '"Inter", sans-serif'
                              }}
                            >
                              {feature}
                            </span>
                          </motion.div>
                        ))}
                      </div>

                      {/* Limitations */}
                      {plan.limitations.length > 0 && (
                        <div className="mt-8 pt-6 border-t" style={{ borderColor: theme.borderLight }}>
                          <h4 
                            className="font-semibold mb-4 text-sm"
                            style={{ 
                              color: theme.textMuted,
                              fontFamily: '"Inter", sans-serif'
                            }}
                          >
                            Limitations:
                          </h4>
                          <div className="space-y-3">
                            {plan.limitations.map((limitation, idx) => (
                              <div key={idx} className="flex items-start gap-3">
                                <X className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: theme.error }} />
                                <span 
                                  className="text-sm"
                                  style={{ 
                                    color: theme.textMuted,
                                    fontFamily: '"Inter", sans-serif'
                                  }}
                                >
                                  {limitation}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* CTA Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 relative overflow-hidden ${
                        plan.buttonStyle === 'primary' 
                          ? 'text-white shadow-xl hover:shadow-2xl' 
                          : 'border-2 hover:shadow-lg'
                      }`}
                      style={{ 
                        backgroundColor: plan.buttonStyle === 'primary' ? theme.primary : 'transparent',
                        borderColor: plan.buttonStyle === 'secondary' ? theme.border : 'transparent',
                        color: plan.buttonStyle === 'primary' ? '#FFFFFF' : theme.textMain,
                        fontFamily: '"Inter", sans-serif'
                      }}
                    >
                      {/* Simple shine effect - Safe */}
                      {plan.buttonStyle === 'primary' && (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      )}
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        {plan.buttonText}
                        {plan.buttonStyle === 'primary' && <Sparkles className="w-5 h-5" />}
                      </span>
                    </motion.button>

                    {/* Additional Info */}
                    {plan.id === 'premium' && (
                      <p 
                        className="text-center text-xs mt-4 opacity-75"
                        style={{ 
                          color: theme.textSecondary,
                          fontFamily: '"Inter", sans-serif'
                        }}
                      >
                        No credit card required • Cancel anytime
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Money Back Guarantee */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <div 
              className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl backdrop-blur-sm border"
              style={{ 
                backgroundColor: isDarkMode ? 'rgba(99, 102, 241, 0.05)' : 'rgba(79, 70, 229, 0.05)',
                borderColor: theme.borderLight
              }}
            >
              <Shield className="w-5 h-5" style={{ color: theme.success }} />
              <span 
                className="font-semibold"
                style={{ 
                  color: theme.textMain,
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                30-day money-back guarantee
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced FAQ Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                 style={{ 
                   backgroundColor: isDarkMode ? 'rgba(99, 102, 241, 0.1)' : 'rgba(79, 70, 229, 0.1)',
                   color: theme.primary
                 }}>
              <span className="text-sm font-medium">FAQ</span>
            </div>
            
            <h2 
              className="text-5xl md:text-6xl font-bold mb-8"
              style={{ 
                color: theme.textMain,
                fontFamily: '"Playfair Display", serif'
              }}
            >
              Questions &
              <br />
              <span style={{ color: theme.primary }}>Answers</span>
            </h2>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full text-left p-8 rounded-3xl border transition-all duration-300 hover:shadow-xl group-hover:border-opacity-50"
                  style={{ 
                    backgroundColor: theme.surface,
                    borderColor: theme.border
                  }}
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div 
                          className="px-3 py-1 rounded-full text-xs font-semibold"
                          style={{ 
                            backgroundColor: `${theme.primary}15`,
                            color: theme.primary
                          }}
                        >
                          {faq.category}
                        </div>
                      </div>
                      
                      <h3 
                        className="text-xl font-bold leading-tight"
                        style={{ 
                          color: theme.textMain,
                          fontFamily: '"Inter", sans-serif'
                        }}
                      >
                        {faq.question}
                      </h3>
                    </div>
                    
                    <motion.div
                      animate={{ rotate: openFaq === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ 
                          backgroundColor: isDarkMode ? 'rgba(99, 102, 241, 0.1)' : 'rgba(79, 70, 229, 0.1)',
                          color: theme.primary
                        }}
                      >
                        <ChevronDown className="w-6 h-6" />
                      </div>
                    </motion.div>
                  </div>
                  
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div 
                          className="pt-6 border-t"
                          style={{ borderColor: theme.borderLight }}
                        >
                          <p 
                            className="text-lg leading-relaxed"
                            style={{ 
                              color: theme.textSecondary,
                              fontFamily: '"Inter", sans-serif'
                            }}
                          >
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Final CTA Section */}
      <section className="py-24 px-6" style={{ backgroundColor: theme.surface }}>
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
                 style={{ 
                   backgroundColor: isDarkMode ? 'rgba(99, 102, 241, 0.1)' : 'rgba(79, 70, 229, 0.1)',
                   color: theme.primary
                 }}>
              <Rocket className="w-4 h-4" />
              <span className="text-sm font-medium">Ready to Start?</span>
            </div>
            
            <h2 
              className="text-5xl md:text-7xl font-bold mb-8 leading-tight"
              style={{ 
                color: theme.textMain,
                fontFamily: '"Playfair Display", serif'
              }}
            >
              Transform Your
              <br />
              <span 
                className="bg-gradient-to-r bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`
                }}
              >
                Productivity Today
              </span>
            </h2>
            
            <p 
              className="text-2xl mb-12 max-w-3xl mx-auto leading-relaxed"
              style={{ 
                color: theme.textSecondary,
                fontFamily: '"Inter", sans-serif'
              }}
            >
              Join thousands of users who have already upgraded their workflow with Premium features.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-16 py-6 rounded-2xl font-bold text-2xl transition-all duration-300 flex items-center gap-4 mx-auto shadow-2xl hover:shadow-3xl overflow-hidden"
                style={{ 
                  backgroundColor: theme.primary,
                  color: '#FFFFFF',
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                {/* Animated background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
                  animate={{ x: ['-200%', '200%'] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                />
                
                <Crown className="w-8 h-8 group-hover:rotate-12 transition-transform duration-300" />
                <span className="relative z-10">Start Your 14-Day Free Trial</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </motion.button>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm opacity-75">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4" style={{ color: theme.success }} />
                <span style={{ color: theme.textSecondary, fontFamily: '"Inter", sans-serif' }}>
                  No credit card required
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4" style={{ color: theme.success }} />
                <span style={{ color: theme.textSecondary, fontFamily: '"Inter", sans-serif' }}>
                  Cancel anytime
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4" style={{ color: theme.success }} />
                <span style={{ color: theme.textSecondary, fontFamily: '"Inter", sans-serif' }}>
                  30-day money-back guarantee
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PremiumPage;