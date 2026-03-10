import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Star,
  Globe,
  Code,
  Mail,
  Phone,
  MessageSquare,
  TrendingUp,
  Target,
  BarChart3,
} from 'lucide-react';
import { motion } from "framer-motion";
import bg_image from './assets/Homepage_image.png'
import { Link } from 'react-router-dom';
import Quickenquiry from './Quickenquiry';
import Contacthomepage from './Contacthomepage';
import { Helmet } from 'react-helmet-async';
function Homepage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [email, setEmail] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    isNotRobot: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const services = [
    {
      icon: <Code className="w-4 h-4 sm:w-5 sm:h-5 text-white" />,
      title: "Web Development",
      description: "Custom web solutions built with cutting-edge technologies."
    },
    {
      icon: <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-white" />,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications for iOS & Android."
    },
    {
      icon: <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />,
      title: "Cloud Services",
      description: "Scalable cloud infrastructure and maintenance solutions."
    },
    {
      icon: <Target className="w-4 h-4 sm:w-5 sm:h-5 text-white" />,
      title: "Enterprise Solutions",
      description: "ERP, CRM, and business automation for large-scale operations."
    },
  ];

  const testimonials = [
    {

      company: "Tech Innovations Inc.",
      text: "Outstanding work! They delivered beyond our expectations and the project was completed on time. A truly professional team!",
      rating: 5
    },
    {

      company: "Digital Marketing Pro",
      text: "Professional team with excellent communication. Our website performance improved by 300% thanks to their expertise.",
      rating: 5
    },
    {

      company: "Creative Studios",
      text: "Innovative solutions and great attention to detail. Highly recommend their services for any business looking to grow.",
      rating: 5
    }
  ];

  const projects = [
    {
      title: "Enterprise ERP System",
      category: "Enterprise Solution",
      description: "Implemented a comprehensive ERP system for supply chain management with real-time inventory tracking, automated billing, and advanced reporting capabilities.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&h=400&q=80",
      path: "/Erpcrmsolution"
    },
    {
      title: "Mobile Banking Application",
      category: "Mobile Development",
      description: "Developed a secure mobile banking application with features including fund transfers, bill payments, account management, and biometric authentication for iOS and Android.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&h=400&q=80",
      path: "/Mobileappdevelopment"
    },
    {
      title: "E-Commerce Web Platform",
      category: "Web Development",
      description: "Built a high-performance e-commerce platform with advanced features including payment gateway integration, AI-powered recommendations, and cloud-based infrastructure.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=600&h=400&q=80",
      path: "/Ecommercesolution"
    }
  ];
  const heading = [
    { text: "Amber Web Solution", color: "text-blue-200" },
    { text: "Enterprise IT Solutions Company", color: "text-white" },
    {
      text: '"Building Tomorrow\'s Technology Today"',
      color: "bg-gradient-to-r from-purple-200 to-blue-200 bg-clip-text text-transparent",
      size: "text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl" // Much smaller than main heading
    }
  ];
  // Validation functions
  const validateName = (name) => {
    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!name.trim()) return 'Name is required';
    if (!nameRegex.test(name)) return 'Name should only contain letters and spaces';
    if (name.trim().length < 2) return 'Name must be at least 2 characters';
    return '';
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) return 'Email is required';
    if (!emailRegex.test(email)) return 'Please enter a valid email address';
    return '';
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,15}$/;
    if (!phone.trim()) return 'Phone number is required';
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) return 'Please enter a valid phone number';
    return '';
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === 'name') {
      const filteredValue = value.replace(/[^a-zA-Z\s]/g, '');
      setFormData(prev => ({
        ...prev,
        [name]: filteredValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const newErrors = {};

    newErrors.name = validateName(formData.name);
    newErrors.email = validateEmail(formData.email);
    newErrors.phone = validatePhone(formData.phone);

    if (!formData.service) newErrors.service = 'Please select a service';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    if (!formData.isNotRobot) newErrors.isNotRobot = 'Please confirm you are not a robot';

    Object.keys(newErrors).forEach(key => {
      if (!newErrors[key]) delete newErrors[key];
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Form submitted successfully!');
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
        isNotRobot: false
      });
    }

    setIsSubmitting(false);
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNewsletterSubmit = () => {
    if (email.trim() && email.includes('@')) {
      alert('Thank you for subscribing!');
      setEmail('');
    } else {
      alert('Please enter a valid email address.');
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [testimonials.length]);
  // Animation for each character
  const charVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05, // adjust typing speed
        duration: 0.4,
        ease: "easeOut"
      }
    })
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Amber Web Solution | Enterprise IT Solutions Company</title>
        <meta name="description" content="Amber Web Solution is a leading IT solutions company providing custom web development, mobile app development, cloud services, ERP/CRM solutions, and enterprise software. We deliver scalable, secure digital transformations." />
        <meta name="keywords" content="Amber Web Solution, IT solutions, web development company, mobile app development, cloud services, ERP solutions, CRM software, custom software development, enterprise solutions, digital transformation, software development services" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Amber Web Solution" />
        <meta name="publisher" content="https://www.amberwebsolution.com/"/>
        <meta name="language" content="en" />
        <meta name="revisit-after" content="7 days" />
      </Helmet>
      {/* Hero Section - Enhanced Responsive */}
      <div
        className="relative overflow-hidden bg-cover bg-center md:h-140 flex items-center"
        style={{
          backgroundImage: `url(${bg_image})`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-700/50 via-purple-800/50 to-indigo-700/50"></div>

        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-4 sm:top-8 sm:left-8 lg:top-16 lg:left-16 w-8 h-8 sm:w-16 sm:h-16 lg:w-24 lg:h-24 bg-blue-400 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 lg:bottom-16 lg:right-16 w-6 h-6 sm:w-12 sm:h-12 lg:w-20 lg:h-20 bg-purple-400 rounded-full blur-xl animate-pulse delay-75"></div>
          <div className="absolute top-1/2 left-1/4 w-4 h-4 sm:w-8 sm:h-8 lg:w-16 lg:h-16 bg-indigo-400 rounded-full blur-xl animate-pulse delay-150"></div>
        </div>

        <div className="relative z-10 container mx-auto px-3 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center py-8 sm:py-12 lg:py-20">

            {/* Left side - Content */}
            <div className="space-y-4 sm:space-y-8 text-center lg:text-left order-1 lg:order-1 md:-mt-10">
              <div className="space-y-4 sm:space-y-6">
                {/* Heading */}
                <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-4xl font-bold leading-tight text-white drop-shadow-lg mt-5">
                  {heading.map((line, lineIndex) => (
                    <span
                      key={lineIndex}
                      className={`${line.color} ${line.size || ''} block ${lineIndex === 2 ? 'mt-2 font-medium' : ''}`}
    >
                  {line.text.split("").map((char, i) => (
                    <motion.span
                      key={i}
                      custom={i + lineIndex * 20}
                      initial="hidden"
                      animate="visible"
                      variants={charVariant}
                      className="inline-block"
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </span>
  ))}
              </h1>

              {/* Tags */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3 mt-6">
                <span className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-white text-xs sm:text-sm md:text-base font-medium border border-white/30">
                  Web Development
                </span>
                <span className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-white text-xs sm:text-sm md:text-base font-medium border border-white/30">
                  Mobile Apps
                </span>
                <span className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-white text-xs sm:text-sm md:text-base font-medium border border-white/30 hidden sm:inline-block">
                  Cloud Services
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mt-8">
              <button
                onClick={() => setIsPopupOpen(true)}
                className="cursor-pointer bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center group transition duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base md:text-lg"
              >
                Get Free Consultation
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <Link
                to="/Portfolio"
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center group transition duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base md:text-lg"
              >
                View Our Work
              </Link>
            </div>
          </div>

          {/* Right side - Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 order-2 lg:order-2">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white/15 backdrop-blur-md rounded-xl p-3 sm:p-5 shadow-lg border border-white/25"
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 p-2 sm:p-2.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
                    {service.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white text-sm sm:text-base mb-1 sm:mb-2">
                      {service.title}
                    </h3>
                    <p className="text-blue-100 text-xs sm:text-sm leading-relaxed text-center">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>

      {/* What We Do Section - Enhanced Mobile Layout */ }
  <div className="py-8 sm:py-12 lg:py-16 bg-gradient-to-br from-gray-50 to-blue-50">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-8 sm:mb-12">
        <div className="mb-3 sm:mb-4">
          <span className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold px-3 sm:py-2 sm:px-4 rounded-lg text-s sm:text-s -mt-3">
            What We Offer
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
          Our IT & Tech Services
        </h2>
        <p className="text-gray-600 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed px-4 text-justify">
          We deliver cutting-edge IT solutions and enterprise software development to drive digital transformation and accelerate business growth in the modern technology landscape.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
        {/* IT Solutions - PRIMARY */}
        <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
          <div className="mb-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-r from-blue-500 to-blue-700 p-3 rounded-lg">
                <Code className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900">Enterprise IT Solutions</h3>
              </div>
            </div>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-5 text-justify">
              We build robust, scalable IT solutions that transform your business operations. From cloud infrastructure to enterprise applications, we deliver secure, high-performance systems that drive competitive advantage.
            </p>
          </div>

          <div className="space-y-3">
            {[
              'Custom Web Development',
              'Mobile App Development (iOS & Android)',
              'Cloud Infrastructure & Deployment',
              'Enterprise Software Solutions',
              'System Integration & APIs',
              'Database Architecture & Optimization'
            ].map((service, index) => (
              <div key={index} className="flex items-start space-x-3 group">
                <div className="flex-shrink-0 mt-1.5">
                  <div className="w-2 h-2 bg-blue-500 rounded-full group-hover:bg-blue-600 transition-colors"></div>
                </div>
                <span className="text-gray-700 text-sm font-medium group-hover:text-gray-900 transition-colors">
                  {service}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link to='/Customwebsite' className="bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center group transition duration-300 shadow hover:shadow-md mx-auto">
              Explore IT Services
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Business Solutions & Support */}
        <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
          <div className="mb-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-r from-purple-500 to-purple-700 p-3 rounded-lg">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900">Business Technology</h3>
              </div>
            </div>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-5 text-justify">
              Modernize your operations with intelligent business solutions. Our ERP, CRM, and automation platforms streamline processes, improve decision-making, and unlock new revenue opportunities for your organization.
            </p>
          </div>

          <div className="space-y-3">
            {[
              'ERP System Implementation',
              'CRM Solutions & Customization',
              'Business Process Automation',
              'Cloud Services & Maintenance',
              'Data Analytics & Business Intelligence',
              'Security & Compliance Solutions'
            ].map((service, index) => (
              <div key={index} className="flex items-start space-x-3 group">
                <div className="flex-shrink-0 mt-1.5">
                  <div className="w-2 h-2 bg-purple-500 rounded-full group-hover:bg-purple-600 transition-colors"></div>
                </div>
                <span className="text-gray-700 text-sm font-medium group-hover:text-gray-900 transition-colors">
                  {service}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link to='/Erpcrmsolution' className="bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center group transition duration-300 shadow hover:shadow-md mx-auto mt-12">
              Explore Business Solutions
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Contact Form Section - Mobile First Design */ }
  <div className="py-12 sm:py-16 lg:py-20 bg-gray-50">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-gray-600 text-base lg:text-lg max-w-3xl mx-auto flex justify-center">
            Let's discuss how we can help transform your digital presence
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Section - Hidden on small screens, shown on large */}
          <div className="order-2 lg:order-1 hidden lg:block">
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  alt="Digital Marketing Team Discussion"
                  className="w-full h-96 xl:h-[32rem] object-cover transform hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 via-transparent to-purple-600/20"></div>

                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg transform rotate-12 hover:rotate-0 transition-transform duration-300">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-semibold text-gray-700">+250%</span>
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                  <div className="flex items-center space-x-2">
                    <Target className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-semibold text-gray-700">ROI</span>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full opacity-30 blur-2xl"></div>
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-r from-purple-200 to-blue-200 rounded-full opacity-30 blur-2xl"></div>
            </div>
          </div>

          {/* Contact Form */}

          <Contacthomepage />

        </div>
      </div>
    </div>
  </div>

  {/* Recent Projects Section - Mobile Optimized */ }
  <div className="py-12 lg:py-16 bg-white">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
      {/* Section Heading */}
      <div className="text-center mb-10 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
          Featured IT Projects
        </h2>
        <p className="text-gray-600 text-sm sm:text-base lg:text-lg max-w-3xl mx-auto text-justify leading-relaxed">
          Explore our portfolio of successful IT projects and digital transformations.
          We showcase proven expertise in building scalable solutions for enterprise clients
          across various industries.
        </p>
      </div>

      {/* Campaign Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-gray-300 overflow-hidden flex flex-col "
          >
            {/* Image */}
            <div className="overflow-hidden h-48 sm:h-56">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-5 sm:p-6 flex flex-col flex-grow">
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-xs sm:text-sm font-medium rounded-full mb-2 sm:mb-3 text-center">
                {project.category}
              </span>

              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3 group-hover:text-blue-800 transition-colors duration-200 text-center">
                {project.title}
              </h3>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4 text-justify flex-grow">
                {project.description}
              </p>

              <Link
                to={project.path}
                className="inline-flex items-center text-sm sm:text-base text-black hover:text-blue-600 font-medium group/btn mt-auto flex justify-center"
              >
                View Case Study
                <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>


  {/* Testimonials Section - Mobile Enhanced */ }
  <div className="py-12 bg-gray-50">
    <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          What Our Clients Say
        </h2>
        <p className="text-gray-800 text-base max-w-2xl mx-auto  flex justify-center">
          Don't just take our word for it - hear from our satisfied clients
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <blockquote className="text-lg text-gray-700 mb-6 italic leading-relaxed text-justify">
              "{testimonials[currentTestimonial].text}"
            </blockquote>
            <div className="space-y-1">
              <p className="font-semibold text-gray-900">{testimonials[currentTestimonial].name}</p>
              <p className="text-gray-600 text-sm">{testimonials[currentTestimonial].company}</p>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${index === currentTestimonial ? 'bg-blue-600' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Why Choose Amber Web Solution Section */ }
      <div className="py-8 sm:py-12 lg:py-16 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-8 lg:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                <span className="flex items-center justify-center gap-2 flex-wrap">
                  <span>Why Choose Amber Web Solution?</span>
                </span>
              </h2>
              <p className="text-gray-600 text-sm sm:text-base lg:text-lg max-w-3xl mx-auto leading-relaxed text-justify text-center">
                We combine deep technical expertise with proven project delivery to create enterprise solutions that scale. Our client-first approach ensures your IT investment drives real business value.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8 lg:mb-12">
              {/* Feature 1 */}
              <div className="group bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex-shrink-0 bg-gradient-to-r from-blue-500 to-blue-600 p-2 sm:p-3 rounded-lg group-hover:from-blue-600 group-hover:to-blue-700 transition-all duration-300">
                    <Code className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      Enterprise Architecture
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm lg:text-base leading-relaxed text-justify">
                      We design and build enterprise-grade systems with scalability, security, and performance at their core. Our architects bring decades of experience in mission-critical infrastructure.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="group bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-purple-200">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex-shrink-0 bg-gradient-to-r from-purple-500 to-purple-600 p-2 sm:p-3 rounded-lg group-hover:from-purple-600 group-hover:to-purple-700 transition-all duration-300">
                    <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                      Agile & Proven Delivery
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm lg:text-base leading-relaxed text-justify">
                      We follow industry best practices and proven methodologies to deliver projects on time and within budget. Transparent communication and regular updates keep you informed throughout every phase.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="group bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-200">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex-shrink-0 bg-gradient-to-r from-green-500 to-green-600 p-2 sm:p-3 rounded-lg group-hover:from-green-600 group-hover:to-green-700 transition-all duration-300">
                    <Target className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                      Scalable & Secure Solutions
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm lg:text-base leading-relaxed text-justify">
                      Our solutions are built to grow with your business. We implement enterprise security standards, compliance frameworks, and disaster recovery plans to protect your critical assets and ensure business continuity.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="group bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-orange-200">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex-shrink-0 bg-gradient-to-r from-orange-500 to-orange-600 p-2 sm:p-3 rounded-lg group-hover:from-orange-600 group-hover:to-orange-700 transition-all duration-300">
                    <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                      24/7 Technical Support
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm lg:text-base leading-relaxed text-justify">
                      Our dedicated support team is always available to help. We provide ongoing maintenance, troubleshooting, and optimization to ensure your systems run at peak performance 24 hours a day, 7 days a week.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Call-to-Action Section */}
            <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-lg sm:rounded-xl p-4 sm:p-6 lg:p-8 text-white shadow-xl relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-2 left-2 w-6 h-6 sm:w-8 sm:h-8 bg-white rounded-full blur-md animate-pulse"></div>
                <div className="absolute bottom-2 right-2 w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full blur-md animate-pulse delay-75"></div>
                <div className="absolute top-1/2 left-1/3 w-4 h-4 sm:w-6 sm:h-6 bg-white rounded-full blur-md animate-pulse delay-150"></div>
              </div>

              <div className="relative z-10 max-w-3xl mx-auto">
                <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-center">
                  Partner with Amber Web Solution for Enterprise IT Solutions
                </h3>
                <p className="text-xs sm:text-sm lg:text-base mb-4 sm:mb-6 text-blue-100 leading-relaxed text-justify">
                  Amber Web Solution delivers enterprise-grade IT solutions that accelerate digital transformation. Our proven expertise in web development, mobile apps, cloud services, and business software helps companies innovate and compete in the digital marketplace.
                </p>

                {/* Contact Information Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 lg:gap-4 mb-4 sm:mb-6">
                  {/* Phone */}
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-white/30 hover:bg-white/30 transition-all duration-300 group">
                    <div className="flex flex-col items-center space-y-1 sm:space-y-2">
                      <div className="bg-white/20 p-2 rounded-lg group-hover:bg-white/30 transition-all duration-300">
                        <Phone className="w-4 h-4 sm:w-5 text-white" />
                      </div>
                      <a href='tel:+919355544035' className="text-center">
                        <h4 className="font-semibold text-white text-xs sm:text-sm mb-1">Call Us</h4>
                        <p className="text-blue-100 text-xs sm:text-sm">+91-9355544035</p>
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-white/30 hover:bg-white/30 transition-all duration-300 group">
                    <div className="flex flex-col items-center space-y-1 sm:space-y-2">
                      <div className="bg-white/20 p-2 rounded-lg group-hover:bg-white/30 transition-all duration-300">
                        <Mail className="w-4 h-4 sm:w-5 text-white" />
                      </div>
                      <a href='mailto:support@amberwebsolution.com' className="text-center">
                        <h4 className="font-semibold text-white text-xs sm:text-sm mb-1">Email Us</h4>
                        <p className="text-blue-100 text-xs sm:text-sm break-all">support@amberwebsolution.com</p>
                      </a>
                    </div>
                  </div>

                  {/* Website */}
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-white/30 hover:bg-white/30 transition-all duration-300 group">
                    <a href='https://amberwebsolution.com/' target="_blank" className="flex flex-col items-center space-y-1 sm:space-y-2">
                      <div className="bg-white/20 p-2 rounded-lg group-hover:bg-white/30 transition-all duration-300">
                        <Globe className="w-4 h-4 sm:w-5 text-white" />
                      </div>
                      <div className="text-center">
                        <h4 className="font-semibold text-white text-xs sm:text-sm mb-1">Visit Us</h4>
                        <p className="text-blue-100 text-xs sm:text-sm">www.amberwebsolution.com</p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center">
                  <button onClick={() => setIsPopupOpen(true)} className="cursor-pointer bg-white text-black hover:bg-gray-100 font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1 flex items-center justify-center group text-xs sm:text-sm">
                    Start Your Project
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Quickenquiry
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </div >
  );
}

export default Homepage;