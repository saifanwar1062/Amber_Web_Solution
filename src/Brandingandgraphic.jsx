import React, { useState, useEffect } from "react";
import {
  Palette,
  Brush,
  Type,
  Layers,
  Globe,
  Package,
  ArrowRight,
  Users,
  Award,
  Clock,
  Heart,
  Star,
  X,
} from "lucide-react";
import Quickenquiry from "./Quickenquiry";
import BookDemo from "./Bookdemo";
import { Helmet } from 'react-helmet-async';

const Brandingandgraphic = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isOpenBook, setIsOpenBook] = useState(false)
  // Portfolio items by category
  const portfolioItems = {
    all: [
      {
        id: 1,
        title: "Restaurant Rebranding",
        category: "Brand Identity",
        image:
          "https://images.unsplash.com/photo-1625842268584-8f3296236761?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      },
      {
        id: 2,
        title: "Tech Startup Logo",
        category: "Logo Design",
        image:
          "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1100&q=80",
      },
      {
        id: 3,
        title: "Product Packaging",
        category: "Packaging Design",
        image:
          "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      },
      {
        id: 4,
        title: "Corporate Stationery",
        category: "Print Design",
        image:
          "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      },
      {
        id: 5,
        title: "Mobile App UI",
        category: "Digital Design",
        image:
          "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1152&q=80",
      },
      {
        id: 6,
        title: "Brand Guidelines",
        category: "Brand Identity",
        image:
          "https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1080&q=80",
      },
    ],
    branding: [
      {
        id: 1,
        title: "Restaurant Rebranding",
        category: "Brand Identity",
        image:
          "https://images.unsplash.com/photo-1625842268584-8f3296236761?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      },
      {
        id: 6,
        title: "Brand Guidelines",
        category: "Brand Identity",
        image:
          "https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1080&q=80",
      },
    ],
    digital: [
      {
        id: 5,
        title: "Mobile App UI",
        category: "Digital Design",
        image:
          "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1152&q=80",
      },
    ],
  };

  // Services data
  const services = [
    {
      icon: <Palette className="w-10 h-10" />,
      title: "Brand Identity",
      description:
        "Comprehensive brand development including logo, color palette, typography, and brand guidelines.",
    },
    {
      icon: <Type className="w-10 h-10" />,
      title: "Typography Design",
      description:
        "Custom typography and font selection that communicates your brand's personality effectively.",
    },
    {
      icon: <Brush className="w-10 h-10" />,
      title: "Illustration",
      description:
        "Custom illustrations that tell your brand story and create emotional connections with your audience.",
    },
    {
      icon: <Layers className="w-10 h-10" />,
      title: "Print Design",
      description:
        "Brochures, business cards, flyers, and other print materials that maintain brand consistency.",
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Web Graphics",
      description:
        "Social media graphics, web elements, and digital assets that enhance your online presence.",
    },
    {
      icon: <Package className="w-10 h-10" />,
      title: "Packaging Design",
      description:
        "Eye-catching packaging solutions that stand out on shelves and communicate product value.",
    },
  ];

  // Testimonials data
  const testimonials = [
    {
    
      company: "NexTech Solutions",
      text: "Amber Web Solution transformed our brand identity completely. The new design perfectly captures our innovative spirit and has significantly improved our market presence.",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1287&q=80",
    },
    {
   
      company: "EcoLife Products",
      text: "The packaging design created by Amber Web Solution helped us stand out in a crowded market. Our sales increased by 35% in the first quarter after the redesign.",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    },
    {
     
      company: "Urban Eats Restaurant",
      text: "Working with Amber Web Solution was a game-changer for our restaurant. The rebranding attracted a whole new demographic while keeping our loyal customers happy.",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    },
  ];

  // Stats data
  const stats = [
    {
      icon: <Users className="w-6 h-6" />,
      value: "250+",
      label: "Happy Clients",
    },
    {
      icon: <Award className="w-6 h-6" />,
      value: "18",
      label: "Industry Awards",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      value: "5,000+",
      label: "Hours of Design",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      value: "98%",
      label: "Client Satisfaction",
    },
  ];

  // Rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

   
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white overflow-x-hidden">
       <Helmet>
                <title>Creative Branding & Graphic Design Services – Amber Web Solution</title>
                <meta name="description" content=" Amber Web Solution provides branding and graphic design services, from logos to marketing materials, creating visuals that enhance your brand identity." />
                <meta name="keywords" content="Branding and graphic design services, Best branding agency, Creative graphic design company, Logo design services, Business branding solutions, Corporate identity design, Professional graphic design agency, Visual branding and marketing, Brand identity design services, Creative branding solutions, Marketing collateral design, Branding services for businesses" />
         
            </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-violet-50 relative overflow-hidden">
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="fixed inset-0 bg-indigo-900 z-50 flex flex-col p-4 sm:p-6">
            <div className="flex justify-between items-center mb-8 sm:mb-12">
              {/* Heading/Logo */}
              <h2 className="text-white text-xl sm:text-2xl font-bold">
                My Website
              </h2>

              {/* Close Button */}
              <button
                onClick={() => setIsMenuOpen(false)}
                className="text-white p-2"
              >
                <X className="w-6 h-6 sm:w-8 sm:h-8" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col space-y-4 sm:space-y-6 items-center">
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-white text-lg sm:text-xl font-medium py-2 sm:py-3 hover:text-violet-300 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}

              {/* CTA Button */}
              <button className="bg-white text-indigo-900 font-medium py-2 px-6 sm:py-3 sm:px-8 rounded-full mt-4 sm:mt-6 hover:bg-gray-100 transition-colors">
                Get Started
              </button>
            </nav>
          </div>
        )}

        {/* Hero Section */}
        <section className="relative pt-5 pb-12 sm:pt-5 sm:pb-20 lg:pt-10 lg:pb-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

              {/* Content (Heading comes first on mobile & stays on left in desktop) */}
              <div className="text-center lg:text-left">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-indigo-900 leading-tight mb-4 sm:mb-6">
                  Elevate Your <span className="text-violet-700">Brand Vision</span> With Creative Design
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-6 sm:mb-8 max-w-2xl mx-auto lg:mx-0">
                  We create effective visual identities that communicate your brand's distinctive story, engage your audience, and drive business success through strategic graphic design.
                </p>
                <div className="flex justify-center items-center w-full">
                  <button onClick={() => setIsPopupOpen(true)} className="cursor-pointer w-full max-w-xs sm:max-w-sm md:max-w-md lg:w-auto bg-indigo-700 hover:bg-indigo-800 text-white font-semibold py-3 px-6 sm:px-8 md:px-10 lg:px-12 rounded-full transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                    Start Your Project <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>

              </div>

              {/* Visual Elements (Image on right in desktop) */}
              <div className="relative mb-8 lg:mb-0">
                {/* Main Image Container */}
                <div className="relative aspect-square max-w-md mx-auto lg:max-w-none">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-800/20 to-violet-800/10 rounded-2xl sm:rounded-3xl transform rotate-1 sm:rotate-2"></div>
                  <img
                    src="https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80"
                    alt="Branding Design"
                    className="w-full h-full object-cover rounded-2xl sm:rounded-3xl shadow-2xl mix-blend-multiply opacity-90"
                  />

                  {/* Floating Cards */}
                  <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-20 h-20 sm:w-32 sm:h-32 bg-indigo-100 rounded-xl sm:rounded-2xl transform -rotate-3 sm:-rotate-6 z-10 overflow-hidden border-2 sm:border-4 border-white shadow-lg">
                    <img
                      src="https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1100&q=80"
                      alt="Branding Example"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-16 h-16 sm:w-28 sm:h-28 bg-violet-200 rounded-xl sm:rounded-2xl transform rotate-3 sm:rotate-6 z-10 overflow-hidden border-2 sm:border-4 border-white shadow-lg">
                    <img
                      src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
                      alt="Branding Example"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Background Decorative Elements */}
          <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 -left-20 sm:-left-40 w-40 h-40 sm:w-80 sm:h-80 bg-indigo-100 rounded-full opacity-30 sm:opacity-50 blur-2xl sm:blur-3xl"></div>
            <div className="absolute bottom-0 -right-20 sm:-right-40 w-40 h-40 sm:w-80 sm:h-80 bg-violet-100 rounded-full opacity-30 sm:opacity-50 blur-2xl sm:blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 sm:w-60 sm:h-60 bg-indigo-200 rounded-full opacity-20 blur-3xl"></div>
          </div>
        </section>
      </div>


      {/* Clients Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Heading */}
          <div className="text-center mb-14">
          
            <p className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 flex justify-center">
              Our Partners & Clients
            </p>
          </div>

          {/* Clients Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8">
            {[
              "TechCorp",
              "Nexus",
              "InnoVate",
              "PrimeSoft",
              "EliteGroup",
              "Visionary",
            ].map((client, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-4 bg-white rounded-2xl shadow-md border border-gray-100 
          hover:shadow-xl hover:scale-105 transition transform duration-300 cursor-pointer"
              >
                <span className="text-lg font-semibold text-gray-800">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Services Section */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-indigo-900 mb-4">
              Comprehensive Design Solutions
            </h2>
            <p className="text-base text-gray-600">
              A complete range of branding and graphic design services to elevate your visual identity.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex justify-center">
                  <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-700 mb-4 group-hover:bg-indigo-700 group-hover:text-white transition-colors">
                  {service.icon}
                </div></div>
                <h3 className="text-lg text-center font-semibold text-indigo-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Stats Section */}
      <section className="py-12 bg-indigo-900 text-white relative">
        {/* Background decoration (smaller circles) */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-indigo-800 rounded-full opacity-20"></div>
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-violet-800 rounded-full opacity-20"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl"
              >
                <div className="flex justify-center text-indigo-300 mb-2">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm text-indigo-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Portfolio Section */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-indigo-900 mb-3">
              Creative Portfolio
            </h2>
            <p className="text-base text-gray-600">
              Explore our design projects that helped businesses connect with their audiences.
            </p>
          </div>

          {/* Portfolio Filter */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-full p-1 bg-gray-100 border border-gray-200">
              {["all", "branding", "digital"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-sm transition-colors ${activeTab === tab
                    ? "bg-indigo-700 text-white"
                    : "text-gray-600 hover:text-indigo-900"
                    }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioItems[activeTab].map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition duration-300 group"
              >
                <div className="h-48 relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">

                  </div>
                </div>

                <div className="p-4">
                  <span className="text-xs flex justify-center font-semibold text-indigo-600">
                    {item.category}
                  </span>
                  <h3 className="text-lg text-center font-semibold text-indigo-900 mt-1">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Button */}
          <div className="text-center mt-8">

          </div>
        </div>
      </section>


      {/* Testimonials Section */}
      <section className="py-12 bg-gray-50 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-indigo-900 mb-3">
              Client Success Stories
            </h2>
            <p className="text-base text-gray-600 flex justify-center">
              Here's what our clients say about working with us.
            </p>
          </div>

          {/* Testimonial Card */}
          <div className="bg-white rounded-xl p-6 md:p-8 relative shadow-md overflow-hidden">
            {/* Subtle Background Circles (smaller) */}
            <div className="absolute -top-12 -right-12 w-28 h-28 bg-indigo-100 rounded-full opacity-40"></div>
            <div className="absolute -bottom-12 -left-12 w-28 h-28 bg-violet-100 rounded-full opacity-40"></div>

            <div className="relative z-10">
              {/* Rating */}
              <div className="flex justify-center mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="w-4 h-4 text-yellow-400 fill-current"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-base italic text-gray-700 text-center mb-6">
                "{testimonials[currentTestimonial].text}"
              </p>

              {/* Client Info */}
              <div className="text-center">
                <img
                  src={testimonials[currentTestimonial].avatar}
                  alt={testimonials[currentTestimonial].name}
                  className="w-12 h-12 rounded-full mx-auto mb-3 object-cover border-2 border-white shadow"
                />
                <div className="font-semibold text-indigo-900">
                  {testimonials[currentTestimonial].name}
                </div>
                <div className="text-sm text-indigo-700">
                  {testimonials[currentTestimonial].company}
                </div>
              </div>

              {/* Dots */}
              <div className="flex justify-center mt-6">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2.5 h-2.5 rounded-full mx-1 transition ${currentTestimonial === index
                      ? "bg-indigo-700"
                      : "bg-indigo-300"
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-indigo-700 to-violet-700 rounded-2xl text-white p-12 text-center relative overflow-hidden">
          <div className="absolute -top-20 -left-20 w-40 h-40 bg-white/10 rounded-full"></div>
          <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-white/10 rounded-full"></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Brand?
            </h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto">
              Let's collaborate to create a visual identity that resonates with your audience and drives business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={()=>setIsOpenBook(true)} className="bg-white text-indigo-800 hover:bg-indigo-100 font-semibold py-3 px-8 rounded-full transition duration-300">
                Schedule a Consultation
              </button>

            </div>
          </div>
        </div>
      </section>
      <Quickenquiry
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
      <BookDemo isOpen={isOpenBook} onClose={() => setIsOpenBook(false)} />
    </div>
  );
};

export default Brandingandgraphic;