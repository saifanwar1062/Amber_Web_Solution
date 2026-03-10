import React, { useState, useEffect } from 'react';
import {
  ShoppingCart, Smartphone, CreditCard, Shield, Globe, BarChart3,
  Users, Settings, Zap, CheckCircle, ArrowRight, Star, TrendingUp,
  Package, Headphones, Search
} from 'lucide-react';
import Quickenquiry from './Quickenquiry';
import { Link } from 'react-router-dom';
import BookDemo from "./Bookdemo";
import { Helmet } from 'react-helmet-async';
const Ecommercesolution = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isOpenBook, setIsOpenBook] = useState(false)

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    { icon: <ShoppingCart className="w-6 h-6 sm:w-8 sm:h-8" />, title: "Complete Store Setup", description: "End-to-end e-commerce store development" },
    { icon: <Smartphone className="w-6 h-6 sm:w-8 sm:h-8" />, title: "Mobile-First Design", description: "Responsive designs optimized for mobile" },
    { icon: <CreditCard className="w-6 h-6 sm:w-8 sm:h-8" />, title: "Payment Integration", description: "Secure payment gateways with multiple options" },
    { icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />, title: "Security & SSL", description: "Advanced security for customer data" },
    { icon: <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8" />, title: "Analytics Dashboard", description: "Comprehensive analytics tracking" },
    { icon: <Settings className="w-6 h-6 sm:w-8 sm:h-8" />, title: "Inventory Management", description: "Automated inventory systems" }
  ];

  const services = [
    {
      title: "Custom Web Development",
      description: "Build dynamic, secure, and scalable websites tailored to your unique business goals.",
      features: [
        "Custom Design & Development",
        "Responsive Layouts",
        "Scalable Architecture",
        "API Integration",
        "SEO Optimization",
        "Testing & QA"
      ],
      path: "/Customwebsite",
    },

    {
      title: "Mobile App Development",
      description: "Build high-performance mobile and web applications tailored to your business needs.",
      features: [
        "Custom Mobile Apps",
        "Cross-Platform Development",
        "Scalable Architecture",
        "UI/UX Design",
        "API Integration",
        "Testing & QA"
      ],
      path: "/Mobileappdevelopment"
    },

    {
      title: "Social Media Marketing",
      description: "Grow your brand presence and engage your audience across social platforms.",
      features: [
        "Content Strategy",
        "Targeted Campaigns",
        "Audience Engagement",
        "Analytics & Reporting",
        "Brand Awareness",
        "Lead Generation"
      ],
      path: "/SocialMediaMarketing"
    }

  ];

  const testimonials = [
    {
      company: "Fashion Boutique",
      text: "Amber Web Solution transformed our online presence. Sales increased by 300%!"
    },
    {
      company: "Tech Solutions",
      text: "Professional team, exceptional results. Our platform is now industry-leading."
    },
    {
      company: "Home Decor Store",
      text: "The mobile-first approach doubled our mobile conversions."
    }
  ];

  const whyChoose = [
    { icon: <Zap className="w-6 h-6 sm:w-8 sm:h-8" />, title: "Lightning Fast", desc: "Optimized for speed" },
    { icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />, title: "Secure", desc: "Bank-level security" },
    { icon: <Globe className="w-6 h-6 sm:w-8 sm:h-8" />, title: "Global Ready", desc: "Multi-currency support" },
    { icon: <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8" />, title: "Scalable", desc: "Grows with your business" },
    { icon: <Search className="w-6 h-6 sm:w-8 sm:h-8" />, title: "SEO Optimized", desc: "Search engine success" },
    { icon: <Users className="w-6 h-6 sm:w-8 sm:h-8" />, title: "User Friendly", desc: "Intuitive interfaces" },
    { icon: <Headphones className="w-6 h-6 sm:w-8 sm:h-8" />, title: "24/7 Support", desc: "Round-the-clock assistance" },
    { icon: <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8" />, title: "Analytics", desc: "Detailed insights" }
  ];

  const SectionTitle = ({ main, highlight, description, extraClassName = "" }) => (
    <div className={`text-center mb-12 ${extraClassName}`}>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
        {main} <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{highlight}</span>
      </h2>
      <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
        {description}
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white overflow-x-hidden">
       <Helmet>
                <title>Ecommerce Website Development & Solutions | Amber Web Solution</title>
                <meta name="description" content=" Amber Web Solution offers expert ecommerce website development and solutions—custom online stores, secure payment integration, SEO, and scalable digital platforms." />
                <meta name="keywords" content="Ecommerce website development, Ecommerce solutions company, Custom ecommerce website design, Online store development services, Best ecommerce development company, Ecommerce website design agency, Secure ecommerce website solutions, Scalable ecommerce platforms, Affordable ecommerce development services, Best ecommerce website development company in India, Custom ecommerce website with payment gateway integration" />
         
            </Helmet>
      {/* Hero Section */}
      <section className="relative text-white overflow-hidden md:min-h-[560px] flex items-center justify-center py-8 md:py-12 lg:py-0">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-purple-900/70 to-indigo-900/80 z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=870&auto=format&fit=crop"
            alt="E-Commerce Solution"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10"></div>

          {/* Animated gradient circles */}
          <div className="absolute top-1/4 left-1/6 w-32 h-32 sm:w-48 sm:h-48 md:w-60 md:h-60 bg-cyan-400/10 rounded-full blur-2xl md:blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/6 w-28 h-28 sm:w-40 sm:h-40 md:w-52 md:h-52 bg-purple-400/10 rounded-full blur-2xl md:blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Floating Icons - Hidden on smallest screens */}
        <div className="absolute inset-0 overflow-hidden hidden sm:block">
          {[ShoppingCart, CreditCard, Package, Smartphone].map((Icon, i) => (
            <div
              key={i}
              className={`absolute ${i === 0 ? 'top-10 left-4 sm:top-20 sm:left-10' : i === 1 ? 'top-20 right-4 sm:top-40 sm:right-20' : i === 2 ? 'bottom-20 left-4 sm:bottom-40 sm:left-20' : 'bottom-10 right-4 sm:bottom-20 sm:right-10'} animate-bounce`}
              style={{ animationDelay: `${(i + 1) * 100}ms` }}
            >
              <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white opacity-20" />
            </div>
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6 md:py-8 lg:py-12">
          <div className="flex flex-col lg:flex-row gap-4 md:gap-6 lg:gap-8 xl:gap-12 items-center">
            {/* Text Content */}
            <div className={`text-white transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'} w-full lg:w-1/2`}>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-3 sm:mb-4 md:mb-6 text-center">
                <span className="bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">E-Commerce</span>
                <br />
                <span className="text-white">Solutions</span>
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-blue-100 mb-4 sm:mb-6 md:mb-8 leading-relaxed">
                Revolutionize your business with bespoke e-commerce development solutions that are tailored to drive increased sales, optimize conversions, and provide flawless customer experiences on every device.
              </p>

              {/* Buttons */}
              <div className="w-full flex justify-center md:justify-start items-center">
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4 mb-6 sm:mb-8 md:mb-10">
                  <button
                    onClick={() => setIsPopupOpen(true)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 sm:px-5 md:px-6 py-2 md:py-2.5 lg:py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg md:shadow-xl flex items-center justify-center group text-xs sm:text-sm md:text-base cursor-pointer"
                  >
                    Get Started Today
                    <ArrowRight className="ml-1 sm:ml-2 w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <Link
                    to="/Portfolio"
                    className="border border-white text-white hover:bg-white hover:text-blue-900 px-4 sm:px-5 md:px-6 py-2 md:py-2.5 lg:py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 text-xs sm:text-sm md:text-base cursor-pointer text-center"
                  >
                    View Portfolio
                  </Link>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 lg:gap-6 text-center">
                {['500+ Stores Built', '98% Satisfaction', '24/7 Support'].map((stat, i) => (
                  <div key={i} className="bg-white/10 backdrop-blur-sm rounded-lg p-2 sm:p-3 md:p-4">
                    <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1">{stat.split(' ')[0]}</div>
                    <div className="text-blue-200 text-xs sm:text-sm md:text-base">{stat.split(' ').slice(1).join(' ')}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Feature Cards */}
            <div className="w-full lg:w-1/2 mt-6 md:mt-8 lg:mt-0">
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    onMouseEnter={() => setActiveFeature(index)}
                    onMouseLeave={() => setActiveFeature(null)}
                    className={`bg-white/5 backdrop-blur-md rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-5 border border-white/20 min-h-[100px] sm:min-h-[120px] md:min-h-[140px] flex flex-col items-center text-center transition-all duration-300 ${activeFeature === index ? "ring-1 ring-white/50 bg-white/10 scale-105" : ""
                      }`}
                  >
                    {/* Centered Icon */}
                    <div className="text-white mb-1 sm:mb-2 md:mb-3 flex-shrink-0 flex justify-center">
                      {feature.icon}
                    </div>

                    {/* Title */}
                    <h3 className="text-white font-semibold text-xs sm:text-sm md:text-base lg:text-lg mb-1 flex-shrink-0">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-blue-200 text-xs sm:text-xs md:text-sm leading-tight flex-grow">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Popup Modal (example) */}
        {isPopupOpen && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Get Started</h3>
              <p className="text-gray-600 mb-6">This would be your project inquiry form.</p>
              <button
                onClick={() => setIsPopupOpen(false)}
                className="bg-indigo-600 text-white py-2 px-4 rounded-md"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </section>
      {/* Services Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            main="Our"
            highlight="Services"
            description="Extensive e-commerce solution development designed to expand your online enterprise, raise conversions, and optimize revenue potential with flexible, easy-to-use platforms."
            extraClassName=""
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 md:hover:-translate-y-2 border-t-4 border-blue-600 flex flex-col"
              >
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 text-center md:text-center">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed text-justify text-sm sm:text-base">
                  {service.description}
                </p>
                <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start text-gray-700 text-sm sm:text-base">
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 sm:mr-3 flex-shrink-0 mt-0.5 sm:mt-1" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto w-full">
                  <Link to={service.path} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-2.5 sm:py-3 px-5 sm:px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 text-sm sm:text-base flex justify-center ">
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-8 sm:py-10 md:py-12 bg-white">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6">
          <SectionTitle
            main="Why Choose"
            highlight="Amber Web Solution"
            description="We offer business-class e-commerce development solutions that incorporate innovation, scalability, and reliability to assist businesses in driving sales and providing frictionless customer experiences."
            extraClassName=""
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {whyChoose.map((feature, index) => (
              <div
                key={index}
                className="text-center p-3 sm:p-4 md:p-5 rounded-lg hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 group"
              >
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3 group-hover:shadow-lg transition-shadow">
                  {feature.icon}
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm flex justify-center">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            main="Client"
            highlight="Success Stories"
            description=" Learn how our successful digital solutions have assisted companies in reshaping their online identity, increasing visibility, and delivering astounding growth in competitive markets."
            extraClassName=""
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 md:hover:-translate-y-2"
              >

                <p className="text-gray-700 mb-4 sm:mb-6 leading-relaxed italic text-sm sm:text-base">"{testimonial.text}"</p>
                <div className="border-t pt-3 sm:pt-4">
                  <div className="font-semibold text-gray-900 text-sm sm:text-base">{testimonial.company}</div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-6 sm:py-8 md:py-10 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
            Ready to Launch Your
            <span className="block bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent mt-1">
              E-Commerce Empire?
            </span>
          </h2>
          <p className="text-base sm:text-lg text-blue-100 mb-4 sm:mb-5 leading-relaxed max-w-xl mx-auto">
            Partner with hundreds of thriving businesses that have taken their web presence to the next level with Amber Web Solution. Our tested digital solution propels growth, increases visibility, and achieves quantifiable outcomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center">
            <button
              onClick={() => setIsPopupOpen(true)}
              className="cursor-pointer bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-md flex items-center justify-center group text-xs sm:text-sm"
            >
              Start Your Project
              <ArrowRight className="ml-1 w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button

              onClick={() => setIsOpenBook(true)} className="cursor-pointer border border-white text-white hover:bg-white hover:text-blue-900 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 text-xs sm:text-sm"
            >
              Schedule Consultation
            </button>
          </div>
          <div className="mt-6 sm:mt-7 md:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-5 text-center">
            {['Free Consultation', 'Custom Quote', 'Quick Turnaround'].map((item, i) => (
              <div key={i} className="text-white">
                <div className="text-base sm:text-lg font-bold mb-1">{item}</div>
                <div className="text-blue-200 text-xs">
                  {i === 0 ? '30-minute strategy session' : i === 1 ? 'Tailored to your needs' : 'Launch within 4-6 weeks'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <br />

      <BookDemo isOpen={isOpenBook} onClose={() => setIsOpenBook(false)} />

      <Quickenquiry
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </div>
  );
};

export default Ecommercesolution;