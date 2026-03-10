import React, { useState, useEffect } from 'react';
import {
  Code,
  Smartphone,
  Cloud,
  Database,
  Settings,
  BarChart3,
  Lock,
  Zap,
  Globe,
  ArrowRight
} from 'lucide-react';
import Quickenquiry from './Quickenquiry';
import { Helmet } from 'react-helmet-async';

const ServicePage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredService, setHoveredService] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const services = [
    {
      id: 1,
      title: "Custom Web Development",
      description: "Build responsive, high-performance websites using modern technologies and frameworks",
      features: ["React/Vue/Angular", "Node.js Backend", "Responsive Design", "SEO Optimization"],
      icon: <Code className="w-8 h-8" />,
      gradient: "from-blue-500 to-cyan-600",
      bgGradient: "from-blue-50 to-cyan-50"
    },
    {
      id: 2,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android",
      features: ["iOS Development", "Android Development", "React Native", "Flutter Apps"],
      icon: <Smartphone className="w-8 h-8" />,
      gradient: "from-pink-500 to-rose-600",
      bgGradient: "from-pink-50 to-rose-50"
    },
    {
      id: 3,
      title: "Cloud Services & Infrastructure",
      description: "Scalable cloud solutions with AWS, Azure, and GCP deployment",
      features: ["Cloud Migration", "Infrastructure Setup", "CI/CD Pipeline", "Cloud Monitoring"],
      icon: <Cloud className="w-8 h-8" />,
      gradient: "from-green-500 to-emerald-600",
      bgGradient: "from-green-50 to-emerald-50"
    },
    {
      id: 4,
      title: "Enterprise Software Solutions",
      description: "ERP, CRM, and custom business application development",
      features: ["ERP Implementation", "CRM Solutions", "Business Automation", "Legacy Modernization"],
      icon: <Database className="w-8 h-8" />,
      gradient: "from-orange-500 to-red-600",
      bgGradient: "from-orange-50 to-red-50"
    },
    {
      id: 5,
      title: "System Integration & APIs",
      description: "Seamless integration of third-party services and custom API development",
      features: ["REST APIs", "GraphQL", "Payment Gateways", "Third-party Integration"],
      icon: <Zap className="w-8 h-8" />,
      gradient: "from-indigo-500 to-purple-600",
      bgGradient: "from-indigo-50 to-purple-50"
    },
    {
      id: 6,
      title: "Managed Services & Support",
      description: "24/7 technical support, maintenance, and system optimization",
      features: ["24/7 Support", "Security Patching", "Performance Monitoring", "Backup & Recovery"],
      icon: <Settings className="w-8 h-8" />,
      gradient: "from-violet-500 to-purple-600",
      bgGradient: "from-violet-50 to-purple-50"
    }
  ];

  return (
    <div className="bg-white">
      <Helmet>
        <title>Enterprise IT Services | Web, Mobile & Cloud Solutions</title>
        <meta name="description" content="Professional IT services including custom web development, mobile apps, cloud infrastructure, ERP/CRM solutions, and 24/7 managed support for enterprises." />
        <meta name="keywords" content="IT services, web development, mobile app development, cloud services, enterprise solutions, system integration, managed IT services" />
      </Helmet>
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
          <div className="absolute inset-0 bg-black opacity-40"></div>
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
            <div className="absolute top-40 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-20 left-40 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          </div>
        </div>

        {/* Content */}
        <div className={`relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto transform transition-all duration-1000 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Enterprise IT Solutions
          </h1>
          <p className="text-base sm:text-lg md:text-xl mb-4 font-semibold">
            Cutting-edge Technology for Your Business Success
          </p>
          <p className="text-sm sm:text-base md:text-lg mb-8 max-w-3xl mx-auto opacity-90 font-medium">
            We deliver comprehensive IT solutions including web development, mobile apps, cloud infrastructure, and enterprise software to drive digital transformation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
            <button onClick={() => setIsPopupOpen(true)} className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-full transition-all duration-500 transform hover:scale-105 hover:shadow-2xl shadow-lg">
              Get Free Consultation
            </button>
            <button className="border-2 border-white text-white hover:bg-white/10 font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-full transition-all duration-500 transform hover:scale-105 hover:shadow-2xl">
              View Our Work
            </button>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className={`text-center mb-12 sm:mb-16 transform transition-all duration-1000 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Our IT Services
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive technology solutions designed to transform your business and accelerate growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`relative group bg-gradient-to-br ${service.bgGradient} rounded-xl sm:rounded-2xl p-6 sm:p-8 hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 sm:hover:-translate-y-3 overflow-hidden cursor-pointer ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{
                transitionDelay: `${index * 100}ms`
              }}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5 transition-opacity duration-500 group-hover:opacity-10">
                <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br from-gray-900 to-transparent rounded-full transform translate-x-6 sm:translate-x-8 -translate-y-6 sm:-translate-y-8"></div>
              </div>

              <div className="relative z-10">
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${service.gradient} text-white mb-6 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 shadow-lg`}>
                  {service.icon}
                </div>

                {/* Content */}
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 transition-all duration-300 group-hover:text-gray-800">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-5 sm:mb-6 leading-relaxed transition-all duration-300 group-hover:text-gray-700">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className={`flex items-start text-xs sm:text-sm text-gray-700 transition-all duration-300 group-hover:text-gray-800 transform ${hoveredService === service.id ? 'translate-x-2' : ''}`}
                      style={{
                        transitionDelay: `${featureIndex * 50}ms`
                      }}
                    >
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.gradient} mr-3 mt-1 flex-shrink-0 transition-all duration-300 group-hover:scale-150`}></div>
                      <span className="transition-all duration-300 group-hover:font-medium">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button className={`w-full bg-gradient-to-r ${service.gradient} text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-lg sm:rounded-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 active:scale-95 text-sm sm:text-base`}>
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className={`max-w-4xl mx-auto text-center transform transition-all duration-1000 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Ready to Transform Your Business with IT?
          </h2>
          <p className="text-base sm:text-lg text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto">
            Let's discuss how our enterprise IT solutions can help you achieve your business goals and accelerate digital transformation
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <button onClick={() => setIsPopupOpen(true)} className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-full transition-all duration-500 transform hover:scale-105 hover:shadow-2xl shadow-lg text-sm sm:text-base">
              Start Your Project
            </button>
            <button className="border-2 border-white text-white hover:bg-white/10 font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-full transition-all duration-500 transform hover:scale-105 hover:shadow-2xl text-sm sm:text-base">
              Schedule a Call
            </button>
          </div>
        </div>
      </div>
      <Quickenquiry
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </div>
  );
};

export default ServicePage;