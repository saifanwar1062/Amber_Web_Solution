import React, { useState, useEffect } from "react";
import {
  Settings,
  Users,
  BarChart3,
  Shield,

  Database,

  DollarSign,
  CheckCircle,
  ArrowRight,
  Star,
  Phone,

  ChevronRight,
  TrendingUp,
  Target,
  Clock,
  Award,

  Globe,
  Lightbulb,
  PieChart,
  Smartphone,
  Cloud,

  Activity,
} from "lucide-react";
import Quickenquiry from "./Quickenquiry";
import { Helmet } from 'react-helmet-async';
import BookDemo from "./Bookdemo";


const Erpcrmsolution = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeFeature, setActiveFeature] = useState(0);
  const [scrollY, setScrollY] = useState(0);


  const [isOpenBook,setIsOpenBook] = useState(false)

  
  const stats = [
    { number: "500+", label: "Successful Implementations", icon: CheckCircle },
    { number: "99.9%", label: "System Uptime", icon: Clock },
    { number: "50+", label: "Industry Verticals", icon: Target },
    { number: "24/7", label: "Support Available", icon: Shield },
  ];

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 8);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <Database className="w-6 h-6" />,
      title: "Unified Data Hub",
      description:
        "Centralized database architecture ensuring seamless data flow across all business units and departments",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "360° Customer View",
      description:
        "Complete customer lifecycle management with advanced segmentation and personalization capabilities",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Predictive Analytics",
      description:
        "AI-powered insights and forecasting to drive data-driven decision making and strategic planning",
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "Workflow Automation",
      description:
        "Intelligent process automation eliminating manual tasks and reducing operational overhead",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Enterprise Security",
      description:
        "Military-grade encryption with multi-factor authentication and compliance management",
    },
    {
      icon: <Cloud className="w-6 h-6" />,
      title: "Cloud Infrastructure",
      description:
        "Scalable cloud-native architecture with 99.9% uptime guarantee and global accessibility",
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Mobile First",
      description:
        "Native mobile applications ensuring full functionality and real-time access from anywhere",
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Real-time Monitoring",
      description:
        "Live dashboards and alerts providing instant visibility into business performance metrics",
    },
  ];

  const [isPopupOpen, setIsPopupOpen] = useState(false);


  const solutions = [
    {
      title: "Enterprise Resource Planning",
      subtitle: "Complete Business Integration",
      description:
        "Transform your entire business ecosystem with our comprehensive ERP solution that unifies finance, operations, supply chain, and human resources into a single, powerful platform.",
      features: [
        "Financial Management & Accounting",
        "Supply Chain Optimization",
        "Human Capital Management",
        "Manufacturing & Production Planning",
        "Business Intelligence & Reporting",
      ],
      color: "from-blue-600 via-blue-700 to-indigo-800",
      stats: { implementation: "30 Days", modules: "15+", roi: "250%" },
    },
    {
      title: "Customer Relationship Management",
      subtitle: "Customer-Centric Excellence",
      description:
        "Revolutionize your customer engagement with our AI-powered CRM that provides deep insights, automated workflows, and personalized customer experiences at scale.",
      features: [
        "Sales Pipeline Automation",
        "Marketing Campaign Management",
        "Customer Service Excellence",
        "Lead Scoring & Nurturing",
        "Social Media Integration",
      ],
      color: "from-purple-600 via-purple-700 to-violet-800",
      stats: { implementation: "21 Days", modules: "12+", roi: "300%" },
    },
    {
      title: "Business Intelligence Suite",
      subtitle: "Data-Driven Decisions",
      description:
        "Unlock the power of your data with our comprehensive BI platform featuring advanced analytics, machine learning capabilities, and interactive visualization tools.",
      features: [
        "Advanced Data Visualization",
        "Predictive Analytics Engine",
        "Custom Dashboard Creation",
        "Automated Report Generation",
        "Real-time Data Processing",
      ],
      color: "from-indigo-600 via-indigo-700 to-blue-800",
      stats: { implementation: "14 Days", modules: "10+", roi: "180%" },
    },
  ];

  const benefits = [
    {
      icon: <TrendingUp className="w-5 h-5" />,
      value: "87%",
      title: "Revenue Growth",
      description: "Average increase in annual revenue",
    },
    {
      icon: <Clock className="w-5 h-5" />,
      value: "45%",
      title: "Time Saved",
      description: "Reduction in manual processes",
    },
    {
      icon: <Users className="w-5 h-5" />,
      value: "92%",
      title: "Customer Satisfaction",
      description: "Improved client retention rate",
    },
    {
      icon: <DollarSign className="w-5 h-5" />,
      value: "35%",
      title: "Cost Reduction",
      description: "Operational expense savings",
    },
  ];


  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
       <Helmet>
                <title>ERP & CRM Solutions | Enterprise Software by Amber Web Solution</title>
                <meta name="description" content="Amber Web Solution provides ERP and CRM solutions to streamline business operations. Custom software for sales, HR, finance, and customer management with support." />
                <meta name="keywords" content="ERP solutions company, CRM solutions provider, ERP and CRM software, Enterprise software solutions, Best ERP & CRM development company, Custom ERP software development, CRM system for small businesses, Cloud-based ERP and CRM solutions, Best ERP and CRM solutions provider in India, Custom ERP software for finance, HR, and sales" />
       
            </Helmet>
      {/* Hero Section */}
      <section className="relative text-white overflow-hidden md:min-h-[560px] flex items-center justify-center py-12 md:py-0">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1580983559367-0dc2f8934365?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          }}
        ></div>
        <div className="absolute inset-0 bg-blue-900/60 z-0"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-sm font-medium mb-4 border border-white/20">
              <span className="w-2 h-2 bg-indigo-400 rounded-full mr-2 animate-pulse"></span>
              We're accepting new projects
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
              Transform Your Business with
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                ERP & CRM Solutions
              </span>
            </h1>
            <p className="text-lg md:text-xl mb-6 text-blue-100 text-justify mx-auto">
              Streamline operations, enhance customer relationships, and drive growth with our cutting-edge ERP and CRM solutions—created for forward-thinking businesses looking for efficiency and excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button onClick={() => setIsPopupOpen(true)} className="cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 flex items-center justify-center group">
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>

            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/10 text-center"
              >
                <div className="text-xl md:text-2xl font-bold text-white mb-1">
                  {stat.number}
                </div>
                <div className="text-blue-100 text-xs md:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-10 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="text-center lg:text-left">
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-s font-semibold mb-3">
                About Amber Web Solution ERP/CRM Solutions
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                Empowering Businesses Through
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
                  Digital Transformation
                </span>
              </h2>

              <div className="text-gray-600 mb-6  text-justify">
                <p className="mb-4">
                  At Amber Web Solution, we recognize contemporary businesses require more than software—they require smart ERP and CRM solutions that expand with them. Our platforms leverage the latest technology to merge seamlessly into current processes with the flexibility for future requirements.
                </p>

                <p className="mb-6">
                  With 10+ years of experience in enterprise solutions, we've assisted business organizations across diverse industries to simplify operations, enhance customer relationships, and build sustainable business growth.
                </p>
              </div>

              <div className="w-full max-w-6xl mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Feature 1 */}
        <div className="flex flex-col items-center md:items-start md:flex-row md:gap-3 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <div className="p-2 rounded-lg bg-blue-100 mb-2 md:mb-0">
            <Lightbulb className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-center md:text-left">
            <h4 className="font-bold text-gray-900 mb-1 text-sm md:text-base text-center md:text-left">
              Innovation First
            </h4>
            <p className="text-gray-600 text-xs md:text-sm">
              Cutting-edge technology and AI-powered insights
            </p>
          </div>
        </div>

        {/* Feature 2 */}
        <div className="flex flex-col items-center md:items-start md:flex-row md:gap-3 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <div className="p-2 rounded-lg bg-purple-100 mb-2 md:mb-0">
            <Users className="w-5 h-5 text-purple-600" />
          </div>
          <div className="text-center md:text-left">
            <h4 className="font-bold text-gray-900 mb-1 text-sm md:text-base text-center md:text-left">
              Customer Centric
            </h4>
            <p className="text-gray-600 text-xs md:text-sm">
              Tailored solutions for unique business needs
            </p>
          </div>
        </div>

        {/* Feature 3 */}
        <div className="flex flex-col items-center md:items-start md:flex-row md:gap-3 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <div className="p-2 rounded-lg bg-indigo-100 mb-2 md:mb-0">
            <Shield className="w-5 h-5 text-indigo-600" />
          </div>
          <div className="text-center md:text-left">
            <h4 className="font-bold text-gray-900 mb-1 text-sm md:text-base text-center md:text-left">
              Enterprise Security
            </h4>
            <p className="text-gray-600 text-xs md:text-sm">
              Bank-level security with compliance standards
            </p>
          </div>
        </div>

        {/* Feature 4 */}
        <div className="flex flex-col items-center md:items-start md:flex-row md:gap-3 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <div className="p-2 rounded-lg bg-green-100 mb-2 md:mb-0">
            <Award className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-center md:text-left">
            <h4 className="font-bold text-gray-900 mb-1 text-sm md:text-base text-center md:text-left">
              Proven Results
            </h4>
            <p className="text-gray-600 text-xs md:text-sm">
              Measurable ROI and business growth
            </p>
          </div>
        </div>
      </div>
    </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                  Why Choose Amber Web Solution?
                </h3>
                <div className="space-y-2 text-left">
                  {[
                    "Industry-leading implementation time",
                    "24/7 dedicated customer support",
                    "Scalable architecture for growing businesses",
                    "Seamless third-party integrations",
                    "Comprehensive training and onboarding",
                  ].map((item, index) => (
                    <div key={index} className="flex items-left gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg p-4 text-center">
                  <PieChart className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-lg font-bold mb-1">15+</div>
                  <div className="text-blue-100 text-xs">Years Experience</div>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg p-4 text-center">
                  <Globe className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-lg font-bold mb-1">500M+</div>
                  <div className="text-purple-100 text-xs">
                    Records Processed
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-10 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              Everything Your Business
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
                Needs to Succeed
              </span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-justify">
              Our all-encompassing ERP and CRM functionality addresses all sides of contemporary business operations—customer management through financial planning and all that is in between.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative overflow-hidden p-4 rounded-lg bg-white border border-gray-100 hover:shadow-md transition-all duration-300 text-center"
              >
                <div className="p-3 rounded-lg bg-gradient-to-br from-blue-100 to-purple-100 text-blue-600 mb-4 mx-auto w-fit">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm text-center">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-10 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 relative">
          <div className="text-center mb-8">
          
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight">
              Tailored Solutions for
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Every Business Need
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-lg shadow-md hover:shadow-lg border border-gray-200 transition-all duration-300 flex flex-col h-full"
              >
                <div className="p-5 flex flex-col h-full">
                  <div className="mb-4">
                    <div className="text-xs font-bold text-black mb-2 uppercase tracking-wide">
                      {solution.subtitle}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 leading-tight">
                      {solution.title}
                    </h3>
                    <p className="text-gray-600 text-sm text-justify mb-4">
                      {solution.description}
                    </p>
                  </div>

                  <div className="mb-4 flex-grow">
                    <h4 className="font-semibold text-gray-800 mb-2 text-xs uppercase tracking-wide">
                      Key Features
                    </h4>
                    <div className="space-y-2">
                      {solution.features.slice(0, 3).map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-xs text-gray-600">
                            {feature}
                          </span>
                        </div>
                      ))}
                      {solution.features.length > 3 && (
                        <div className="flex items-center gap-2 mt-2">
                          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full flex-shrink-0" />
                          <span className="text-xs text-blue-600 font-medium">
                            +{solution.features.length - 3} more features
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-md p-3 border border-gray-100">
                      <div className="grid grid-cols-3 gap-3">
                        <div className="text-center">
                          <div className="text-md font-bold text-gray-900 mb-1">
                            {solution.stats.implementation}
                          </div>
                          <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">
                            Setup Time
                          </div>
                        </div>
                        <div className="text-center border-x border-gray-200 px-2">
                          <div className="text-md font-bold text-gray-900 mb-1">
                            {solution.stats.modules}
                          </div>
                          <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">
                            Modules
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-md font-bold text-blue-600 mb-1">
                            {solution.stats.roi}
                          </div>
                          <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">
                            ROI
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto">
                    
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-10 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 relative">
          <div className="text-center mb-8">
            
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              Proven Business
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
                Transformation
              </span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Tangible benefits delivered across industries. Real results from
              real companies.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="group relative text-center p-4 rounded-lg bg-white border border-gray-200 hover:shadow-md transition-all duration-300"
              >
                <div className="inline-flex p-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-blue-600 mb-3 group-hover:from-blue-600 group-hover:to-purple-600 group-hover:text-white transition-all duration-300">
                  {benefit.icon}
                </div>
                <div className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors duration-300">
                  {benefit.value}
                </div>
                <div className="text-sm font-semibold text-gray-800 mb-1">
                  {benefit.title}
                </div>
                <div className="text-gray-600 text-xs">
                  {benefit.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-10 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 relative">
          <div className="text-center mb-8">
            
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              What Our Clients
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
                Say About Us
              </span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Discover how our ERP/CRM solutions have transformed businesses
              worldwide and delivered exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                name: "Sarah Johnson",
                position: "CEO, TechCorp Solutions",
                company: "Technology Startup",
                content:
                  "Amber Web Solution transformed our entire business operation. The ERP solution streamlined our processes so efficiently that we saw a 40% improvement in productivity within the first month.",
                rating: 3,
                metrics: { efficiency: "40%", roi: "300%", time: "30 days" },
              },
              {
                name: "Michael Chen",
                position: "Operations Director",
                company: "Global Industries",
                content:
                  "The CRM system revolutionized our customer relationships. Our sales team's productivity increased by 35%, and customer satisfaction scores reached an all-time high.",
                rating: 5,
                metrics: {
                  sales: "35%",
                  satisfaction: "95%",
                  productivity: "40%",
                },
              },
              {
                name: "Emily Rodriguez",
                position: "CFO, Innovation Labs",
                company: "Research & Development",
                content:
                  "The business intelligence features have given us insights we never had before. Decision-making is now data-driven with 25% cost reduction and 30% revenue growth.",
                rating: 4,
                metrics: { costs: "-25%", revenue: "+30%", accuracy: "99%" },
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="group relative bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-gray-900 text-sm">
                        {testimonial.name}
                      </div>
                      <div className="text-xs text-gray-600">
                        {testimonial.position}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>

                  <blockquote className="text-gray-700 text-sm text-justify italic">
                    "{testimonial.content}"
                  </blockquote>

                  <div className="pt-3 border-t border-gray-100">
                    <div className="text-xs text-black mb-2 font-medium uppercase tracking-wide">
                      Key Results
                    </div>
                    <div className="flex justify-between items-center">
                      {Object.entries(testimonial.metrics).map(
                        ([key, value], mIndex) => (
                          <div key={mIndex} className="text-center">
                            <div className="text-md font-bold text-blue-600">
                              {value}
                            </div>
                            <div className="text-xs text-gray-600 capitalize">
                              {key}
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center px-4 relative w-full">
          <div className="mb-5">
         
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
            Ready to Transform
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Your Business?
            </span>
          </h2>

          <p className="text-blue-100 mb-6 max-w-2xl mx-auto text-justify">
            Join thousands of businesses that have already revolutionized their
            operations with our comprehensive ERP/CRM solutions. Experience the
            difference that intelligent automation can make.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-8">
            <button  onClick={() => setIsPopupOpen(true)} className="cursor-pointer group px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm">
              Start Free Trial
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button onClick={()=>setIsOpenBook(true)} className="cursor-pointer px-6 py-3 border-2 border-blue-400 text-blue-400 rounded-full font-semibold hover:bg-blue-400 hover:text-white transition-all duration-300 flex items-center gap-2 text-sm backdrop-blur-sm">
             
              Book Demo
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {[
              {
                icon: <CheckCircle className="w-4 h-4" />,
                text: "No Setup Fees",
                subtext: "Get started immediately",
              },
              {
                icon: <Clock className="w-4 h-4" />,
                text: "30-Day Free Trial",
                subtext: "Risk-free evaluation",
              },
              {
                icon: <Shield className="w-4 h-4" />,
                text: "Enterprise Security",
                subtext: "Bank-level protection",
              },
              {
                icon: <Users className="w-4 h-4" />,
                text: "24/7 Expert Support",
                subtext: "Always here to help",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="text-center p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <div className="inline-flex p-1 rounded-full bg-blue-500/20 text-blue-300 mb-2">
                  {feature.icon}
                </div>
                <div className="text-white font-semibold mb-1 text-xs">
                  {feature.text}
                </div>
                <div className="text-blue-200 text-xs">{feature.subtext}</div>
              </div>
            ))}
          </div>
        </div>

      </section>
      <Quickenquiry
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
      <BookDemo isOpen={isOpenBook} onClose={()=>setIsOpenBook(false)}/>
        <br/>
    </div>

  );
};

export default Erpcrmsolution; 