import React, { useState, useEffect } from 'react';
import {
  Target, Award, TrendingUp, Calendar, CheckCircle,
  Star, Globe, Zap, Heart, Shield, Rocket, BarChart3,
  PieChart, Smartphone, ChevronLeft, ChevronRight,
  Lightbulb, ShieldCheck, Clock, Users, Circle, ArrowRight,
  Download, Linkedin, Github, Mail // Added Download icon for the PDF button
} from 'lucide-react';
import About_Pic from './assets/Aboutpic.jpg';
import Quickenquiry from './Quickenquiry';
import { Helmet } from 'react-helmet-async';
import Pdf from './assets/Klyrosys brochure updated(8).pdf'
const AboutUs = () => {
  const [isVisible, setIsVisible] = useState(false);


  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const milestones = [
    {
      year: "2018",
      title: "IT Consulting Launched",
      description: "Founded with a mission to deliver enterprise-grade software solutions",
      icon: <Rocket className="w-5 h-5" />
    },
    {
      year: "2019",
      title: "Web Dev Team Expanded",
      description: "Added specialized teams for React, Node.js, and cloud technologies",
      icon: <TrendingUp className="w-5 h-5" />
    },
    {
      year: "2020",
      title: "Mobile Expertise",
      description: "Launched iOS and Android app development division",
      icon: <Smartphone className="w-5 h-5" />
    },
    {
      year: "2021",
      title: "Enterprise Solutions",
      description: "Implemented ERP/CRM solutions for Fortune 500 companies",
      icon: <Award className="w-5 h-5" />
    },
    {
      year: "2022",
      title: "Cloud Infrastructure",
      description: "Became AWS and Azure partner, offering managed cloud services",
      icon: <Globe className="w-5 h-5" />
    },
    {
      year: "2024",
      title: "Digital Transformation",
      description: "Leading enterprise digital transformation initiatives",
      icon: <Zap className="w-5 h-5" />
    }
  ];

  const certifications = [
    {
      name: "AWS Partner",
      icon: <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/1024px-Amazon_Web_Services_Logo.svg.png" alt="AWS Partner" className="w-12 h-12 object-contain" />,
      description: "AWS certified cloud solutions and infrastructure"
    },
    {
      name: "Microsoft Azure",
      icon: <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Microsoft_Azure.svg" alt="Azure Partner" className="w-12 h-12 object-contain" />,
      description: "Azure certified for enterprise cloud solutions"
    },

    {
      name: "Google Cloud Partner",
      icon: <img src="https://www.transparentpng.com/download/google-logo/colorful-google-logo-transparent-clipart-download-u3DWLj.png" alt="Google Cloud" className="w-12 h-12 object-contain" />,
      description: "Google Cloud certified infrastructure partner"
    }
  ];

  const stats = [
    { number: "300+", label: "IT Projects", icon: Target, color: "from-blue-500 to-cyan-500" },
    { number: "150+", label: "Enterprise Clients", icon: Star, color: "from-purple-500 to-pink-500" },
    { number: "99.9%", label: "Uptime SLA", icon: Award, color: "from-green-500 to-emerald-500" },
    { number: "24/7", label: "Support", icon: Shield, color: "from-orange-500 to-red-500" }
  ];

  const features = [
    { icon: Globe, title: "Global", subtitle: "Reach", description: "Worldwide presence" },
    { icon: Zap, title: "Fast", subtitle: "Results", description: "Quick turnaround" },
    { icon: Heart, title: "Passionate", subtitle: "Team", description: "Dedicated experts" },
    { icon: TrendingUp, title: "Growth", subtitle: "Focused", description: "ROI driven" }
  ];

  const teamMembers = [
    {
      id: 1,
      name: "Rajesh Kumar",
      role: "Chief Executive Officer",
      expertise: "IT Strategy & Enterprise Solutions",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      socials: { linkedin: "#", github: "#", email: "rajesh@amberweb.com" }
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "Chief Technology Officer",
      expertise: "Cloud Architecture & DevOps",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      socials: { linkedin: "#", github: "#", email: "priya@amberweb.com" }
    },
    {
      id: 3,
      name: "Arjun Patel",
      role: "Lead Full-Stack Developer",
      expertise: "React, Node.js & Microservices",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      socials: { linkedin: "#", github: "#", email: "arjun@amberweb.com" }
    },
    {
      id: 4,
      name: "Neha Verma",
      role: "Head of Mobile Development",
      expertise: "iOS, Android & React Native",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      socials: { linkedin: "#", github: "#", email: "neha@amberweb.com" }
    },
    {
      id: 5,
      name: "Vikram Singh",
      role: "Senior Solutions Architect",
      expertise: "Enterprise Solutions & ERP/CRM",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      socials: { linkedin: "#", github: "#", email: "vikram@amberweb.com" }
    },
    {
      id: 6,
      name: "Anjali Desai",
      role: "Head of Digital Marketing",
      expertise: "SEO, SEM & Brand Strategy",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      socials: { linkedin: "#", github: "#", email: "anjali@amberweb.com" }
    },
    {
      id: 7,
      name: "Sanjay Rao",
      role: "Cloud Infrastructure Manager",
      expertise: "AWS, Azure & Kubernetes",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      socials: { linkedin: "#", github: "#", email: "sanjay@amberweb.com" }
    },
    {
      id: 8,
      name: "Divya Gupta",
      role: "UX/UI Design Lead",
      expertise: "Product Design & User Experience",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      socials: { linkedin: "#", github: "#", email: "divya@amberweb.com" }
    }
  ];



  // Function to handle PDF download
  const downloadBrochure = () => {
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = Pdf; // Path to your PDF file
    link.download = 'Amber Web Solution brochure updated(8).pdf'; // Name of the downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white overflow-x-hidden ">
      <Helmet>
        <title>About Amber Web Solution | Child Company of Saumata Service India Pvt Ltd</title>
        <meta name="description" content="Amber Web Solution is a child company of Saumata Service India Private Limited. We deliver enterprise IT solutions, custom web development, mobile apps, and digital marketing services to 150+ businesses globally." />
        <meta name="keywords" content="Amber Web Solution, Saumata Service India Private Limited, IT solutions company, web development, mobile app development, cloud services, ERP solutions, CRM software, digital marketing, enterprise solutions, India" />
      
      </Helmet>
      {/* Hero Section */}
      <div className="relative text-white overflow-hidden md:min-h-[560px] flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${About_Pic})` }}
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
          <div className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
            <div className="text-center mb-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 sm:mb-4">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Amber Web Solution</span>
              </h1>
              <p className="flex justify-center text-sm sm:text-base md:text-lg lg:text-xl text-blue-100 font-semibold mb-3 sm:mb-4 font-bold">
                A Child Company of "Saumata Service India Private Limited" 
              </p>
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl max-w-3xl mx-auto font-bold">
                Delivering Enterprise IT Solutions & Digital Transformation Services Worldwide
              </p>
            </div>

            <div className="flex justify-center mt-10">
              <button
                onClick={downloadBrochure}
                className="cursor-pointer bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center"
              >
                Discover Our Story
                <Download className="ml-2 w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Company Overview */}
      <section className="py-8 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Parent Company Info */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 mb-8 sm:mb-12 border border-blue-200 shadow-sm">
            <div className="text-center">
              <p className="flex justify-center text-s sm:text-sm md:text-base text-blue-600 font-semibold mb-2 sm:mb-3">PARENT COMPANY</p>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                Saumata Service India Private Limited
              </h3>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
                A leading multi-service technology company providing comprehensive IT solutions, business consulting, and digital transformation services across India and globally. Saumata Service India Private Limited is the parent organization that oversees Amber Web Solution's operations.
              </p>
            </div>
          </div>

          {/* Heading Section */}
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Who We Are
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-4 sm:mb-6" />
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-4 sm:px-0 leading-relaxed">
              <span className="font-semibold text-gray-900">Amber Web Solution</span>, operating under Saumata Service India Private Limited, is a dedicated division providing enterprise-grade IT solutions, custom web development, mobile applications, and digital marketing services to businesses worldwide.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            {/* Left Content Column */}
            <div className="space-y-6 sm:space-y-8">
              {/* Text Blocks */}
              <div className="space-y-4 sm:space-y-6">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-5 sm:p-6 border border-gray-100 shadow-sm text-center">
                  <p className="text-sm sm:text-base text-gray-700 mx-auto max-w-prose">
                    Founded in 2019, <span className="font-semibold text-blue-600">Amber Web Solution </span> has established itself as a leader in digital transformation. We've helped businesses of all sizes navigate the complex digital landscape with confidence.
                  </p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className={`group relative overflow-hidden rounded-lg sm:rounded-xl bg-white p-3 sm:p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1 text-center`}
                  >
                    <div className="flex flex-col items-center justify-center">
                      <div className={`bg-gradient-to-r ${stat.color} rounded-lg p-2 sm:p-3 mb-2`}>
                        <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      </div>
                      <div>
                        <div className={`text-xl sm:text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                          {stat.number}
                        </div>
                        <div className="text-gray-600 text-xs sm:text-sm">{stat.label}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-white shadow-lg">
                <div className="grid grid-cols-2 gap-4 sm:gap-6">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-lg sm:rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
                    >
                      <feature.icon className="w-8 h-8 sm:w-10 sm:h-10 mb-2 sm:mb-3 text-white" />
                      <div className="text-lg sm:text-xl font-bold mb-1 text-center">{feature.title}</div>
                      <div className="text-xs sm:text-sm opacity-90 text-center">{feature.subtitle}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Our Mission & Vision
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-4 sm:mb-6" />
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
              As part of Saumata Service India Private Limited, we're driven by a clear mission to deliver enterprise-grade IT solutions that transform businesses globally.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {/* Mission Card */}
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 sm:p-8">
                <div className="flex items-center mb-3 sm:mb-4">
                  <div className="bg-white/20 p-2 sm:p-3 rounded-full mr-3 sm:mr-4">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white text-center">Our Mission</h3>
                </div>
                <p className="text-white/90 leading-relaxed text-sm sm:text-base text-center">
                  To deliver innovative, enterprise-grade IT solutions and digital transformation services that empower businesses to achieve their strategic objectives and competitive advantage in a rapidly evolving digital landscape.
                </p>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-col items-center space-y-4 sm:space-y-6 mb-4 sm:mb-6">
                  <div className="bg-blue-100 p-2 sm:p-3 rounded-full flex-shrink-0">
                    <Rocket className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                  </div>
                  <div className="text-center">
                    <h4 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">Enterprise Excellence</h4>
                    <p className="text-gray-600 text-xs sm:text-sm max-w-xs mx-auto">
                      We deliver scalable, secure solutions tailored to enterprise-level requirements.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-center space-y-4 sm:space-y-6">
                  <div className="bg-purple-100 p-2 sm:p-3 rounded-full flex-shrink-0">
                    <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                  </div>
                  <div className="text-center">
                    <h4 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">Digital Transformation</h4>
                    <p className="text-gray-600 text-xs sm:text-sm max-w-xs mx-auto">
                      We help businesses modernize operations and embrace digital innovation.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Vision Card */}
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-6 sm:p-8">
                <div className="flex items-center mb-3 sm:mb-4">
                  <div className="bg-white/20 p-2 sm:p-3 rounded-full mr-3 sm:mr-4">
                    <Lightbulb className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white text-center">
                    Our Vision
                  </h3>
                </div>
                <p className="text-white/90 leading-relaxed text-sm sm:text-base text-center">
                  To be a globally recognized division known for delivering cutting-edge technology solutions, trusted by enterprises for reliability, innovation, and exceptional customer success. We envision a future where businesses leverage our expertise to thrive digitally.
                </p>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-col items-center space-y-4 sm:space-y-6 mb-4 sm:mb-6">
                  <div className="bg-purple-100 p-2 sm:p-3 rounded-full flex-shrink-0">
                    <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                  </div>
                  <div className="text-center">
                    <h4 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">Global Innovation</h4>
                    <p className="text-gray-600 text-xs sm:text-sm max-w-xs mx-auto">
                      We pioneer technology solutions that set industry standards worldwide.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-center space-y-4 sm:space-y-6">
                  <div className="bg-blue-100 p-2 sm:p-3 rounded-full flex-shrink-0">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                  </div>
                  <div className="text-center">
                    <h4 className="font-bold text-gray-800 mb-1 text-sm sm:text-base">Lasting Impact</h4>
                    <p className="text-gray-600 text-xs sm:text-sm max-w-xs mx-auto">
                      We create sustainable solutions delivering long-term value to our partners.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}


      {/* Team Members Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-14 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Meet Our Expert Team
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-4 sm:mb-6" />
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
              Highly skilled professionals dedicated to delivering world-class IT solutions and digital transformation services.
            </p>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="group relative bg-white rounded-lg sm:rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                {/* Image Container */}
                <div className="relative h-48 sm:h-52 md:h-56 overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Social Links - Visible on Hover */}
                  {/* <div className="absolute bottom-3 sm:bottom-4 left-0 right-0 flex justify-center gap-2 sm:gap-3 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <a
                      href={member.socials.linkedin}
                      className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full transition-colors duration-200"
                      title="LinkedIn"
                    >
                      <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                    </a>
                    <a
                      href={member.socials.github}
                      className="bg-gray-800 hover:bg-gray-900 text-white p-2 rounded-full transition-colors duration-200"
                      title="GitHub"
                    >
                      <Github className="w-4 h-4 sm:w-5 sm:h-5" />
                    </a>
                    <a
                      href={`mailto:${member.socials.email}`}
                      className="bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-full transition-colors duration-200"
                      title="Email"
                    >
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                    </a>
                  </div> */}
                </div>

                {/* Content Container */}
                <div className="p-4 sm:p-5 md:p-6 text-center">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1 sm:mb-2">
                    {member.name}
                  </h3>
                  <p className="flex justify-center text-sm sm:text-base font-semibold text-blue-600 mb-2 sm:mb-3">
                    {member.role}
                  </p>
                  <p className="flex justify-center text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {member.expertise}
                  </p>

                  {/* Bottom Badge */}
                  {/* <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs sm:text-sm font-medium text-gray-700">Expert</span>
                    </div>
                  </div> */}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-12 sm:mt-16">
            <p className="flex justify-center text-base sm:text-lg text-gray-600 mb-6 sm:mb-8">
              Ready to work with our talented team?
            </p>
            <button
              onClick={() => setIsPopupOpen(true)}
              className="group relative inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-2 sm:py-3 px-6 sm:px-10 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl overflow-hidden"
            >
              <span className="relative z-10 cursor-pointer">Start Your Project Today</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* Certifications & CTA */}
      <section className="py-12 sm:py-16 md:py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Industry Recognition
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-green-500 to-blue-500 mx-auto mb-4 sm:mb-6" />
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
              Our certifications and partnerships validate our expertise and ensure we meet the highest professional standards.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3   gap-4 sm:gap-6 mb-10 sm:mb-14 ">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white rounded-lg sm:rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 p-4 sm:p-6 text-center flex flex-col items-center"
              >
                <div className="mb-3 sm:mb-4 flex justify-center">
                  {cert.icon}
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{cert.name}</h4>
                <p className="text-gray-600 text-xs sm:text-sm">{cert.description}</p>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 text-center text-white shadow-lg">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">Transform Your Business with Amber Web Solution</h3>
            <p className="text-base sm:text-lg mb-5 sm:mb-6 opacity-90 max-w-2xl mx-auto">
              Partner with Amber Web Solution—backed by Saumata Service India Private Limited—to develop enterprise-grade IT solutions and digital transformation strategies that deliver measurable results.
            </p>
            <button onClick={() => setIsPopupOpen(true)} className="group relative inline-flex items-center justify-center bg-white text-blue-600 font-bold py-2 sm:py-3 px-6 sm:px-8 rounded-full hover:bg-gray-50 transition-all duration-300 shadow-md hover:shadow-lg overflow-hidden">
              <span className="cursor-pointer relative z-10">Start Your Transformation</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              <span className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>
        </div>
      </section>
      <Quickenquiry
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </div>
  );
};

export default AboutUs;