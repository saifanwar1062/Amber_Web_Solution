import React, { useState, useEffect } from "react";
import { Helmet } from 'react-helmet-async';
import {
  Code,
  Globe,
  Shield,
  Smartphone,
  Zap,
  CheckCircle, Target,
  ArrowRight,
  Award,
  Users,
  BarChart3,
  Settings,

} from "lucide-react";
import { Link } from "react-router-dom";
import Quickenquiry from './Quickenquiry';
const CustomWebsiteDevelopment = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Responsive Web Design",
      description:
        "Websites that look stunning on all devices from desktops to smartphones.",
    },
    {
      icon: <Code className="w-10 h-10" />,
      title: "Custom Development",
      description:
        "Tailor-made solutions built with modern technologies like React and Node.js.",
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Secure & Reliable",
      description:
        "Enterprise-grade security practices to keep your data and customers safe.",
    },
    {
      icon: <Smartphone className="w-10 h-10" />,
      title: "Mobile-First Approach",
      description:
        "Prioritizing mobile experience to capture the growing mobile audience.",
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "Fast Performance",
      description:
        "Optimized websites that load quickly and provide smooth user experience.",
    },
    {
      icon: <Settings className="w-10 h-10" />,
      title: "Easy Content Management",
      description: "User-friendly CMS integration for easy content updates.",
    },
  ];

  const processSteps = [
    {
      title: "Discovery & Planning",
      description:
        "We analyze your requirements and create a detailed project plan.",
      icon: <BarChart3 className="w-6 h-6" />,
    },
    {
      title: "Design & Prototyping",
      description:
        "Our designers create mockups and prototypes for your approval.",
      icon: <Settings className="w-6 h-6" />,
    },
    {
      title: "Development",
      description:
        "Our developers bring the design to life with clean, efficient code.",
      icon: <Code className="w-6 h-6" />,
    },
    {
      title: "Testing & Quality",
      description:
        "Rigorous testing across devices and browsers ensures flawless performance.",
      icon: <CheckCircle className="w-6 h-6" />,
    },
    {
      title: "Deployment & Launch",
      description:
        "We handle the deployment process and ensure a smooth launch.",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      title: "Maintenance & Support",
      description:
        "Ongoing support and maintenance to keep your website running perfectly.",
      icon: <Shield className="w-6 h-6" />,
    },
  ];

  const stats = [
    { value: "200+", label: "Projects Completed" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "24/7", label: "Support Available" },
    { value: "5+", label: "Years Experience" },
  ];



  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white overflow-x-hidden">
      <Helmet>
        <title>Custom Website Design & Development | Amber Web Solution</title>
        <meta name="description" content="Amber Web Solution builds custom websites tailored to your business needs. Professional web design, development, SEO optimization, and user-friendly digital solutions." />
        <meta name="keywords" content="Custom website design, Custom website development, Professional web design company, Website development services India, Best custom web development agency, SEO-friendly website design, Web design and digital solutions, Best custom website design and development company in India, Hire professional website designers and developers, Affordable responsive web design and development services" />
   
      </Helmet>
      {/* Hero Section with Background Image */}
      <section className="relative text-white overflow-hidden md:min-h-[560px] flex items-center justify-center py-10">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')",
          }}
        ></div>
        <div className="absolute inset-0 bg-blue-900/60 z-0"></div>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-64 h-64 md:w-96 md:h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-56 h-56 md:w-80 md:h-80 bg-purple-500/20 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center justify-center text-center">
          <div className="max-w-3xl text-white mb-8 md:mb-12">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
              Custom Website Development{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                Solutions
              </span>
            </h1>
            <p className="text-lg md:text-2xl mb-2 md:mb-2 text-blue-100 px-2 md:px-0">
              Enhance your web presence with bespoke website development that suits your business requirements. We build responsive, SEO-optimized, and high-performing websites that are geared to engage visitors, enhance user experience, and generate conversions. Whether it's eCommerce or corporate websites, our offerings bring speed, scalability, and sustained outcomes.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 md:gap-2 justify-center">
              <button
                onClick={() => setIsPopupOpen(true)}
                className="cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-1 px-6 md:py-2 md:px-8 rounded-lg transition duration-300 flex items-center justify-center group"
              >
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="w-full mt-2 md:mt-2">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-3 max-w-5xl mx-auto">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-md rounded-lg md:rounded-xl p-4 md:p-6 border border-white/10 text-center"
                >
                  <div className="text-xl md:text-3xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-blue-100 text-xs md:text-base">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Popup Modal (example) */}
        {isPopupOpen && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Start Your Project</h3>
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
      {/* About Section */}
      <section className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-indigo-100 to-transparent dark:from-indigo-900/20 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-purple-100 to-transparent dark:from-purple-900/20 rounded-full translate-y-1/2 -translate-x-1/2"></div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center justify-center">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full max-w-7xl">
            {/* Left Content */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left w-full">
              {/* Section Title */}
              <div className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300 text-sm font-bold mb-6">
                About Us
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-snug">
                Crafting Digital Excellence Since{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                  2019
                </span>
              </h2>

              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed max-w-2xl text-justify">
                Our talented pool of web developers, designers, and digital strategists has been providing cutting-edge digital solutions. We are experts in developing responsive websites, smooth user experiences, and performance-driven strategies that turn ideas into effective online platforms. Our vision is to assist businesses in growing, engaging customers, and realizing lasting success in the digital space.
              </p>

              {/* Features */}
              <div className="space-y-8 mb-8 w-full">
                {[
                  {
                    icon: <Users className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />,
                    title: "Expert Team",
                    desc: "Our skilled professionals bring years of experience in modern web technologies and best practices.",
                  },
                  {
                    icon: <Zap className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />,
                    title: "Innovation Focus",
                    desc: "We stay ahead of industry trends, implementing cutting-edge solutions that give you a competitive edge.",
                  },
                  {
                    icon: <CheckCircle className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />,
                    title: "Quality Commitment",
                    desc: "Every project undergoes rigorous testing and quality assurance to ensure flawless performance.",
                  },
                ].map((feature, i) => (
                  <div
                    key={i}
                    className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left"
                  >
                    {/* Icon on left (responsive) */}
                    <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/40 rounded-lg flex items-center justify-center mb-4 sm:mb-0 sm:mr-4">
                      {feature.icon}
                    </div>

                    {/* Text Content */}
                    <div className="max-w-xl">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300 text-justify leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Button */}
              <div className="w-full flex justify-center lg:justify-center">
                <Link
                  to="/Aboutus"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 flex items-center group hover:shadow-lg hover:scale-105"
                >
                  Learn More About Us{" "}
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>


            {/* Right Content */}
            <div className="flex flex-col items-center lg:items-start w-full">
              {/* Main Values Card */}
              <div className="relative bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-8 text-white overflow-hidden shadow-2xl w-full">
                {/* Decorative Circles */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-6 flex items-center lg:justify-center justify-center text-left">
                    <Award className="w-6 h-6 mr-2" />
                    Our Values
                  </h3>

                  {/* Values List */}
                  <div className="space-y-6">
                    {/* Transparency */}
                    <div className="flex items-start">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4 shrink-0">
                        <Shield className="w-5 h-5" />
                      </div>
                      <div className="text-justify">
                        <h4 className="font-semibold mb-1 text-left">Transparency</h4>
                        <p className="text-indigo-100 text-sm leading-relaxed">
                          Open communication throughout every project phase
                        </p>
                      </div>
                    </div>

                    {/* Results-Driven */}
                    <div className="flex items-start">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4 shrink-0">
                        <Target className="w-5 h-5" />
                      </div>
                      <div className="text-justify">
                        <h4 className="font-semibold mb-1 text-left">Results-Driven</h4>
                        <p className="text-indigo-100 text-sm leading-relaxed">
                          Focus on measurable outcomes and business growth
                        </p>
                      </div>
                    </div>

                    {/* Future-Ready */}
                    <div className="flex items-start">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4 shrink-0">
                        <Globe className="w-5 h-5" />
                      </div>
                      <div className="text-justify">
                        <h4 className="font-semibold mb-1 text-left">Future-Ready</h4>
                        <p className="text-indigo-100 text-sm leading-relaxed">
                          Building scalable solutions for tomorrow's needs
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>


              {/* Stats Cards */}
              <div className="mt-8 grid grid-cols-2 gap-4 lg:gap-6 w-full">
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-1">200+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">Happy Clients</div>
                    <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto mt-2"></div>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">5+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">Years Experience</div>
                    <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full mx-auto mt-2"></div>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-1">99%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">Success Rate</div>
                    <div className="w-12 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mx-auto mt-2"></div>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-1">24/7</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">Support</div>
                    <div className="w-12 h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mx-auto mt-2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Services Section */}
      <section className="py-12 md:py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              Website Development Services
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-base">
              We create digital experiences that engage your audience and drive results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-700 p-6 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center"
              >
                {/* Icon Centered */}
                <div className="text-indigo-600 dark:text-indigo-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {service.title}
                </h3>

                {/* Description with justified text */}
                <p className="text-gray-600 dark:text-gray-300 text-sm text-justify leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-10 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950">
        <div className="container mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Development Process
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-justify-center leading-relaxed ">
              A clear and structured workflow that ensures quality and timely delivery
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Desktop Horizontal Timeline */}
            <div className="hidden lg:flex relative items-start justify-between">
              {/* Single Connector Line */}
              <div className="absolute top-8 left-0 w-full h-0.5 bg-gradient-to-r from-indigo-300 to-indigo-500 -z-10"></div>

              {processSteps.map((step, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center flex-1 px-4"
                >
                  {/* Icon */}
                  <div className="relative z-10 flex items-center justify-center">
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 shadow-md">
                      {step.icon}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="mt-4 font-semibold text-lg text-gray-900 dark:text-white">
                    {step.title}
                  </h3>

                  {/* Description (Justified) */}
                  <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm max-w-xs text-justify leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Mobile Vertical Timeline */}
            <div className="lg:hidden space-y-10 relative">
              {processSteps.map((step, index) => (
                <div key={index} className="flex items-start">
                  {/* Line + Icon */}
                  <div className="flex flex-col items-center mr-6">
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 shadow">
                      {step.icon}
                    </div>
                    {index < processSteps.length - 1 && (
                      <div className="w-0.5 h-10 bg-gradient-to-b from-indigo-300 to-indigo-500"></div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mt-1 text-justify leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-8 md:py-12 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Build Your Dream Website?
          </h2>
          <p className="text-lg md:text-xl mb-8 text-indigo-100">
            Let's talk about your project and create a customized digital solution that accelerates growth, improves performance, and propels your business forward with quantifiable results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => setIsPopupOpen(true)} className="cursor-pointer bg-white text-black font-semibold py-4 px-8 rounded-lg transition duration-300 flex items-center justify-center group">
              Request a Quote
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>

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

export default CustomWebsiteDevelopment;