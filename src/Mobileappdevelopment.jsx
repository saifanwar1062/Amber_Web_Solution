import React, { useState, useEffect } from "react";
import Quickenquiry from './Quickenquiry';
import { Helmet } from 'react-helmet-async';



const Mobileappdevelopment = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Custom SVG Icons
  const IconSmartphone = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  );

  const IconCode = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <polyline points="16,18 22,12 16,6" />
      <polyline points="8,6 2,12 8,18" />
    </svg>
  );

  const IconPalette = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="13.5" cy="6.5" r=".5" />
      <circle cx="17.5" cy="10.5" r=".5" />
      <circle cx="8.5" cy="7.5" r=".5" />
      <circle cx="6.5" cy="12.5" r=".5" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
    </svg>
  );

  const IconBarChart3 = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M3 3v18h18" />
      <rect width="4" height="7" x="7" y="10" rx="1" />
      <rect width="4" height="12" x="15" y="5" rx="1" />
    </svg>
  );

  const IconShield = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );

  const IconZap = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2" />
    </svg>
  );

  const IconArrowRight = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12,5 19,12 12,19" />
    </svg>
  );

  const IconCheckCircle = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22,4 12,14.01 9,11.01" />
    </svg>
  );

  const IconPlay = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <polygon points="5,3 19,12 5,21 5,3" />
    </svg>
  );

  const IconDownload = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7,10 12,15 17,10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );

  const IconUsers = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );

  const IconGlobe = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );

  const IconStar = ({ className }) => (
    <svg className={className} fill="currentColor" stroke="currentColor" viewBox="0 0 24 24">
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2" />
    </svg>
  );

  const IconTarget = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );

  const IconClock = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12,6 12,12 16,14" />
    </svg>
  );

  const IconAward = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21,13.89 7,23 12,20 17,23 15.79,13.88" />
    </svg>
  );

  const IconMessageCircle = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );

  const IconCalendar = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );

  const IconLayers = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <polygon points="12,2 2,7 12,12 22,7 12,2" />
      <polyline points="2,17 12,22 22,17" />
      <polyline points="2,12 12,17 22,12" />
    </svg>
  );

  const IconCpu = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
      <rect x="9" y="9" width="6" height="6" />
      <line x1="9" y1="1" x2="9" y2="4" />
      <line x1="15" y1="1" x2="15" y2="4" />
      <line x1="9" y1="20" x2="9" y2="23" />
      <line x1="15" y1="20" x2="15" y2="23" />
      <line x1="20" y1="9" x2="23" y2="9" />
      <line x1="20" y1="14" x2="23" y2="14" />
      <line x1="1" y1="9" x2="4" y2="9" />
      <line x1="1" y1="14" x2="4" y2="14" />
    </svg>
  );

  const IconDatabase = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  );

  const IconCloud = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  );

  const IconMonitor = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );

  const IconTablet = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  );

  const IconSettings = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1m17-4a4 4 0 0 0-8 0m8 8a4 4 0 0 0-8 0" />
    </svg>
  );

  const IconChevronRight = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <polyline points="9,18 15,12 9,6" />
    </svg>
  );

  // Sample portfolio data
  const portfolioItems = [
    {
      id: 1,
      title: "FoodieExpress",
      category: "Food Delivery",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "AI-powered food delivery platform with real-time tracking and personalized recommendations.",
      features: ["Real-time GPS tracking", "AI recommendations", "Multi-payment gateway"],
    },
    {
      id: 2,
      title: "FitTracker Pro",
      category: "Health & Fitness",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Comprehensive fitness ecosystem with wearable integration and social features.",
      features: ["Wearable sync", "Social challenges", "Progress analytics"],
    },
    {
      id: 3,
      title: "ShopSphere",
      category: "E-commerce",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Next-gen shopping experience with AR try-on and voice commerce features.",
      features: ["AR product preview", "Voice shopping", "Crypto payments"],
    },
    {
      id: 4,
      title: "WealthWise",
      category: "FinTech",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Smart investment platform with AI-driven portfolio management and insights.",
      features: ["AI portfolio optimization", "Risk analysis", "Tax optimization"],
    },
    {
      id: 5,
      title: "EduLearn Hub",
      category: "Education",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Interactive learning platform with personalized courses and virtual classrooms.",
      features: ["Personalized learning paths", "Live virtual classes", "Progress certification"],
    },
    {
      id: 6,
      title: "TravelMate",
      category: "Travel",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "All-in-one travel companion with AI-powered itinerary planning and local experiences.",
      features: ["Smart itinerary builder", "Local experience bookings", "Real-time travel alerts"],
    },
  ];

  // Services data with enhanced features and icons
  const services = [
    {
      icon: <IconSmartphone className="w-8 h-8 md:w-10 md:h-10" />,
      title: "Native iOS Development",
      description: "Premium iOS applications built with Swift and SwiftUI for exceptional Apple ecosystem integration.",
      features: ["SwiftUI & UIKit", "Apple Pay Integration", "Core ML & ARKit", "App Store Optimization"],
      gradient: "from-blue-600 to-purple-600",
      serviceIcon: <IconMonitor className="w-5 h-5" />,
    },
    {
      icon: <IconCode className="w-8 h-8 md:w-10 md:h-10" />,
      title: "Android Excellence",
      description: "High-performance Android apps with Kotlin and Jetpack Compose for modern user experiences.",
      features: ["Jetpack Compose", "Material You Design", "Google Play Console", "Android 14 Ready"],
      gradient: "from-purple-600 to-indigo-600",
      serviceIcon: <IconSettings className="w-5 h-5" />,
    },
    {
      icon: <IconLayers className="w-8 h-8 md:w-10 md:h-10" />,
      title: "Cross-Platform Solutions",
      description: "Unified app development with React Native and Flutter for maximum market reach.",
      features: ["React Native", "Flutter Framework", "Shared Codebase", "Native Performance"],
      gradient: "from-indigo-600 to-blue-600",
      serviceIcon: <IconTablet className="w-5 h-5" />,
    },
    {
      icon: <IconPalette className="w-8 h-8 md:w-10 md:h-10" />,
      title: "UI/UX Design",
      description: "Human-centered design approach creating intuitive and visually stunning interfaces.",
      features: ["Design Systems", "Accessibility First", "Motion Design", "User Research"],
      gradient: "from-blue-600 to-purple-600",
      serviceIcon: <IconPalette className="w-5 h-5" />,
    },
    {
      icon: <IconShield className="w-8 h-8 md:w-10 md:h-10" />,
      title: "Security & Compliance",
      description: "Enterprise-grade security implementations ensuring data protection and regulatory compliance.",
      features: ["End-to-end Encryption", "GDPR Compliance", "Biometric Auth", "Penetration Testing"],
      gradient: "from-purple-600 to-indigo-600",
      serviceIcon: <IconShield className="w-5 h-5" />,
    },
    {
      icon: <IconCloud className="w-8 h-8 md:w-10 md:h-10" />,
      title: "Cloud Integration",
      description: "Scalable cloud architectures with AWS, Azure, and Google Cloud for optimal performance.",
      features: ["Microservices", "Auto-scaling", "CDN Integration", "Real-time Sync"],
      gradient: "from-indigo-600 to-blue-600",
      serviceIcon: <IconCloud className="w-5 h-5" />,
    },
  ];

  // Enhanced stats
  const stats = [
    {
      value: "500+",
      label: "Apps Delivered",
      icon: <IconSmartphone className="w-4 h-4 md:w-5 md:h-5" />,
      color: "text-blue-600",
    },
    {
      value: "99.2%",
      label: "Client Retention",
      icon: <IconUsers className="w-4 h-4 md:w-5 md:h-5" />,
      color: "text-purple-600",
    },
    {
      value: "50M+",
      label: "App Downloads",
      icon: <IconDownload className="w-4 h-4 md:w-5 md:h-5" />,
      color: "text-indigo-600",
    },
    {
      value: "4.9/5",
      label: "App Store Rating",
      icon: <IconStar className="w-4 h-4 md:w-5 md:h-5" />,
      color: "text-blue-600",
    },
    {
      value: "200+",
      label: "Expert Developers",
      icon: <IconCode className="w-4 h-4 md:w-5 md:h-5" />,
      color: "text-purple-600",
    },
    {
      value: "12+",
      label: "Years Excellence",
      icon: <IconAward className="w-4 h-4 md:w-5 md:h-5" />,
      color: "text-indigo-600",
    },
  ];

  // Enhanced technologies
  const technologies = [
    {
      name: "React Native",
      icon: <IconLayers className="w-6 h-6 md:w-8 md:h-8" />,
      color: "text-blue-600",
    },
    {
      name: "Flutter",
      icon: <IconCpu className="w-6 h-6 md:w-8 md:h-8" />,
      color: "text-purple-600",
    },
    {
      name: "Swift",
      icon: <IconCode className="w-6 h-6 md:w-8 md:h-8" />,
      color: "text-indigo-600",
    },
    {
      name: "Kotlin",
      icon: <IconDatabase className="w-6 h-6 md:w-8 md:h-8" />,
      color: "text-blue-600",
    },
    {
      name: "Firebase",
      icon: <IconCloud className="w-6 h-6 md:w-8 md:h-8" />,
      color: "text-purple-600",
    },
    {
      name: "AWS",
      icon: <IconShield className="w-6 h-6 md:w-8 md:h-8" />,
      color: "text-indigo-600",
    },
  ];

  // Enhanced process steps
  const processSteps = [
    {
      step: "01",
      title: "Discovery & Strategy",
      description: "Deep dive into your business goals with comprehensive market research and technical feasibility analysis.",
      icon: <IconMessageCircle className="w-6 h-6 md:w-8 md:h-8" />,
      details: ["Stakeholder interviews", "Competitive analysis", "Technical architecture", "Project roadmap"],
      color: "from-blue-600 to-purple-600",
    },
    {
      step: "02",
      title: "Design & Prototyping",
      description: "Create stunning, user-centric designs with interactive prototypes and comprehensive design systems.",
      icon: <IconPalette className="w-6 h-6 md:w-8 md:h-8" />,
      details: ["User journey mapping", "Interactive prototypes", "Design systems", "Accessibility testing"],
      color: "from-purple-600 to-indigo-600",
    },
    {
      step: "03",
      title: "Development & Testing",
      description: "Agile development with continuous integration, comprehensive testing, and quality assurance.",
      icon: <IconCode className="w-6 h-6 md:w-8 md:h-8" />,
      details: ["Agile sprints", "Code reviews", "Automated testing", "Performance optimization"],
      color: "from-indigo-600 to-blue-600",
    },
    {
      step: "04",
      title: "Launch & Support",
      description: "Strategic app store deployment with ongoing maintenance, updates, and performance monitoring.",
      icon: <IconCheckCircle className="w-6 h-6 md:w-8 md:h-8" />,
      details: ["App store optimization", "Beta testing", "Analytics setup", "24/7 support"],
      color: "from-blue-600 to-purple-600",
    },
  ];


  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
       <Helmet>
                <title>Mobile App Development | Android & iOS Apps – Amber Web Solution</title>
                <meta name="description" content="Amber Web Solution offers custom mobile app development for Android & iOS. Expert app design, user-friendly UI/UX, scalable solutions, and complete app development." />
                <meta name="keywords" content="Mobile app development company, Android app development services, iOS app development services, Custom mobile app development, Best mobile app developers, Mobile application design & development, App development agency in India, Best mobile app development company in India for startups, Custom Android and iOS mobile app development services" />
        
            </Helmet>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>

      {/* Hero Section - Prioritized for mobile/tablet */}
      <section className="relative md:h-140 flex items-center justify-center overflow-hidden order-first">
        {/* Background with optimized image and gradients */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/65 via-purple-900/65 to-indigo-900/60 z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=2074&q=80"
            alt="Mobile App Development"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10"></div>

          {/* Animated gradient elements */}
          <div className="absolute top-1/4 left-1/6 w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 bg-cyan-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/6 w-20 h-20 sm:w-28 sm:h-28 md:w-40 md:h-40 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 right-1/3 w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        {/* Main Content */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

            {/* Text Content - Always first on mobile */}
            <div className="text-center lg:text-left order-1">


              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-white mb-5 leading-tight">
                Craft Exceptional
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 mt-2">
                  Mobile Apps
                </span>
                <span className="block text-white mt-2">That Convert</span>
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg md:text-xl lg:text-base xl:text-lg text-white/90 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed text-justify">
                Transform your creative concepts into engaging mobile apps that inspire users, drive engagement, and fuel business growth on iOS and Android.
              </p>

              {/* CTA Buttons */}
              <div className="w-full flex justify-center mb-8">
                <button onClick={() => setIsPopupOpen(true)} className="group bg-white text-blue-700 hover:bg-gray-50 font-semibold py-3 px-6 sm:px-8 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center text-sm sm:text-base cursor-pointer">
                  <span>Start Your Project</span>
                  <IconArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>


              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center lg:justify-center gap-4 md:gap-6 text-white/80 text-sm">
                <div className="flex items-center">
                  <IconStar className="w-4 h-4 text-yellow-400 mr-2" />
                  <span>4.9/5 Rating</span>
                </div>
                <div className="flex items-center">
                  <IconCheckCircle className="w-4 h-4 text-green-400 mr-2" />
                  <span>500+ Apps</span>
                </div>
                <div className="flex items-center">
                  <IconGlobe className="w-4 h-4 text-blue-400 mr-2" />
                  <span>50+ Countries</span>
                </div>
              </div>
            </div>

            {/* Phone Mockup - Second on mobile */}
            <div className="relative flex justify-center order-2">
              <div className="relative w-48 h-80 sm:w-60 sm:h-96 md:w-54 md:h-[400px] lg:w-72 lg:h-[440px] xl:w-70 xl:h-[480px]">
                {/* Phone Frame */}
                <div className="relative w-full h-full bg-gradient-to-b from-gray-900 to-black rounded-[2rem] p-2 shadow-2xl transform lg:rotate-3 hover:rotate-0 transition-transform duration-700">
                  <div className="w-full h-full bg-white rounded-[1.8rem] overflow-hidden relative">
                    {/* Screen Content */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 flex flex-col items-center justify-center p-4">
                      <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 text-center text-white mb-4">
                        <IconSmartphone className="w-8 h-8 mx-auto mb-2 text-white" />
                        <h3 className="text-sm font-bold mb-1">Your Mobile App </h3>
                        <p className="text-xs opacity-80">Beautiful, Fast, Secure</p>
                      </div>
                      {/* Fake List */}
                      <div className="space-y-3 w-full max-w-[85%]">
                        <div className="bg-white/20 rounded-lg p-3 flex items-center">
                          <div className="w-6 h-6 bg-white/30 rounded-full mr-3"></div>
                          <div className="flex-1">
                            <div className="h-2 bg-white/30 rounded mb-2"></div>
                            <div className="h-2 bg-white/20 rounded w-2/3"></div>
                          </div>
                        </div>
                        <div className="bg-white/20 rounded-lg p-3 flex items-center">
                          <div className="w-6 h-6 bg-white/30 rounded-full mr-3"></div>
                          <div className="flex-1">
                            <div className="h-2 bg-white/30 rounded mb-2"></div>
                            <div className="h-2 bg-white/20 rounded w-3/4"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Phone Details */}
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gray-800 rounded-full"></div>
                  <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gray-800 rounded-full"></div>
                </div>





              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}

      </section>

      {/* Enhanced Services Section with Icons */}
      <section
        id="services"
        className="mt-3 py-8 md:py-10 lg:py-12 px-4 sm:px-6 md:px-8 bg-white relative"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-purple-50/20 to-indigo-50/30"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Heading */}
          <div className="text-center mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4 leading-snug">
              Comprehensive Mobile
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Development Services
              </span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed text-justify md:text-center px-2 sm:px-0">
              Idea to launch, we provide full-cycle mobile app development solutions that bring your idea to market-ready apps with intuitive user experience and robust features.
            </p>
          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-lg lg:rounded-xl p-5 md:p-6 shadow-md hover:shadow-lg transition-all duration-500 hover:-translate-y-1 border border-gray-100 overflow-hidden"
              >
                {/* Gradient Hover Background */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-br ${service.gradient} transition-opacity duration-500`}
                ></div>

                {/* Floating Icon Circle */}
                <div className="absolute top-3 right-3 w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  {/* Main Icon */}
                  <div
                    className={`text-transparent bg-clip-text bg-gradient-to-r ${service.gradient} mb-3 group-hover:scale-105 transition-transform duration-300 flex justify-start`}
                  >
                    {service.icon}
                  </div>

                  {/* Title with Service Icon */}
                  <h3 className="flex items-center text-lg md:text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                    <span className="flex-shrink-0 mr-2">{service.serviceIcon}</span>
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-snug sm:leading-relaxed tracking-normal text-justify mb-3">
                    {service.description}
                  </p>


                  {/* Features */}
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start text-gray-600 text-xs md:text-sm"
                      >
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-2 flex-shrink-0 mt-1.5"></div>
                        <span className="text-justify">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Learn More Button */}

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Enhanced Technologies Section */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8ZGVmcz4KICAgIDxwYXR0ZXJuIGlkPSJkb3RzIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8Y2lyY2xlIGN4PSIyIiBjeT0iMiIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZG90cykiLz4KPC9zdmc+')] opacity-20"></div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-12 md:mb-16">

            <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
              Cutting-Edge Technologies
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                We Master
              </span>
            </h2>
            <p className="text-base md:text-lg text-white/80 max-w-4xl mx-auto leading-relaxed text-justify">
              We employ the most up-to-date technologies and frameworks to create future-proof, high-performing, and scalable mobile apps with sophisticated functionalities and features.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 md:gap-6">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 md:p-6 flex flex-col items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-lg"
              >
                <div
                  className={`mb-3 md:mb-4 ${tech.color} group-hover:scale-105 transition-transform duration-500`}
                >
                  {tech.icon}
                </div>
                <h3 className="text-sm md:text-base font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-400 transition-all duration-500 text-center">
                  {tech.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Process Section */}
      <section
        id="process"
        className="py-10 md:py-12 px-4 md:px-6 bg-gradient-to-br from-gray-50 to-white"
      >
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              From Concept to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 block md:inline-block">
                App Store Success
              </span>
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto text-justify leading-relaxed">
              Our tested mobile app development process promotes timely delivery, cost-effectiveness, and superior user satisfaction through planning and execution.
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="group flex flex-col items-center relative">
                {/* Connector Line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-14 left-3/4 w-full h-0.5 bg-gradient-to-r from-blue-300 to-purple-300 z-0"></div>
                )}

                {/* Step Card */}
                <div className="relative z-10 bg-white rounded-xl p-6 md:p-7 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1.5 border border-gray-100 w-full h-full flex flex-col">
                  {/* Icon */}
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300 shadow-md`}
                  >
                    <div className="text-white text-2xl">{step.icon}</div>
                  </div>

                  {/* Step Number */}
                  <div
                    className={`text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r ${step.color} mb-2 opacity-20 flex justify-center`}
                  >
                    {step.step}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 text-center leading-tight">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 mb-4 text-base leading-relaxed text-center flex-grow">
                    {step.description}
                  </p>

                  {/* Details */}
                  <ul className="space-y-2 mt-auto">
                    {step.details.map((detail, i) => (
                      <li
                        key={i}
                        className="text-sm text-gray-500 flex items-start"
                      >
                        <div
                          className={`w-2 h-2 bg-gradient-to-r ${step.color} rounded-full mr-3 mt-1.5 flex-shrink-0`}
                        ></div>
                        <span className="text-justify leading-snug">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Portfolio Section */}
      <section id="portfolio" className="py-12 md:py-16 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16">

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Apps That Drive
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Business Success
              </span>
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify">
              Check out our portfolio of industry-leading mobile apps, designed to provide smooth user experiences, quantifiable business growth, and cutting-edge digital solutions.
            </p>
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {portfolioItems.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
              >
                {/* Image Section */}
                <div className="relative h-48 md:h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-purple-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  {/* Hover Button */}

                  {/* Category Tag */}
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full shadow-sm">
                    <span className="text-xs font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 md:p-8">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300 flex justify-center">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-base leading-relaxed mb-4 text-center">
                    {item.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-4">
                    {item.features.slice(0, 2).map((feature, i) => (
                      <div
                        key={i}
                        className="flex items-center text-gray-600 text-sm"
                      >
                        <IconCheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        <span className="text-justify">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* View Details Link */}

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Testimonials Section */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 relative overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgPGcgZmlsbD0icmdiYSgwLDAsMCwwLjAzKSIgZmlsbC1vcGFjaXR5PSIwLjEiPgogICAgICA8cGF0aCBkPSJtMzYgMzRjMC02LjA3MS00LjkyOS0xMS0xMS0xMXMtMTEgNC45MjktMTEgMTEgNC45MjkgMTEgMTEgMTEgMTEtNC45MjkgMTEtMTF6Ii8+CiAgICA8L2c+CiAgPC9nPgo8L3N2Zz4=')] opacity-20"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16">

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients
              <span className="text-4xl py-2 block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Say About Us
              </span>
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify">
              Read genuine customer reviews from business leaders and entrepreneurs giving feedback on their experience working with our mobile app development team and the significant outcomes attained.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {

                role: "CEO & Founder",
                company: "TechStart Ventures",
                avatar: "SJ",
                rating: 3,
                text: "The AppCraft team delivered an exceptional fintech app that exceeded all our expectations. Their technical expertise and attention to user experience boosted engagement by 300% in the first quarter.",
                gradient: "from-blue-600 to-purple-600",
              },
              {

                role: "CTO",
                company: "HealthTech Solutions",
                avatar: "MC",
                rating: 4,
                text: "Working with AppCraft was a game-changer. They managed complex compliance seamlessly while building a beautiful, intuitive healthcare app that our patients love.",
                gradient: "from-purple-600 to-indigo-600",
              },
              {

                role: "Product Director",
                company: "EcoCommerce Inc.",
                avatar: "ER",
                rating: 5,
                text: "The e-commerce app they built has generated over $2M in revenue in just 8 months. Their expertise in user psychology and conversion optimization is phenomenal.",
                gradient: "from-indigo-600 to-blue-600",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 relative overflow-hidden"
              >
                {/* Accent Shape */}
                <div
                  className={`absolute top-0 right-0 w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br ${testimonial.gradient} opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity duration-500`}
                ></div>

                <div className="relative z-10">
                  {/* Stars */}
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <IconStar
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>


                  {/* Quote */}
                  <blockquote className="text-gray-700 mb-6 leading-relaxed italic text-base text-justify">
                    "{testimonial.text}"
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center justify-center">
                    <div
                      className={`w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br ${testimonial.gradient} rounded-full flex items-center justify-center text-white font-bold text-lg mr-4 group-hover:scale-105 transition-transform duration-500`}
                    >
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base flex justify-center">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {testimonial.role}
                      </p>
                      <p className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section
        className="py-8 md:py-10 px-3 md:px-4 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white relative overflow-hidden"
      >
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-32 h-32 md:w-40 md:h-40 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 md:w-40 md:h-40 bg-cyan-500/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-28 h-28 md:w-36 md:h-36 bg-purple-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse delay-2000"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">


          <h2 className="text-2xl md:text-4xl font-bold mb-4 leading-snug">
            Let's Build Your Next
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Mobile Success Story
            </span>
          </h2>

          <p className="text-sm md:text-base mb-6 md:mb-8 max-w-2xl mx-auto leading-relaxed text-white/80 text-justify">
            Turn your concept into a strong mobile app that motivates user interaction, increases revenue, and provides outstanding experiences. Let's make your dream come true today.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6 md:mb-8">
            <button onClick={() => setIsPopupOpen(true)} className="group bg-white text-blue-700 hover:bg-gray-100 font-semibold py-2.5 px-5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1 flex items-center justify-center text-sm md:text-base cursor-pointer">

              <span>Get Free Consultation</span>
              <IconArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="tel:+919355544035" className="group bg-white/10 border border-white/30 hover:bg-white/20 font-semibold py-2.5 px-5 rounded-full transition-all duration-300 backdrop-blur-md transform hover:-translate-y-1 flex items-center justify-center text-sm md:text-base">

              <span>Call Us Now</span>
            </a>
          </div>

          {/* Mini CTAs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 max-w-3xl mx-auto">
            <div className="bg-white/5 backdrop-blur-md rounded-lg p-4 border border-white/10">
              <IconClock className="w-6 h-6 md:w-7 md:h-7 mb-2 mx-auto text-cyan-400" />
              <h3 className="font-bold mb-1 text-sm md:text-base">
                Free 30-Min Consultation
              </h3>
              <p className="text-white/70 text-xs md:text-sm text-justify">
                Discuss your project with our experts and get personalized
                recommendations
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-lg p-4 border border-white/10">
              <IconTarget className="w-6 h-6 md:w-7 md:h-7 mb-2 mx-auto text-blue-400" />
              <h3 className="font-bold mb-1 text-sm md:text-base">Custom Quote</h3>
              <p className="text-white/70 text-xs md:text-sm text-justify">
                Get a detailed proposal tailored specifically to your project
                requirements
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-lg p-4 border border-white/10">
              <IconAward className="w-6 h-6 md:w-7 md:h-7 mb-2 mx-auto text-purple-400" />
              <h3 className="font-bold mb-1 text-sm md:text-base">Quality Guarantee</h3>
              <p className="text-white/70 text-xs md:text-sm text-justify">
                100% satisfaction guarantee with ongoing support and maintenance
              </p>
            </div>
          </div>
        </div>
      </section>

      <br />
      <Quickenquiry
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </div>
  );
};

export default Mobileappdevelopment;