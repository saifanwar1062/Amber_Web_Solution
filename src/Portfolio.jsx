import React, { useState, useEffect } from 'react';
import { 
  ExternalLink, X, ArrowRight, Users, BarChart3, Award, Clock, 
  Search, Sparkles, TrendingUp, Globe, Smartphone, Cloud, 
  Database, MessageSquare, ChevronDown, Eye, EyeOff 
} from 'lucide-react';
import Port_image from "./assets/Potfolio_image.png";
import Quickenquiry from './Quickenquiry';
import { Helmet } from 'react-helmet-async';

// Import all your portfolio images
import Umraimg from './assets/Umrachaloimg.png';
import Hajjimg from './assets/Hajumrahserviceimg.png';
import Galaxyimg from './assets/Galaxyhajjimg.png';
import Safaremuqaddassimg from './assets/Safaremuqaddasimg.png';
import AlZiyarahimg from './assets/Alziyarahimg.png';
import Shamaumrahimg from './assets/Shamaimg.png';
import Tawheedumrahimg from './assets/Tawheedimg.jpeg';
import Umrachaloapp from './assets/umrachalomobileimg.jpeg';
import SafareMapp from './assets/Safarmobileappimg.jpeg';
import Leadmanagement from './assets/LeadMSimg.png';
import Crmhajjmobileapp from './assets/Crmhajjumrahimg.png';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredItems, setFilteredItems] = useState([]);
  const [expandedCards, setExpandedCards] = useState({});
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Fixed categories to match portfolio items
  const categories = [
    { id: 'all', name: 'All Projects', icon: Sparkles, count: 18 },
    { id: 'web', name: 'Web Dev', icon: Globe, count: 6 },
    { id: 'mobile', name: 'Mobile Apps', icon: Smartphone, count: 3 },
    { id: 'erp', name: 'ERP', icon: Database, count: 3 },
    { id: 'cloud', name: 'Cloud', icon: Cloud, count: 3 },
    { id: 'marketing', name: 'Marketing', icon: MessageSquare, count: 3 },
  ];

  // Portfolio items array with your imported images
  const portfolioItems = [
    // Web Development Projects
    {
      id: 1,
      title: 'Umrah Chalo Platform',
      category: 'web',
      description: 'Comprehensive Umrah travel portal with booking management, package customization, and real-time tracking.',
      image: Umraimg,
      results: ['45% Booking Increase', '99% Uptime', '3.2s Load Time'],
      client: 'Umrah Chalo ',
      duration: '6 Months',
      challenge: 'Complex booking system integration and payment gateway',
      sector: 'Religious Tourism',
      color: 'from-blue-500 to-cyan-600',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'AWS'],
      url: 'https://umrachalo.com'
    },
    {
      id: 2,
      title: 'Hajj Umrah Service Platform',
      category: 'web',
      description: 'Advanced Hajj & Umrah service platform with visa processing, accommodation booking, and transport management.',
      image: Hajjimg,
      results: ['10K+ Bookings', '95% Satisfaction', 'Multi-language Support'],
      client: 'Hajj Umrah Service',
      duration: '9 Months',
      challenge: 'Multi-currency and multi-language implementation',
      sector: 'Religious Travel',
      color: 'from-green-500 to-emerald-700',
      technologies: ['Next.js', 'Express.js', 'MySQL', 'PayPal'],
      url: 'https://hajumrahservice.com/'
    },
    {
      id: 3,
      title: 'Galaxy Hajj & Umrah Platform',
      category: 'web',
      description: 'Luxury Umrah package booking system with virtual tours and premium service selection.',
      image: Galaxyimg,
      results: ['70% Luxury Market Share', 'VIP Client Portal', '24/7 Support'],
      client: 'Galaxy Hajj & Umrah',
      duration: '7 Months',
      challenge: 'High-end client expectations and premium service delivery',
      sector: 'Luxury Religious Travel',
      color: 'from-purple-500 to-indigo-600',
      technologies: ['Vue.js', 'Laravel', 'Redis', 'Razorpay'],
      url: 'https://galaxyhajj.com'
    },
    {
      id: 4,
      title: 'Safar e Muqaddas Plateform',
      category: 'web',
      description: 'Complete pilgrimage management system with group coordination and spiritual guidance features.',
      image: Safaremuqaddassimg,
      results: ['500+ Groups Managed', '98% Success Rate', 'Mobile Optimized'],
      client: 'Safar e Muqaddas Tours',
      duration: '8 Months',
      challenge: 'Group management and coordination complexities',
      sector: 'Religious Tourism',
      color: 'from-amber-500 to-orange-600',
      technologies: ['React.js', 'Django', 'PostgreSQL', 'AWS'],
      url: 'https://safaremuqaddas.in'
    },
    {
      id: 5,
      title: 'Al Ziyarah Tours Platform',
      category: 'web',
      description: 'Comprehensive ziyarah tours management system with itinerary planning and historical information.',
      image: AlZiyarahimg,
      results: ['Cultural Guide Integration', '60% Repeat Customers', 'Interactive Maps'],
      client: 'Al Ziyarah Tours',
      duration: '5 Months',
      challenge: 'Integrating cultural and historical content',
      sector: 'Religious & Cultural Tourism',
      color: 'from-teal-500 to-green-600',
      technologies: ['Angular', 'PHP', 'MongoDB', 'Mapbox'],
      url: 'https://alziyarahtours.com'
    },
    {
      id: 6,
      title: 'Shama Hajj & Umrah Services',
      category: 'web',
      description: 'Budget-friendly Umrah service portal with affordable packages and easy payment plans.',
      image: Shamaumrahimg,
      results: ['80% Budget Market', 'Flexible Payment Plans', 'Mass Booking System'],
      client: 'Shama Hajj & Umrah',
      duration: '6 Months',
      challenge: 'Affordable solutions without compromising quality',
      sector: 'Budget Religious Travel',
      color: 'from-rose-500 to-pink-600',
      technologies: ['React.js', 'Node.js', 'Firebase', 'Stripe'],
      url: 'https://shamaumrah.com'
    },

    // Mobile Application Projects
    {
      id: 7,
      title: 'Tawheed Umrah Mobile App',
      category: 'mobile',
      description: 'Feature-rich mobile application for Umrah pilgrims with prayer times, qibla direction, and guide.',
      image: Tawheedumrahimg,
      results: ['100K+ Downloads', '4.8 App Store Rating', 'Offline Features'],
      client: 'Tawheed Umrah',
      duration: '5 Months',
      challenge: 'Offline functionality in remote areas',
      sector: 'Religious Mobile Apps',
      color: 'from-blue-400 to-blue-600',
      technologies: ['React Native', 'Firebase', 'Redux', 'Google Maps'],
      url: '#'
    },
    {
      id: 8,
      title: 'Umrah Chalo Mobile App',
      category: 'mobile',
      description: 'Comprehensive booking and management app for Umrah travelers with real-time updates.',
      image: Umrachaloapp,
      results: ['50K Active Users', 'Push Notifications', 'In-app Chat'],
      client: 'Umrah Chalo',
      duration: '6 Months',
      challenge: 'Real-time updates and notifications',
      sector: 'Travel Mobile Apps',
      color: 'from-green-400 to-green-600',
      technologies: ['Flutter', 'Node.js', 'Socket.io', 'Firebase'],
      url: '#'
    },
    {
      id: 9,
      title: 'Safar e Muqaddas Mobile App',
      category: 'mobile',
      description: 'Spiritual companion app for pilgrims with dua collection, rituals guide, and progress tracking.',
      image: SafareMapp,
      results: ['Spiritual Content Library', 'Progress Tracking', 'Multi-language'],
      client: 'Safar e Muqaddas',
      duration: '4 Months',
      challenge: 'Multi-language religious content',
      sector: 'Religious Mobile Apps',
      color: 'from-purple-400 to-purple-600',
      technologies: ['Kotlin', 'Swift', 'SQLite', 'AWS'],
      url: '#'
    },

    // ERP Solutions
    {
      id: 10,
      title: 'Lead Management System',
      category: 'erp',
      description: 'Comprehensive lead tracking and management system with automated follow-ups and analytics.',
      image: Leadmanagement,
      results: ['300% Lead Conversion', 'Automated Follow-ups', 'Real-time Analytics'],
      client: 'Multiple Clients',
      duration: '3 Months',
      challenge: 'Integrating multiple lead sources',
      sector: 'Business Management',
      color: 'from-indigo-500 to-blue-700',
      technologies: ['React.js', 'Python', 'PostgreSQL', 'Celery'],
      url: '#'
    },
    {
      id: 11,
      title: 'CRM HajjUmrahService',
      category: 'erp',
      description: 'Custom CRM solution for Hajj and Umrah service providers with customer lifecycle management.',
      image: Crmhajjmobileapp,
      results: ['Centralized Customer Data', 'Service History Tracking', 'Automated Reminders'],
      client: 'HajjUmrahService',
      duration: '4 Months',
      challenge: 'Handling seasonal customer spikes',
      sector: 'Travel CRM',
      color: 'from-cyan-500 to-blue-600',
      technologies: ['Vue.js', 'Laravel', 'MySQL', 'Redis'],
      url: '#'
    },
    {
      id: 12,
      title: 'Travel Agency ERP Suite',
      category: 'erp',
      description: 'Complete ERP solution for travel agencies including booking, finance, and inventory management.',
      image: 'https://ik.imagekit.io/travelsoftwares/otrams/wp-content/uploads/2024/05/How-ERP-Systems-Empower-Travel-Agencies-for-Success.png',
      results: ['All-in-One Solution', 'Financial Reporting', 'Inventory Control'],
      client: 'Various Travel Agencies',
      duration: '8 Months',
      challenge: 'Complex financial calculations and reporting',
      sector: 'Travel Management',
      color: 'from-gray-600 to-gray-800',
      technologies: ['Angular', '.NET', 'SQL Server', 'Docker'],
      url: '#'
    },

    // Cloud Services
    {
      id: 13,
      title: 'Cloud Management Platform',
      category: 'cloud',
      description: 'Centralized cloud infrastructure management with monitoring, scaling, and cost optimization.',
      image: 'https://miro.medium.com/v2/resize:fit:1100/format:webp/1*tkOqfd8WtI_ftCQZNFdMgw.png',
      results: ['40% Cost Reduction', 'Auto-scaling', '24/7 Monitoring'],
      client: 'Enterprise Clients',
      duration: '6 Months',
      challenge: 'Multi-cloud environment management',
      sector: 'Cloud Infrastructure',
      color: 'from-blue-400 to-blue-800',
      technologies: ['AWS', 'Azure', 'Kubernetes', 'Terraform'],
      url: '#'
    },
    {
      id: 14,
      title: 'High Availability Cloud Servers',
      category: 'cloud',
      description: 'Enterprise-grade cloud server infrastructure with 99.99% uptime guarantee and disaster recovery.',
      image: 'https://www.tekcent.com/media/ozvlsh50/2023-06-13-12-57-37.png',
      results: ['99.99% Uptime', 'Global CDN', 'Disaster Recovery'],
      client: 'Financial Institutions',
      duration: '5 Months',
      challenge: 'Ensuring maximum uptime and data redundancy',
      sector: 'Cloud Infrastructure',
      color: 'from-green-400 to-green-800',
      technologies: ['Docker', 'Kubernetes', 'AWS EC2', 'Load Balancers'],
      url: '#'
    },
    {
      id: 15,
      title: 'Cloud Migration Services',
      category: 'cloud',
      description: 'Complete cloud migration solutions including assessment, planning, and execution.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROJSblcwwc0vDQhdEigfgVZ3bvGoEgX99lDQ&s',
      results: ['Zero Downtime Migration', '50+ Migrations', 'Cost Optimization'],
      client: 'Various Enterprises',
      duration: 'Varies',
      challenge: 'Legacy system migration without disruption',
      sector: 'Cloud Consulting',
      color: 'from-purple-400 to-purple-800',
      technologies: ['AWS Migration', 'Azure', 'Database Migration', 'CI/CD'],
      url: '#'
    },

    // Digital Marketing
    {
      id: 16,
      title: 'SEO Optimization Service',
      category: 'marketing',
      description: 'Comprehensive SEO strategy and implementation for religious tourism websites.',
      image: 'https://www.mindroit.com/wp-content/uploads/2019/05/seo.jpg',
      results: ['Top 10 Rankings', '500% Traffic Increase', 'High Conversion'],
      client: 'Multiple Travel Agencies',
      duration: 'Ongoing',
      challenge: 'Competitive religious tourism keywords',
      sector: 'Digital Marketing',
      color: 'from-orange-400 to-orange-600',
      technologies: ['Technical SEO', 'Content Strategy', 'Analytics', 'Keyword Research'],
      url: '#'
    },
    {
      id: 17,
      title: 'Social Media Management',
      category: 'marketing',
      description: 'Complete social media strategy, content creation, and community management.',
      image: 'https://img.freepik.com/free-photo/structure-social-media-with-colored-icons_1134-73.jpg?semt=ais_hybrid&w=740&q=80',
      results: ['200% Engagement', 'Brand Awareness', 'Community Building'],
      client: 'Religious Tourism Brands',
      duration: 'Ongoing',
      challenge: 'Creating engaging religious content',
      sector: 'Social Media Marketing',
      color: 'from-pink-400 to-pink-600',
      technologies: ['Facebook Ads', 'Instagram', 'Content Calendar', 'Analytics'],
      url: '#'
    },
    {
      id: 18,
      title: 'Brand Identity Creation',
      category: 'marketing',
      description: 'Complete brand identity package including logos, guidelines, and digital assets.',
      image: 'https://miro.medium.com/1*z2I5KBC6jP-rA1wd3cPokA.jpeg',
      results: ['Professional Branding', 'Consistent Identity', 'Market Recognition'],
      client: 'New Travel Startups',
      duration: '2 Months',
      challenge: 'Creating religiously appropriate branding',
      sector: 'Brand Marketing',
      color: 'from-yellow-400 to-yellow-600',
      technologies: ['Adobe Suite', 'Brand Strategy', 'Visual Identity', 'Print Design'],
      url: '#'
    }
  ];

  // Initialize filtered items
  useEffect(() => {
    const filtered = portfolioItems.filter(item => {
      const matchesCategory = activeFilter === 'all' || item.category === activeFilter;
      const matchesSearch = searchTerm === '' ||
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sector.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
    setFilteredItems(filtered);
  }, [activeFilter, searchTerm]);

  // Function to handle PDF download
  const downloadBrochure = () => {
    alert('Portfolio PDF download functionality would be implemented here');
  };

  // Function to visit project URL
  const visitProject = (url, e) => {
    e.stopPropagation();
    if (url && url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      alert('Live demo link coming soon!');
    }
  };

  // Toggle card details view
  const toggleCardDetails = (itemId, e) => {
    e.stopPropagation();
    e.preventDefault();
    setExpandedCards(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  // Handle card click - only if not clicking on buttons
  const handleCardClick = (item, e) => {
    const isButtonClick = e.target.closest('button') || 
                         e.target.closest('a') || 
                         e.target.tagName === 'BUTTON' || 
                         e.target.tagName === 'A';
    
    if (!isButtonClick) {
      setSelectedProject(item);
    }
  };

  // Function to render portfolio card
  const renderPortfolioCard = (item) => {
    const isExpanded = expandedCards[item.id];
    const Icon = categories.find(c => c.id === item.category)?.icon || Globe;

    return (
      <div
        key={item.id}
        className={`group relative bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform ${
          isExpanded ? 'hover:-translate-y-0' : 'hover:-translate-y-1'
        } cursor-pointer border border-gray-100`}
        onClick={(e) => handleCardClick(item, e)}
      >
        {/* Image Container - Removed gradient overlay */}
        <div className="relative h-40  sm:h-56 md:h-64 overflow-hidden bg-gray-100">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            loading="lazy"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f0f0f0'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial, sans-serif' font-size='16' text-anchor='middle' fill='%23999'%3EImage not available%3C/text%3E%3C/svg%3E";
            }}
          />

          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 md:px-3 md:py-1.5 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-bold rounded-lg flex items-center gap-1">
              <Icon size={12} />
              <span className="hidden sm:inline">{categories.find(c => c.id === item.category)?.name}</span>
              <span className="sm:hidden">{categories.find(c => c.id === item.category)?.name.split(' ')[0]}</span>
            </span>
          </div>

          {/* Live Demo Button */}
          <button
            onClick={(e) => visitProject(item.url, e)}
            className="absolute top-3 right-3 px-2 py-1 sm:px-3 sm:py-1.5 bg-black/70 hover:bg-black/90 text-white text-xs font-semibold rounded-lg backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 flex items-center gap-1 z-10"
          >
            <ExternalLink size={10} className="sm:w-3 sm:h-3" />
            <span className="hidden sm:inline">Live Demo</span>
            <span className="sm:hidden">Live</span>
          </button>

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Content Container */}
        <div className="p-4 sm:p-6">
          {/* Client & Duration */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs sm:text-sm font-semibold text-indigo-600 truncate max-w-[50%]">
              {item.client}
            </span>
            <span className="text-xs sm:text-sm text-gray-500 flex items-center gap-1">
              <Clock size={10} className="sm:w-4 sm:h-4" />
              {item.duration}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-700 transition-colors line-clamp-1">
            {item.title}
          </h3>

          {/* Description - Collapsed/Expanded View */}
          <div className="mb-3 sm:mb-4">
            {!isExpanded ? (
              <p className="text-sm sm:text-base text-gray-600 line-clamp-2">
                {item.description}
              </p>
            ) : (
              <div className="space-y-3">
                <p className="text-sm sm:text-base text-gray-600">
                  {item.description}
                </p>
              
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-1">Key Results:</p>
                  <div className="flex flex-wrap gap-1">
                    {item.results.slice(0, 2).map((result, idx) => (
                      <span key={idx} className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded">
                        {result}
                      </span>
                    ))}
                    {item.results.length > 2 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                        +{item.results.length - 2} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sector */}
          <div className="mb-3">
            <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium">
              {item.sector}
            </span>
          </div>

          {/* Technologies */}
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {item.technologies.slice(0, isExpanded ? 2 : 3).map((tech, index) => (
                <span key={index} className="px-1.5 py-0.5 sm:px-2 sm:py-1 bg-gray-50 text-gray-600 text-xs rounded-md">
                  {tech}
                </span>
              ))}
              {item.technologies.length > (isExpanded ? 2 : 3) && (
                <span className="px-1.5 py-0.5 sm:px-2 sm:py-1 bg-gray-50 text-gray-400 text-xs rounded-md">
                  +{item.technologies.length - (isExpanded ? 2 : 3)}
                </span>
              )}
            </div>
          </div>

          {/* View Details Button */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full"></div>
              <span className="text-xs sm:text-sm text-gray-500">Completed</span>
            </div>
            <button 
              onClick={(e) => toggleCardDetails(item.id, e)}
              className="text-indigo-600 hover:text-indigo-800 font-semibold text-xs sm:text-sm flex items-center gap-1 group/view relative z-10"
            >
              {isExpanded ? (
                <>
                  <EyeOff size={14} className="sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Show Less</span>
                  <span className="sm:hidden">Less</span>
                </>
              ) : (
                <>
                  <Eye size={14} className="sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">View Details</span>
                  <span className="sm:hidden">Details</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Helmet>
        <title>Portfolio | Digital Excellence & Innovation – Amber Web Solution</title>
        <meta name="description" content="Explore Amber Web Solution's portfolio of premium digital solutions. We craft exceptional web experiences, mobile applications, and brand identities for forward-thinking businesses." />
        <meta name="keywords" content="premium web design, enterprise digital solutions, luxury branding, mobile app development, cybersecurity solutions, professional portfolio, digital transformation" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-[400px] sm:h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900">
          <img
            src={Port_image}
            alt="Background"
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-full mb-2 sm:mb-4">
            <Sparkles size={12} className="sm:w-4 sm:h-4 text-white" />
            <span className="text-xs sm:text-sm font-semibold text-white uppercase tracking-wider">
              Premium Digital Solutions
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            Where <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Innovation</span>
            <br className="hidden sm:block" /> Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Excellence</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mb-8 sm:mb-12 max-w-4xl mx-auto font-medium leading-relaxed px-2">
            We architect digital experiences that elevate brands and drive measurable business growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <button
              onClick={downloadBrochure}
              className="group px-5 py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-4 bg-gradient-to-r from-white to-gray-100 text-gray-900 rounded-xl font-bold hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 sm:gap-3 shadow-lg text-sm sm:text-base"
            >
              <span>View Portfolio PDF</span>
              <ArrowRight className="group-hover:translate-x-2 transition-transform" size={16}  />
            </button>
            <button
              onClick={() => setIsPopupOpen(true)}
              className="px-5 py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-4 bg-transparent border border-white/30 text-white rounded-xl font-bold hover:bg-white/10 backdrop-blur-sm transition-all duration-300 hover:border-white/50 text-sm sm:text-base"
            >
              Start Your Project →
            </button>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-8 sm:py-12 md:py-20 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-20">
          <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-indigo-50 text-indigo-700 rounded-full text-xs sm:text-sm font-semibold mb-3">
            OUR PHILOSOPHY
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
            Crafting Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Masterpieces</span>
          </h2>
          <div className="h-px w-24 sm:w-32 bg-gradient-to-r from-transparent via-gray-300 to-transparent mx-auto mb-4 sm:mb-5"></div>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto px-2">
            At Amber Web Solution, we believe in creating digital experiences that are not only visually stunning but also strategically sound.
            Each project is a unique opportunity to push boundaries and deliver exceptional value to our clients.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 md:gap-8">
          {[
            { value: '250+', label: 'Projects Delivered', icon: Award },
            { value: '98%', label: 'Client Satisfaction', icon: TrendingUp },
            { value: '50+', label: 'Industry Experts', icon: Users },
            { value: '15M+', label: 'Revenue Impact', icon: BarChart3 },
          ].map((stat, index) => (
            <div key={index} className="text-center group p-3 sm:p-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                <stat.icon size={18} className="sm:w-6 sm:h-6 md:w-7 md:h-7 text-indigo-600" />
              </div>
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">{stat.value}</div>
              <div className="text-gray-500 text-xs sm:text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-8 sm:py-12 md:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4">
              PORTFOLIO SHOWCASE
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-6">Our Portfolio Highlights</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base md:text-lg px-2">
              Explore our curated selection of premium projects showcasing innovation, craftsmanship, and strategic excellence.
            </p>
          </div>

          {/* Filter Controls */}
          <div className="mb-8 sm:mb-12 md:mb-16">
            {/* Mobile Filter Dropdown */}
            <div className="sm:hidden mb-4">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <Sparkles size={16} />
                  <span className="font-medium">Filter Projects</span>
                </div>
                <ChevronDown className={`transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} size={16} />
              </button>
              
              {isFilterOpen && (
                <div className="mt-2 bg-white border border-gray-300 rounded-xl p-2 shadow-lg">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    const itemCount = activeFilter === category.id ? 
                      filteredItems.length : 
                      category.id === 'all' ? 
                      portfolioItems.length : 
                      portfolioItems.filter(item => item.category === category.id).length;
                    
                    return (
                      <button
                        key={category.id}
                        onClick={() => {
                          setActiveFilter(category.id);
                          setIsFilterOpen(false);
                        }}
                        className={`w-full px-3 py-2 rounded-lg font-medium transition-all duration-300 flex items-center justify-between mb-1 last:mb-0 ${
                          activeFilter === category.id
                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Icon size={16} />
                          <span>{category.name}</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                          activeFilter === category.id ? 'bg-white/20' : 'bg-gray-100'
                        }`}>
                          {itemCount}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Desktop Category Filters */}
            <div className="hidden sm:flex flex-wrap justify-center gap-2 md:gap-3 mb-6 md:mb-8">
              {categories.map((category) => {
                const Icon = category.icon;
                const itemCount = activeFilter === category.id ? 
                  filteredItems.length : 
                  category.id === 'all' ? 
                  portfolioItems.length : 
                  portfolioItems.filter(item => item.category === category.id).length;
                
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveFilter(category.id)}
                    className={`px-3 py-2 md:px-4 md:py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 text-sm md:text-base ${
                      activeFilter === category.id
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <Icon size={16} className="md:w-5 md:h-5" />
                    <span>{category.name}</span>
                    <span className={`px-1.5 py-0.5 rounded-full text-xs font-bold ${
                      activeFilter === category.id ? 'bg-white/20' : 'bg-gray-100'
                    }`}>
                      {itemCount}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Bar */}
            <div className="max-w-md mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type="text"
                  placeholder="Search projects..."
                  className="text-black w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {filteredItems.map((item) => renderPortfolioCard(item))}
          </div>

          {/* No Results */}
          {filteredItems.length === 0 && (
            <div className="text-center py-12 sm:py-16 md:py-20">
              <div className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-4 md:mb-6 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl sm:rounded-3xl">
                <Search size={20} className="sm:w-8 sm:h-8 md:w-10 md:h-10 text-gray-400" />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-700 mb-2 md:mb-3">No Projects Found</h3>
              <p className="text-gray-500 max-w-md mx-auto text-sm sm:text-base px-2">
                Try adjusting your search criteria or browse all projects
              </p>
              <button
                onClick={() => { setActiveFilter('all'); setSearchTerm(''); }}
                className="mt-4 md:mt-6 px-4 py-2 md:px-6 md:py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow text-sm md:text-base"
              >
                Show All Projects
              </button>
            </div>
          )}

          {/* Results Count */}
          {filteredItems.length > 0 && (
            <div className="mt-6 sm:mt-8 md:mt-12 pt-4 sm:pt-6 border-t border-gray-200 text-center">
              <p className="flex justify-center text-gray-600 text-sm sm:text-base">
                Showing <span className="font-bold text-indigo-600">{filteredItems.length}</span> of{' '}
                <span className="font-bold text-gray-900">{portfolioItems.length}</span> projects
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Services Excellence */}
      <section className="py-8 sm:py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="text-center mb-8 sm:mb-12 md:mb-20">
            <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4 md:mb-6">
              OUR EXPERTISE
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 md:mb-8">Areas of Excellence</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base md:text-lg px-2">
              We specialize in creating sophisticated digital solutions that combine technical excellence with artistic vision.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {[
              {
                icon: Globe,
                title: 'Web Development',
                description: 'Scalable, high-performance web applications with cutting-edge technologies.',
                color: 'from-blue-500 to-cyan-500',
                projects: '6 Projects'
              },
              {
                icon: Smartphone,
                title: 'Mobile Apps',
                description: 'Native and cross-platform mobile experiences that engage users.',
                color: 'from-emerald-500 to-teal-500',
                projects: '3 Projects'
              },
              {
                icon: Database,
                title: 'ERP Solutions',
                description: 'Custom business management systems for operational excellence.',
                color: 'from-indigo-500 to-blue-500',
                projects: '3 Projects'
              },
              {
                icon: Cloud,
                title: 'Cloud Services',
                description: 'Secure and scalable cloud infrastructure solutions.',
                color: 'from-purple-500 to-pink-500',
                projects: '3 Projects'
              },
            ].map((service, index) => (
              <div key={index} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-xl sm:rounded-2xl transform group-hover:scale-105 transition-transform duration-300 shadow-lg group-hover:shadow-xl"></div>
                <div className="relative p-4 sm:p-6 md:p-8">
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-gradient-to-br ${service.color} rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon size={18} className="sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
                  </div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2 sm:mb-3 md:mb-4">{service.title}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm md:text-base mb-2 sm:mb-3">{service.description}</p>
                  <div className="text-xs sm:text-sm text-gray-500 font-medium">{service.projects}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-8 sm:py-12 md:py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 bg-purple-300 rounded-full mix-blend-overlay filter blur-3xl"></div>
          </div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 md:px-8 text-center">
          <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 backdrop-blur-sm text-white rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-6 md:mb-8">
            LET'S CREATE TOGETHER
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 md:mb-8 leading-tight">
            Ready to Elevate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">Digital Presence</span>?
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-6 sm:mb-8 md:mb-12 max-w-2xl mx-auto px-2">
            Partner with us to create digital experiences that captivate audiences, drive growth, and establish market leadership.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <button
              onClick={() => setIsPopupOpen(true)}
              className="group px-5 py-2.5 sm:px-8 sm:py-3 md:px-10 md:py-4 bg-gradient-to-r from-white to-gray-100 text-gray-900 rounded-xl font-bold hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 shadow-lg text-sm sm:text-base"
            >
              <span>Start Your Project</span>
              <ArrowRight className="group-hover:translate-x-2 transition-transform" size={16}  />
            </button>
            <button
              onClick={downloadBrochure}
              className="px-5 py-2.5 sm:px-8 sm:py-3 md:px-10 md:py-4 bg-transparent border border-white/30 text-white rounded-xl font-bold hover:bg-white/10 backdrop-blur-sm transition-all duration-300 text-sm sm:text-base"
            >
              Download Portfolio
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-6 sm:mt-8 md:mt-12 pt-3 sm:pt-4 md:pt-6 border-t border-white/10">
            <p className="flex justify-center text-gray-300 text-xs sm:text-sm mb-2 sm:mb-3 md:mb-4">Trusted by industry leaders</p>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-8 opacity-50">
              {['Travel Agencies', 'Religious Orgs', 'Global Brands', 'Tech Startups'].map((client, index) => (
                <div key={index} className="text-white/60 text-xs sm:text-sm font-medium">
                  {client}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Modal - Made smaller and more compact */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-xl sm:rounded-2xl max-w-4xl w-full max-h-[85vh] overflow-y-auto shadow-2xl">
            <div className="p-4 sm:p-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-4 sm:mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${selectedProject.color}`}></div>
                    <span className="text-xs font-semibold text-indigo-600">
                      {categories.find(c => c.id === selectedProject.category)?.name}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">{selectedProject.title}</h3>
                  <p className="text-gray-600 text-sm mt-1">{selectedProject.client}</p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X size={16} className="text-gray-400 hover:text-gray-600" />
                </button>
              </div>

              {/* Content */}
              <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                {/* Left Column */}
                <div>
                  <div className="rounded-lg overflow-hidden mb-3 sm:mb-4">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-40 sm:h-48 object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f0f0f0'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial, sans-serif' font-size='16' text-anchor='middle' fill='%23999'%3EImage not available%3C/text%3E%3C/svg%3E";
                      }}
                    />
                  </div>

                  <div className="mb-4">
                    <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-2">Project Overview</h4>
                    <p className="text-gray-700 leading-relaxed text-sm sm:text-base">{selectedProject.description}</p>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-2">Technologies Used</h4>
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {selectedProject.technologies.map((tech, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs sm:text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Live Demo Button */}
                  {selectedProject.url && selectedProject.url !== '#' && (
                    <button
                      onClick={(e) => visitProject(selectedProject.url, e)}
                      className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
                    >
                      <ExternalLink size={14} className="sm:w-5 sm:h-5" />
                      Visit Live Website
                    </button>
                  )}
                </div>

                {/* Right Column */}
                <div className="space-y-4 sm:space-y-6">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-2">Key Results</h4>
                    <div className="space-y-2">
                      {selectedProject.results.map((result, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-xl">
                          <div className="flex items-start gap-2">
                            <div className="text-green-500 mt-0.5">✓</div>
                            <p className="text-gray-800 font-medium text-sm sm:text-base">{result}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    <div className="p-3 bg-gray-50 rounded-xl">
                      <p className="text-xs text-gray-500 mb-1">Duration</p>
                      <p className="font-medium text-sm">{selectedProject.duration}</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-xl">
                      <p className="text-xs text-gray-500 mb-1">Sector</p>
                      <p className="font-medium text-sm">{selectedProject.sector}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-2">Challenge</h4>
                    <div className="p-3 bg-blue-50 rounded-xl">
                      <p className="text-gray-700 text-sm sm:text-base">{selectedProject.challenge}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-4 sm:mt-6 pt-4 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-3 py-2 sm:px-4 sm:py-2.5 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium text-xs sm:text-sm"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      setIsPopupOpen(true);
                    }}
                    className="px-3 py-2 sm:px-4 sm:py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all font-medium text-xs sm:text-sm"
                  >
                    Start Similar Project
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Quickenquiry
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </div>
  );
};

export default Portfolio;