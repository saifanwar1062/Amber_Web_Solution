import React, { useState, useEffect } from 'react';
import {
  Cloud,
  Shield,
  Settings,
  Zap,
  Lock,
  Monitor,
  Database,
  Cpu,
  Globe,
  HardDrive,
  Wifi,
  CheckCircle,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Star,
  Users,
  Award,
  TrendingUp,
  Clock,
  Wrench,
  Headphones,
  AlertTriangle,
  Calendar,
  MessageSquare,
  Target,
  Play,
  Heart
} from 'lucide-react';
import Quickenquiry from './Quickenquiry';
import { Link } from 'react-router-dom';
import cloudimage from "./assets/Cloud_image.png"
import { Helmet } from 'react-helmet-async';
const Cloudservicesmaintenance = () => {
  const [activeService, setActiveService] = useState(0);
  const [animatedElements, setAnimatedElements] = useState([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const [aboutDisplay, setAboutDisplay] = useState(false);

  useEffect(() => {
    setIsLoaded(true);



    // Generate animated cloud elements
    const elements = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 30 + 20,
      speed: Math.random() * 2 + 1,
      opacity: Math.random() * 0.3 + 0.1
    }));
    setAnimatedElements(elements);



    // Animate elements
    const interval = setInterval(() => {
      setAnimatedElements(prev =>
        prev.map(el => ({
          ...el,
          x: (el.x + el.speed) % 100
        }))
      );
    }, 100);

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      clearInterval(interval);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const handleOnClick = () => {
    setAboutDisplay(!aboutDisplay);
  };

  const cloudServices = [
    {
      icon: Cloud,
      title: "Cloud Infrastructure",
      description: "Scalable and secure cloud solutions tailored for your business needs",
      features: ["AWS/Azure/GCP Setup", "Auto-scaling", "Load Balancing", "Disaster Recovery"]
    },
    {
      icon: Shield,
      title: "Security Management",
      description: "Comprehensive security protocols to protect your cloud environment",
      features: ["24/7 Monitoring", "Threat Detection", "Data Encryption", "Compliance Management"]
    },
    {
      icon: Settings,
      title: "Maintenance & Support",
      description: "Proactive maintenance and round-the-clock technical support",
      features: ["Regular Updates", "Performance Optimization", "Backup Management", "Technical Support"]
    },
    {
      icon: Database,
      title: "Data Management",
      description: "Efficient data storage, backup, and recovery solutions",
      features: ["Data Migration", "Automated Backups", "Data Analytics", "Storage Optimization"]
    }
  ];

  const maintenanceServices = [
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Website Monitoring",
      description: "24/7 monitoring of your website's performance, uptime, and security vulnerabilities.",
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Database Management",
      description: "Regular database optimization, backups, and maintenance for optimal performance.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Security Updates",
      description: "Regular security patches, malware scanning, and protection against cyber threats.",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Performance Optimization",
      description: "Speed optimization, caching implementation, and performance monitoring.",
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Content Updates",
      description: "Regular content updates, plugin management, and feature enhancements.",
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: "Technical Support",
      description: "Dedicated technical support team available to resolve any issues promptly.",
    },
  ];

  const features = [
    { icon: Zap, title: "99.9% Uptime", desc: "Guaranteed reliability" },
    { icon: Lock, title: "Enterprise Security", desc: "Bank-level protection" },
    { icon: Monitor, title: "24/7 Monitoring", desc: "Continuous oversight" },
    { icon: Cpu, title: "High Performance", desc: "Optimized infrastructure" }
  ];

  const stats = [
    { icon: Users, number: "500+", label: "Clients Served" },
    { icon: Award, number: "99.9%", label: "Uptime Record" },
    { icon: TrendingUp, number: "24/7", label: "Support Available" },
    { icon: Star, number: "4.9", label: "Client Rating" }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "Tech Innovators Inc.",
      text: "Amber Web Solution transformed our cloud infrastructure. Their maintenance service is exceptional!",
      rating: 5
    },
    {
      name: "Michael Chen",
      company: "Digital Solutions Ltd.",
      text: "Outstanding cloud services with proactive monitoring. Highly recommended!",
      rating: 3
    },
    {
      name: "Emily Rodriguez",
      company: "Growth Ventures",
      text: "Reliable, secure, and scalable. Exactly what we needed for our growing business.",
      rating: 4
    }
  ];

  const plans = [
    {
      name: "Basic",
      price: "$99",
      period: "/month",
      features: [
        "Weekly backups",
        "Security monitoring",
        "Basic updates",
        "Email support",
        "Monthly reports",
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: "$199",
      period: "/month",
      features: [
        "Daily backups",
        "24/7 monitoring",
        "Priority updates",
        "Phone & email support",
        "Weekly reports",
        "Performance optimization",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "$399",
      period: "/month",
      features: [
        "Real-time backups",
        "Advanced monitoring",
        "Instant updates",
        "Dedicated support manager",
        "Daily reports",
        "Custom optimizations",
        "Priority response",
      ],
      popular: false,
    },
  ];


  const [isPopupOpen, setIsPopupOpen] = useState(false);

  
  return (
    <div className="min-h-screen bg-white">
       <Helmet>
                <title>Cloud Services & Maintenance | Secure IT Solutions – Amber Web Solution</title>
                <meta name="description" content="Amber Web Solution offers cloud services and maintenance, including hosting, data security, backup, and scalable IT solutions. Reliable cloud support for businesses." />
                <meta name="keywords" content="Cloud services company, Cloud maintenance solutions, Cloud hosting and security, Cloud data backup services, Cloud infrastructure management, Scalable cloud solutions, Cloud migration and support, Affordable cloud services India, Best cloud services and maintenance provider in India, Secure cloud hosting and data backup solutions, Managed cloud services for small and medium businesses" />
            
            </Helmet>
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center py-8 sm:py-12 lg:py-16 bg-gradient-to-br from-blue-900/90 via-indigo-900/90 to-purple-900/90 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage:  `url(${cloudimage})`  }}
        />
        <div className="absolute inset-0 bg-blue-950/40 z-0" />

        {/* Decorative Blobs */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-40 h-40 sm:w-56 sm:h-56 lg:w-72 lg:h-72 bg-purple-500/20 rounded-full blur-3xl" />

        {/* Main Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl mt-7">
          {/* Heading */}
          <h1 className="py-2 text-3xl sm:text-4xl md:text-4xl lg:text-4xl xl:text-5xl font-bold mb-4 md:mb-6 text-white mx-auto max-w-3xl">
            Enterprise Cloud{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Solutions
            </span> & Maintenance
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 text-white max-w-3xl mx-auto text-center font-bold">
           Grow your business with secure, dependable, and high-performance cloud services coupled with total maintenance solutions. Deploy quicker, grow wiser, and manage with ease.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8 max-w-4xl mx-auto">
            {features.map(({ icon: Icon, title }, index) => (
              <div key={index} className="flex items-center justify-center text-slate-200 group hover:text-white transition-colors">
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-blue-300 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-sm sm:text-base font-medium">{title}</span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <button
            onClick={() => setIsPopupOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 sm:py-4 sm:px-8 rounded-lg transition-all duration-300 flex items-center justify-center mx-auto group shadow-lg hover:shadow-xl hover:shadow-indigo-500/25 transform hover:scale-105 mb-8 sm:mb-12"
          >
            <span className="cursor-pointer text-sm sm:text-base lg:text-lg">Start Your Project</span>
            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
          </button>


        </div>
      </section>
      {/* About Section */}
      <section className="py-10 md:py-14 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-center">

            {/* Heading - Always First on Mobile */}
            <div className="w-full lg:w-1/2 mb-8 lg:mb-0 order-first text-center lg:text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 leading-snug">
                Why Amber Web Solution for Your{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Cloud & Maintenance Solutions?
                </span>
              </h2>
              <p className="text-base sm:text-lg text-gray-600 mb-6 leading-relaxed text- lg:text-center">
                With 10+ years of experience in cloud infrastructure and support, we've assisted 500+ companies in revolutionizing operations with secure, scalable, and stable cloud solutions.
              </p>
            </div>

            {/* Right Visual - Second on Mobile */}
            <div className="w-full lg:w-1/2 relative order-last lg:order-last mb-8 lg:mb-0">
              <div className="relative z-10  bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-5 md:p-6 shadow-lg mx-auto max-w-md">
              
                <div className="grid grid-cols-2 gap-3 md:gap-4">

                  <div className="bg-white rounded-xl p-4 text-center shadow hover:shadow-md transition-shadow duration-300">
                    <Database className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h4 className="text-sm sm:text-base font-semibold text-gray-800 mb-1">Cloud Migration</h4>
                    <p className="text-xs text-gray-600 flex justify-center">Seamless transition</p>
                  </div>

                  <div className="bg-white rounded-xl p-4 text-center shadow hover:shadow-md transition-shadow duration-300">
                    <Monitor className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                    <h4 className="text-sm sm:text-base font-semibold text-gray-800 mb-1">Real-time Monitoring</h4>
                    <p className="text-xs text-gray-600 flex justify-center">24/7 system health</p>
                  </div>

                  <div className="bg-white rounded-xl p-4 text-center shadow hover:shadow-md transition-shadow duration-300">
                    <HardDrive className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h4 className="text-sm sm:text-base font-semibold text-gray-800 mb-1">Backup Solutions</h4>
                    <p className="text-xs text-gray-600 flex justify-center">Automated recovery</p>
                  </div>

                  <div className="bg-white rounded-xl p-4 text-center shadow hover:shadow-md transition-shadow duration-300">
                    <Wifi className="w-8 h-8 text-violet-600 mx-auto mb-2" />
                    <h4 className="text-sm sm:text-base font-semibold text-gray-800 mb-1">Network Security</h4>
                    <p className="text-xs text-gray-600 flex justify-center">Firewall protection</p>
                  </div>
                </div>
              </div>

              {/* Decorative Circles */}
              <div className="absolute -top-3 -right-3 w-12 h-12 md:w-16 md:h-16 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-3 -left-3 w-14 h-14 md:w-20 md:h-20 bg-purple-200 rounded-full opacity-20 animate-pulse"></div>
            </div>
          </div>

          {/* Features and Button - Centered */}
          <div className="mt-8 lg:mt-2 flex flex-col items-left">
            <div className="w-full max-w-2xl space-y-4">
              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mr-0 sm:mr-3 flex-shrink-0 mb-2 sm:mb-0">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">Enterprise-Grade Security</h3>
                  <p className="text-gray-600 text-sm sm:text-base text-center sm:text-justify">
                    Bank-level encryption, MFA, and continuous monitoring to protect your data and applications.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-violet-500 rounded-full flex items-center justify-center mr-0 sm:mr-3 flex-shrink-0 mb-2 sm:mb-0">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">Lightning-Fast Performance</h3>
                  <p className="text-gray-600 text-sm sm:text-base text-center sm:text-justify">
                    Optimized infrastructure with CDN, auto-scaling, and 99.9% uptime guarantee.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mr-0 sm:mr-3 flex-shrink-0 mb-2 sm:mb-0">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">24/7 Expert Support</h3>
                  <p className="text-gray-600 text-sm sm:text-base text-center sm:text-justify">
                    Round-the-clock support from certified cloud engineers and maintenance specialists.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link to='/Aboutus' className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-md text-sm sm:text-base">
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Cloud Services Section */}
      <section className="py-6 sm:py-8 bg-white">
        <div className="container mx-auto px-3 sm:px-4">
          {/* Section Header */}
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-2">
              Our Cloud Services
            </h2>
            <p className="text-sm sm:text-base text-black max-w-xl mx-auto text-justify">
              Comprehensive cloud solutions designed to scale with your business needs.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {cloudServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={index}
                  className={`${index % 2 === 0
                      ? "bg-gradient-to-br from-blue-50 to-indigo-50"
                      : "bg-gradient-to-br from-purple-50 to-violet-50"
                    } p-4 sm:p-5 rounded-lg shadow hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 text-center`}
                >
                  {/* Centered Icon */}
                  <div className="flex justify-center mb-3">
                    <IconComponent
                      className={`w-10 h-10 sm:w-12 sm:h-12 ${index % 2 === 0 ? "text-blue-600" : "text-purple-600"
                        }`}
                    />
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-2 ">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base mb-3 flex justify-center">
                    {service.description}
                  </p>

                  <ul className="space-y-1.5 text-left max-w-md mx-auto">
                    {service.features.map((feature, fIndex) => (
                      <li
                        key={fIndex}
                        className="flex items-center text-gray-700 text-sm sm:text-base flex justify-center"
                      >
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Maintenance Services Section */}
      <section className="py-12 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Our Maintenance Services
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto text-justify">
              Comprehensive solutions to keep your website and applications running at peak performance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {maintenanceServices.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group hover:-translate-y-2"
              >
                <div className="bg-gradient-to-br from-blue-900 to-purple-900 w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-center">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Our Maintenance Approach
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto text-justify">
              A systematic and proactive methodology that ensures your website and cloud infrastructure remain secure, fast, and reliable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2 mb-4">
                <div className="bg-gradient-to-br from-blue-900 to-purple-900 w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                  1. Assessment
                </h3>
                <p className="text-gray-600 text-center">
                  Comprehensive analysis of your website's current state and requirements.
                </p>
              </div>
            </div>

            <div className="text-center group">
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2 mb-4">
                <div className="bg-gradient-to-br from-blue-900 to-purple-900 w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Settings className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                  2. Setup
                </h3>
                <p className="text-gray-600 text-center">
                  Implementation of monitoring tools and maintenance protocols.
                </p>
              </div>
            </div>

            <div className="text-center group">
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2 mb-4">
                <div className="bg-gradient-to-br from-blue-900 to-purple-900 w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Monitor className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                  3. Monitor
                </h3>
                <p className="text-gray-600 text-center">
                  24/7 monitoring and proactive identification of potential issues.
                </p>
              </div>
            </div>

            <div className="text-center group">
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2 mb-4">
                <div className="bg-gradient-to-br from-blue-900 to-purple-900 w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                  4. Optimize
                </h3>
                <p className="text-gray-600 text-center">
                  Continuous optimization and performance improvements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 md:py-12 bg-gradient-to-r from-indigo-900 via-purple-900 to-blue-900">
        <div className="container mx-auto px-3 sm:px-4">
          {/* Section Header */}
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">
              Our Track Record Speaks
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-blue-200 max-w-xl mx-auto text-center">
              Delivering excellence in cloud services and maintenance with measurable results
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center text-white">
                  <div className="text-blue-300 mb-2 flex justify-center">
                    <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
                  </div>
                  <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-1">
                    {stat.number}
                  </div>
                  <div className="text-blue-200 text-xs sm:text-sm md:text-base">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

     

      {/* Testimonials */}
      <section className="py-10 md:py-14 bg-gray-50">
        <div className="container mx-auto px-3 sm:px-4">
          {/* Section Header */}
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
              What Our Clients Say
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 flex justify-center">
              Trusted by businesses worldwide
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-4 sm:p-5 md:p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300"
              >
                {/* Rating */}
                <div className="flex justify-center mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>


                {/* Review */}
                <p className="text-gray-600 mb-3 italic text-xs sm:text-sm md:text-base text-justify">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div>

                  <div className="text-xs sm:text-sm text-black flex justify-center">
                    {testimonial.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 md:py-14 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              Ready to Transform Your Cloud Infrastructure?
            </h2>
            <p className="text-base sm:text-lg mb-6 text-blue-100 text-justify">
              Join hundreds of satisfied clients who trust us with their cloud services and maintenance needs.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6 md:mb-8">
              <button onClick={() => setIsPopupOpen(true)} className="cursor-pointer bg-white text-blue-900 hover:bg-blue-50 px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
                Start Free Consultation
              </button>
             
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 text-center">
              <div className="flex flex-col items-center">
                <Phone className="w-5 h-5 md:w-6 md:h-6 text-blue-300 mb-1" />
                <span className="text-blue-100 text-sm sm:text-base">+91-9355544035</span>
              </div>
              <div className="flex flex-col items-center">
                <Mail className="w-5 h-5 md:w-6 md:h-6 text-blue-300 mb-1" />
                <span className="text-blue-100 text-sm sm:text-base">support@amberwebsolution.com</span>
              </div>
              <div className="flex flex-col items-center">
                <MapPin className="w-5 h-5 md:w-6 md:h-6 text-blue-300 mb-1" />
                <span className="text-blue-100 text-sm sm:text-base">24/7 Global Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Quickenquiry
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
      <br />
    </div>
  );
};

export default Cloudservicesmaintenance;