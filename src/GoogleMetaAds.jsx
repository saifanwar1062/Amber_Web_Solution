import React, { useState, useEffect } from 'react';
import {
  Search,
  Target,
  TrendingUp,
  Users,
  BarChart3,
  Zap,
  CheckCircle,
  ArrowRight,
  Play,
  Star,
  Quote,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube
} from 'lucide-react';
import Contacthomepage from './Contacthomepage';
import Googleimage from "./assets/Google_image.png"
import Quickenquiry from './Quickenquiry';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
const GoogleMetaAds = () => {
  const [animationClass, setAnimationClass] = useState('');
  const [activeTab, setActiveTab] = useState('google');
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  useEffect(() => {
    setAnimationClass('animate-pulse');
    const timer = setTimeout(() => setAnimationClass(''), 2000);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Precise Targeting",
      description: "Advanced audience targeting to reach your ideal customers at the right moment"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Performance Optimization",
      description: "Continuous campaign optimization for maximum ROI and conversion rates"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Analytics & Reporting",
      description: "Detailed performance insights and comprehensive reporting dashboards"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Quick Results",
      description: "Fast campaign setup and rapid results to accelerate your business growth"
    }
  ];

  const services = {
    google: [
      "Search Ads Campaign Management",
      "Display Network Advertising",
      "YouTube Video Advertising",
      "Shopping Ads for E-commerce",
      "Performance Max Campaigns",
      "Local Business Advertising"
    ],
    meta: [
      "Facebook Ads Management",
      "Instagram Story & Feed Ads",
      "WhatsApp Business Campaigns",
      "Messenger Marketing",
      "Cross-Platform Retargeting",
      "Social Commerce Solutions"
    ]
  };

  const stats = [
    { number: "500+", label: "Campaigns Launched" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "300%", label: "Average ROI Increase" },
    { number: "24/7", label: "Campaign Monitoring" }
  ];

  const testimonials = [
    {

      company: "TechStart Inc",
      text: "Amber Web Solution transformed our online presence with expertly managed Google Ads that increased our leads by 250%.",
      rating: 5
    },
    {
      name: "Michael Chen",
      company: "E-commerce Pro",
      text: "Their Meta advertising strategies helped us achieve a 4x return on ad spend within just two months.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
       <Helmet>
                <title>Google & Meta Ads Services | PPC Experts – Amber Web Solution</title>
                <meta name="description" content="Amber Web Solution helps businesses grow with Google & Meta Ads. Our PPC experts deliver keyword targeting, ad optimization, and strategies to maximize ROI." />
                <meta name="keywords" content="Google Ads services, Meta Ads marketing, PPC campaign management, Paid advertising agency, Google Ads optimization, Meta Ads experts, Pay-per-click marketing, Online advertising services, Facebook & Instagram Ads, Digital advertising company, Ad campaign optimization, PPC services for business growth" />
          
            </Helmet>
      {/* Hero Section */}


      <section className="relative text-white overflow-hidden md:min-h-[560px] flex items-center justify-center py-16 px-4">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${Googleimage})` }}
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight">
            Google & Meta
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mt-2">
              Advertising Excellence
            </span>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-gray-200 mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed">
            Drive relevant traffic, boost conversions, and optimize ROI with expertly implemented Google Ads and Meta ad campaigns designed specifically to meet your business objectives.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <button onClick={() => setIsPopupOpen(true)} className="cursor-pointer bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2 sm:px-8 sm:py-2.5 rounded-full font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
              <Play className="w-4 h-4 sm:w-5 sm:h-5" />
              Start Your Campaign
            </button>
            <Link to='/Aboutus' className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-6 py-2 sm:px-8 sm:py-2 rounded-full font-semibold text-base sm:text-lg transition-all duration-300 flex items-center gap-2">
              About Us
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}

      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
              Comprehensive Advertising Solutions
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              From Google Search to Meta's social platforms, we craft campaigns that deliver measurable results
            </p>
          </div>

          {/* Platform Tabs */}
          <div className="flex justify-center mb-8 md:mb-12">
            <div className="bg-white rounded-full p-1 sm:p-2 shadow-lg">
              <button
                onClick={() => setActiveTab('google')}
                className={`px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-3 rounded-full font-semibold transition-all duration-300 text-sm sm:text-base ${activeTab === 'google'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
                  }`}
              >
                Google Ads
              </button>
              <button
                onClick={() => setActiveTab('meta')}
                className={`px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-3 rounded-full font-semibold transition-all duration-300 text-sm sm:text-base ${activeTab === 'meta'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
                  }`}
              >
                Meta Ads
              </button>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {services[activeTab].map((service, index) => (
              <div
                key={index}
                className="bg-white p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 md:hover:-translate-y-2"
              >
                <div className="flex items-center gap-3 mb-3 sm:mb-4">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-500" />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">{service}</h3>
                </div>
                <p className="text-sm sm:text-base text-gray-600">
                  Professional management and optimization to maximize your advertising investment.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 md:py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
              Why Choose Amber Web Solution?
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Our data-driven approach and expertise deliver exceptional results for your advertising campaigns
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:shadow-xl transition-all duration-300">
                  <div className="text-white">{feature.icon}</div>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-4">{feature.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-20 px-4 bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-12 md:mb-16">
            Proven Results That Speak
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm sm:text-base md:text-lg text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
              Our Proven Process
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach to creating high-performing advertising campaigns
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { step: "01", title: "Strategy", desc: "Market analysis and campaign planning" },
              { step: "02", title: "Setup", desc: "Campaign creation and audience targeting" },
              { step: "03", title: "Launch", desc: "Campaign activation and monitoring" },
              { step: "04", title: "Optimize", desc: "Continuous improvement and scaling" }
            ].map((item, index) => (
              <div key={index} className="text-center relative">
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 text-white font-bold text-lg sm:text-xl">
                  {item.step}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-4">{item.title}</h3>
                <p className="text-sm sm:text-base text-gray-600">{item.desc}</p>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-6 sm:top-8 -right-4 w-8 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
              Client Success Stories
            </h2>
            <p className="text-lg md:text-xl text-gray-600 flex justify-center">
              Hear from businesses that have transformed their growth with our advertising expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 md:p-8 rounded-xl relative">
                <Quote className="w-8 h-8 md:w-10 md:h-10 text-blue-600 mb-4 opacity-50" />
                <p className="text-base md:text-lg text-gray-700 mb-4 md:mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm md:text-base">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm md:text-base">{testimonial.company}</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 px-4 bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 md:mb-6">
            Ready to Scale Your Business?
          </h2>
          <p className="text-lg md:text-xl text-gray-200 mb-6 md:mb-8 leading-relaxed">
            Let's create advertising campaigns that drive real results. Get started with a free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <a href="tel:+919355544035" className="bg-white text-blue-900 hover:bg-gray-100 px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
              <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
              Free Consultation
            </a>
            <a href="mailto:support@amberwebsolution.com" className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold text-base sm:text-lg transition-all duration-300 flex items-center gap-2">
              <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              Mail us
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
                Let's Discuss Your Advertising Goals
              </h2>
              <p className="text-base md:text-lg text-gray-600 mb-6 md:mb-8 leading-relaxed">
                Every successful campaign starts with understanding your business. Schedule a consultation
                to explore how Google and Meta advertising can accelerate your growth.
              </p>

              <div className="space-y-3 md:space-y-4">
                <div className="flex items-center gap-3 md:gap-4">
                  <Phone className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
                  <span className="text-base md:text-lg text-gray-700">+91-9355544035</span>
                </div>
                <div className="flex items-center gap-3 md:gap-4">
                  <Mail className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
                  <span className="text-base md:text-lg text-gray-700">support@amberwebsolution.com</span>
                </div>
                <div className="flex items-center gap-3 md:gap-4">
                  <MapPin className="w-13 h-10 md:w-10 md:h-10 text-blue-600" />
                  <span className="text-base md:text-lg text-gray-700">Unit No-1107, TOWER-C, Noida One, Rasoolpur Nawada, Industrial Area, Sector 62, Noida, Uttar Pradesh 201309</span>
                </div>
              </div>

              <div className="flex gap-3 md:gap-4 mt-6 md:mt-8">
                <a
                  href="https://www.facebook.com/Amber Web Solutiondigitalitsolution/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook className="w-6 h-6 md:w-8 md:h-8 text-blue-600 hover:text-blue-700 cursor-pointer transition-colors" />
                </a>

                <a
                  href="https://www.instagram.com/Amber Web Solution_digital_it_solution/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="w-6 h-6 md:w-8 md:h-8 text-purple-600 hover:text-purple-700 cursor-pointer transition-colors" />
                </a>

                <a
                  href="https://www.linkedin.com/company/Amber Web Solution-digital-it-solution/?viewAsMember=true"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-6 h-6 md:w-8 md:h-8 text-blue-600 hover:text-blue-700 cursor-pointer transition-colors" />
                </a>

                <a
                  href="https://youtube.com/@Amber Web Solution?si=gL6z1GwrFfOkmVax"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Youtube className="w-6 h-6 md:w-8 md:h-8 text-blue-600 hover:text-blue-700 cursor-pointer transition-colors" />
                </a>

              </div>

            </div>

            <Contacthomepage />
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

export default GoogleMetaAds;