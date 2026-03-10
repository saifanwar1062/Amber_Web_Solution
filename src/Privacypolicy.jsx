import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, Lock, Eye, FileText, Users, Globe, Mail, Phone, 
  MapPin, Clock, CheckCircle, AlertTriangle, ChevronDown, 
  ArrowRight, Heart, Server, Key, Database, Zap, BarChart3 
} from 'lucide-react';
 import privacyimage from "./assets/Privacy_image.png"
const PrivacyPolicy = () => {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('introduction');
  const [isNavOpen, setIsNavOpen] = useState(false);
  const sectionRefs = useRef({});

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      // Update active section based on scroll position
      const sections = Object.keys(sectionRefs.current);
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = sectionRefs.current[section];
        if (element && scrollPosition >= element.offsetTop) {
          setActiveSection(section);
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sections = [
    { id: 'introduction', title: 'Introduction', icon: FileText },
    { id: 'information-collection', title: 'Information We Collect', icon: Eye },
    { id: 'information-use', title: 'How We Use Information', icon: Users },
    { id: 'data-sharing', title: 'Data Sharing', icon: Globe },
    { id: 'data-security', title: 'Data Security', icon: Lock },
    { id: 'your-rights', title: 'Your Rights', icon: Shield },
    { id: 'cookies', title: 'Cookies & Tracking', icon: CheckCircle },
    { id: 'contact', title: 'Contact Us', icon: Mail }
  ];

  const registerRef = (id, element) => {
    if (element) {
      sectionRefs.current[id] = element;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Parallax Effect */}
      <section className="relative text-white overflow-hidden md:min-h-[560px] flex items-center justify-center">
         {/* Background Image with Overlay */}
               <div className="absolute inset-0 z-0">
                 <div
                   className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                   style={{ backgroundImage: `url(${privacyimage})` }}
                 />
                 <div className="absolute inset-0 bg-black/60"></div>
               </div>

        <div className="relative z-0 container mx-auto px-4 h-full flex items-center justify-center">
          <div className="text-center text-white max-w-4xl">
            <div className="mb-6 animate-pulse">
              <div className="inline-flex items-center justify-center mt-5 bg-white/10 backdrop-blur-sm rounded-full">
                <Shield className="w-10 h-10 text-blue-300" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
              Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">Policy</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Your privacy is our priority. Learn how Amber Web Solution Digital Marketing protects and handles your information with transparency and care.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-blue-200">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Clock className="w-5 h-5" />
                <span>Last updated: August 2025</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <CheckCircle className="w-5 h-5" />
                <span>GDPR & CCPA Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Amber Web Solution</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto text-justify">
                At Amber Web Solution Digital Marketing, we believe that trust is the foundation of every successful digital relationship. 
                Our commitment to privacy and data protection is embedded in everything we do, ensuring that your information 
                is handled with the utmost care and respect.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Shield,
                  title: "Privacy by Design",
                  description: "We build privacy protections into our services from the ground up, not as an afterthought.",
                  color: "blue"
                },
                {
                  icon: Eye,
                  title: "Transparency",
                  description: "We're open about our data practices and provide clear, understandable privacy information.",
                  color: "purple"
                },
                {
                  icon: Users,
                  title: "User Control",
                  description: "You have meaningful choices about how we collect, use, and share your information.",
                  color: "indigo"
                }
              ].map((item, index) => (
                <div key={index} className="group bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300">
                  <div className={`inline-flex items-center justify-center p-3 rounded-lg bg-${item.color}-100 text-${item.color}-700 mb-4 group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: "100%", label: "Encrypted Data" },
                { number: "0", label: "Data Breaches" },
                { number: "24/7", label: "Security Monitoring" },
                { number: "500+", label: "Trusted Clients" }
              ].map((stat, index) => (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 text-center border border-gray-100">
                  <div className="text-2xl md:text-3xl font-bold text-blue-900 mb-2">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            
            {/* Introduction */}
            <div 
              id="introduction" 
              ref={el => registerRef('introduction', el)}
              className="mb-16 scroll-mt-24"
            >
              <div className="flex items-center space-x-4 mb-8">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-3 shadow-lg">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-800 ">Introduction</h2>
              </div>
              
              <div className="bg-white rounded-xl shadow-md p-8 border border-gray-200">
                <p className="text-gray-700 leading-relaxed mb-4 text-center">
                  Welcome to Amber Web Solution Digital Marketing's Privacy Policy. This comprehensive document explains how we collect, use, 
                  disclose, and safeguard your information when you interact with our website, services, and digital marketing solutions.
                </p>
                
                <p className="text-gray-700 leading-relaxed mb-4">
                  We recognize that privacy is a fundamental right, and we are committed to protecting your personal information with 
                  the highest standards of security and transparency. Our practices comply with global privacy regulations including 
                  the GDPR (General Data Protection Regulation) and CCPA (California Consumer Privacy Act).
                </p>
                
                <p className="text-gray-700 leading-relaxed">
                  By using our services, you consent to the data practices described in this policy. We encourage you to read this 
                  document carefully to understand our approach to privacy and how we treat your personal information.
                </p>
                
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start space-x-3">
                    <InfoIcon className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <p className="text-blue-700 text-sm">
                      <strong>Quick Summary:</strong> We only collect information necessary to provide our services, we're transparent 
                      about how we use it, and we never sell your personal data to third parties.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Information We Collect */}
          <div 
  id="information-collection" 
  ref={el => registerRef('information-collection', el)}
  className="mb-16 scroll-mt-24 max-w-4xl mx-auto px-4"
>
  {/* Section Header */}
  <div className="flex items-center space-x-4 mb-8 justify-center text-center">
    <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-3 shadow-lg">
      <Eye className="w-8 h-8 text-white" />
    </div>
    <h2 className="text-3xl font-bold text-gray-800">Information We Collect</h2>
  </div>
  
  <div className="space-y-6">
    {/* Personal Information */}
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 text-justify">
      <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <UserIcon className="w-5 h-5 text-blue-600 mr-2" />
        Personal Information
      </h3>
      <p className="text-gray-600 mb-4">
        We collect information that identifies you personally, which may include:
      </p>
      <ul className="text-gray-700 space-y-2 ml-2">
        <li className="flex items-start">
          <span className="text-blue-600 mr-2 mt-1">•</span>
          <span><strong>Contact Details:</strong> Name, email address, phone number, and business address</span>
        </li>
        <li className="flex items-start">
          <span className="text-blue-600 mr-2 mt-1">•</span>
          <span><strong>Business Information:</strong> Company name, industry, job title, and business needs</span>
        </li>
        <li className="flex items-start">
          <span className="text-blue-600 mr-2 mt-1">•</span>
          <span><strong>Financial Data:</strong> Payment information, billing details, and transaction history</span>
        </li>
        <li className="flex items-start">
          <span className="text-blue-600 mr-2 mt-1">•</span>
          <span><strong>Communications:</strong> Records of correspondence, feedback, and service inquiries</span>
        </li>
      </ul>
    </div>

    {/* Technical & Usage Information */}
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 text-center">
      <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <CpuIcon className="w-10 h-10 text-purple-600 mr-2" />
        Technical & Usage Information
      </h3>
      <p className="text-gray-600 mb-4 text-left">
        When you interact with our digital services, we automatically collect:
      </p>
      <ul className="text-gray-700 space-y-2 ml-2 text-justify">
        <li className="flex items-start">
          <span className="text-purple-600 mr-2 mt-1">•</span>
          <span><strong>Device Information:</strong> IP address, browser type, operating system, and device identifiers</span>
        </li>
        <li className="flex items-start">
          <span className="text-purple-600 mr-2 mt-1">•</span>
          <span><strong>Usage Data:</strong> Pages visited, time spent, click patterns, and navigation paths</span>
        </li>
        <li className="flex items-start">
          <span className="text-purple-600 mr-2 mt-1">•</span>
          <span><strong>Location Data:</strong> General geographic location based on IP address</span>
        </li>
        <li className="flex items-start">
          <span className="text-purple-600 mr-2 mt-1">•</span>
          <span><strong>Cookies & Tracking:</strong> Information from cookies and similar technologies</span>
        </li>
      </ul>
    </div>

    {/* Collection Methods */}
    <div className="bg-blue-50 rounded-xl p-6 border border-blue-200 text-justify">
      <h3 className="text-lg font-semibold text-blue-800 mb-3 flex items-center">
        <InfoIcon className="w-5 h-5 text-blue-600 mr-2" />
        Collection Methods
      </h3>
      <p className="text-blue-700 mb-3">
        We collect this information through various methods:
      </p>
      <ul className="text-blue-700 space-y-1 ml-2">
        <li className="flex items-start">
          <span className="text-blue-600 mr-2 mt-1">•</span>
          <span>Directly from you when you provide it to us</span>
        </li>
        <li className="flex items-start">
          <span className="text-blue-600 mr-2 mt-1">•</span>
          <span>Automatically as you navigate through our website</span>
        </li>
        <li className="flex items-start">
          <span className="text-blue-600 mr-2 mt-1">•</span>
          <span>From third parties, such as analytics providers and business partners</span>
        </li>
      </ul>
    </div>
  </div>
</div>


            {/* How We Use Information */}
            <div 
              id="information-use" 
              ref={el => registerRef('information-use', el)}
              className="mb-16 scroll-mt-24"
            >
              <div className="flex items-center space-x-4 mb-8">
                <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl p-3 shadow-lg text-justify">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-800 text-center">How We Use Your Information</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
                {[
                  {
                    icon: BarChart3,
                    title: "Service Delivery & Optimization",
                    items: ["Providing and maintaining our services", "Personalizing your experience", "Processing transactions and payments"]
                  },
                  {
                    icon: Zap,
                    title: "Communication & Support",
                    items: ["Responding to inquiries and requests", "Sending service-related announcements", "Providing customer support"]
                  },
                  {
                    icon: Globe,
                    title: "Marketing & Analytics",
                    items: ["Sending promotional communications(with consent)", "Analyzing usage trends and preferences","Measuring marketing campaign effectiveness"]
                  },
                  {
                    icon: Shield,
                    title: "Security & Compliance",
                    items: ["Protecting against fraudulent activity", "Ensuring compliance with legal obligations", "Enforcing our terms and policies"]
                  }
                ].map((category, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-4">
                      <div className="p-2 bg-blue-100 rounded-lg mr-3">
                        <category.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-800">{category.title}</h3>
                    </div>
                    <ul className="text-gray-700 space-y-2">
                      {category.items.map((item, i) => (
                        <li key={i} className="flex items-start">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-justify">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 bg-purple-50 rounded-xl p-6 border border-purple-200 text-justify">
                <h3 className="text-lg font-semibold text-purple-800 mb-3 flex items-center ">
                  <InfoIcon className="w-5 h-5 text-purple-600 mr-2" />
                  Legal Basis for Processing
                </h3>
                <p className="text-purple-700 mb-3 ">
                  We process your personal information based on one or more of the following legal grounds:
                </p>
                <ul className="text-purple-700 space-y-1 ml-2">
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2 mt-1">•</span>
                    <span><strong>Consent:</strong> Where you have given us clear consent</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2 mt-1">•</span>
                    <span><strong>Contract:</strong> Where processing is necessary for a contract</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2 mt-1">•</span>
                    <span><strong>Legal Obligation:</strong> Where processing is required by law</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2 mt-1">•</span>
                    <span><strong>Legitimate Interests:</strong> Where processing is in our legitimate interests</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Data Sharing */}
            <div 
              id="data-sharing" 
              ref={el => registerRef('data-sharing', el)}
              className="mb-16 scroll-mt-24"
            >
              <div className="flex items-center space-x-4 mb-8">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-3 shadow-lg">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Data Sharing & Disclosure</h2>
              </div>
              
              <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-8 border border-red-200 text-justify">
                <div className="flex items-start space-x-4 mb-6">
                  <AlertTriangle className="w-8 h-8 text-red-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-red-800 mb-2">Our Commitment: We Don't Sell Your Data</h3>
                    <p className="text-red-700 leading-relaxed">
                      Amber Web Solution Digital Marketing does not and will never sell your personal information to third parties. 
                      We only share your data in the limited circumstances described below, with appropriate safeguards in place.
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "Service Providers",
                      description: "Trusted partners who assist in our operations (e.g., hosting, analytics, payment processing)",
                      requirement: "Bound by strict data processing agreements"
                    },
                    {
                      title: "Legal Requirements",
                      description: "When required by law, regulation, or legal process",
                      requirement: "Limited to what is legally necessary"
                    },
                    {
                      title: "Business Transfers",
                      description: "In connection with a merger, acquisition, or sale of assets",
                      requirement: "Subject to confidentiality commitments"
                    },
                    {
                      title: "With Your Consent",
                      description: "When you explicitly authorize specific sharing",
                      requirement: "You can withdraw consent at any time"
                    }
                  ].map((item, index) => (
                    <div key={index} className="bg-white rounded-lg p-5 shadow-sm border border-red-100">
                      <h4 className="font-semibold text-red-800 mb-2">{item.title}</h4>
                      <p className="text-red-700 text-sm mb-2">{item.description}</p>
                      <p className="text-red-600 text-xs">{item.requirement}</p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 bg-white rounded-lg p-5 border border-red-200">
                  <h4 className="font-semibold text-red-800 mb-2 flex items-center">
                    <Shield className="w-4 h-4 mr-2" />
                    International Data Transfers
                  </h4>
                  <p className="text-red-700 text-sm">
                    When we transfer data outside your home country, we ensure adequate protection through 
                    Standard Contractual Clauses, Privacy Shield certification (where applicable), or other 
                    legally approved mechanisms.
                  </p>
                </div>
              </div>
            </div>

            {/* Data Security */}
            <div 
              id="data-security" 
              ref={el => registerRef('data-security', el)}
              className="mb-16 scroll-mt-24"
            >
              <div className="flex items-center space-x-4 mb-8 ">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-3 shadow-lg">
                  <Lock className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Data Security</h2>
              </div>
              
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 sm:p-8 border border-green-200 text-justify">
  {/* Intro text */}
  <p className="text-gray-700 leading-relaxed mb-8 text-sm sm:text-base">
    We implement a comprehensive, multi-layered security strategy to protect your personal information 
    against unauthorized access, alteration, disclosure, or destruction. Our security measures include:
  </p>
  
  {/* Security Measures */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
    {[
      { icon: Database, title: "Encryption", description: "All data is encrypted in transit (TLS 1.2+) and at rest (AES-256)" },
      { icon: Key, title: "Access Controls", description: "Role-based access with multi-factor authentication and least privilege principles" },
      { icon: Shield, title: "Network Security", description: "Firewalls, intrusion detection, and regular vulnerability scanning" },
      { icon: Server, title: "Infrastructure", description: "Secure cloud infrastructure with regular patching and updates" }
    ].map((item, index) => (
      <div 
        key={index} 
        className="flex items-start space-x-4 bg-white/50 backdrop-blur-sm rounded-lg p-5 border border-green-200 hover:shadow-md transition"
      >
        <div className="bg-blue-100 p-2 rounded-lg flex-shrink-0">
          <item.icon className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h4 className="text-base sm:text-lg font-semibold text-blue-800 mb-2 flex items-center">
            {item.title}
          </h4>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{item.description}</p>
        </div>
      </div>
    ))}
  </div>
  
  {/* Ongoing Security Measures */}
  <div className="bg-white rounded-lg p-6 border border-green-200">
    <h3 className="text-lg sm:text-xl font-semibold text-blue-800 mb-4 flex items-center">
      <Zap className="w-6 h-6 text-blue-600 mr-2" />
      Ongoing Security Measures
    </h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {[
        { title: "Regular Audits", desc: "Comprehensive security assessments" },
        { title: "Employee Training", desc: "Privacy and security awareness programs" },
        { title: "Incident Response", desc: "Established procedures for security incidents" }
      ].map((item, index) => (
        <div 
          key={index} 
          className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200 hover:shadow-sm transition"
        >
          <div className="font-semibold text-blue-800 mb-1">{item.title}</div>
          <div className="text-blue-600 text-sm sm:text-base">{item.desc}</div>
        </div>
      ))}
    </div>
  </div>
  
  {/* Note Section */}
  <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
    <div className="flex items-start space-x-3">
      <InfoIcon className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
      <p className="text-blue-700 text-sm sm:text-base leading-relaxed">
        <strong>Note:</strong> While we implement robust security measures, no method of transmission over the 
        Internet or electronic storage is 100% secure. We continuously work to enhance our security practices 
        as technology evolves.
      </p>
    </div>
  </div>
</div>

            </div>

            {/* Your Rights */}
          <div 
  id="your-rights" 
  ref={el => registerRef('your-rights', el)}
  className="mb-16 scroll-mt-24 px-4 sm:px-6 lg:px-8"
>
  {/* Heading */}
  <div className="flex items-center space-x-4 mb-8">
    <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-3 shadow-lg">
      <Shield className="w-8 h-8 text-white" />
    </div>
    <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Your Privacy Rights</h2>
  </div>
  
  {/* Rights Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
    {[
      { right: "Access", desc: "Request a copy of the personal information we hold about you and information about how we process it", icon: Eye },
      { right: "Rectification", desc: "Request correction of inaccurate or incomplete personal information", icon: Edit },
      { right: "Erasure", desc: "Request deletion of your personal information in certain circumstances (right to be forgotten)", icon: Trash2 },
      { right: "Restriction", desc: "Request limitation of processing in certain situations", icon: Pause },
      { right: "Portability", desc: "Receive your data in a structured, commonly used format and transmit it to another controller", icon: Download },
      { right: "Objection", desc: "Object to processing based on legitimate interests or for direct marketing purposes", icon: Slash },
      { right: "Withdraw Consent", desc: "Withdraw previously given consent at any time, without affecting the lawfulness of prior processing", icon: X },
      { right: "Complain", desc: "Lodge a complaint with a supervisory authority if you believe we're not handling your data properly", icon: AlertCircle }
    ].map((item, index) => (
      <div 
        key={index} 
        className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow"
      >
        <div className="flex items-start space-x-4">
          <div className="bg-purple-100 rounded-lg p-2 flex-shrink-0">
            <item.icon className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">
              Right to {item.right}
            </h3>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {item.desc}
            </p>
          </div>
        </div>
      </div>
    ))}
  </div>
  
  {/* Exercising Rights */}
  <div className="mt-10 bg-purple-50 rounded-xl p-6 sm:p-8 border border-purple-200 text-justify">
    <h3 className="text-lg sm:text-xl font-semibold text-purple-800 mb-4 flex items-center">
      <InfoIcon className="w-5 h-5 text-purple-600 mr-2" />
      Exercising Your Rights
    </h3>
    <p className="text-purple-700 mb-4 text-sm sm:text-base leading-relaxed">
      To exercise any of these rights, please contact us using the details in the Contact section. 
      We will respond to all legitimate requests within one month, though this may be extended for complex requests.
    </p>
    <p className="text-purple-700 text-sm sm:text-base leading-relaxed">
      We may need to verify your identity before processing your request to ensure the security of your information.
    </p>
  </div>
</div>

            {/* Cookies & Tracking */}
            <div 
              id="cookies" 
              ref={el => registerRef('cookies', el)}
              className="mb-16 scroll-mt-24"
            >
              <div className="flex items-center space-x-4 mb-8">
                <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-xl p-3 shadow-lg">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Cookies & Tracking Technologies</h2>
              </div>
              
              <div className="bg-white rounded-xl shadow-md p-8 border border-gray-200 text-justify">
                <p className="text-gray-700 leading-relaxed mb-6">
                  Our website uses cookies and similar tracking technologies to collect and store information about 
                  how you interact with our services. This section explains what these technologies are and how we use them.
                </p>
                
                <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">Types of Cookies We Use</h3>
                
                <div className="space-y-6 mb-8">
                  {[
                    {
                      type: "Essential Cookies",
                      purpose: "Required for basic website functionality and security",
                      examples: "Session management, authentication, security protection"
                    },
                    {
                      type: "Analytical/Performance Cookies",
                      purpose: "Help us understand how visitors interact with our website",
                      examples: "Visitor counts, page views, traffic sources"
                    },
                    {
                      type: "Functionality Cookies",
                      purpose: "Enable enhanced functionality and personalization",
                      examples: "Language preferences, region selection"
                    },
                    {
                      type: "Targeting Cookies",
                      purpose: "Used to deliver relevant advertisements and track campaign performance",
                      examples: "Social media pixels, advertising network cookies"
                    }
                  ].map((cookie, index) => (
                    <div key={index} className="p-5 rounded-lg border border-gray-200">
                      <h4 className="font-semibold text-gray-800 mb-2">{cookie.type}</h4>
                      <p className="text-gray-600 mb-2"><strong>Purpose:</strong> {cookie.purpose}</p>
                      <p className="text-gray-600 text-sm"><strong>Examples:</strong> {cookie.examples}</p>
                    </div>
                  ))}
                </div>
                
                <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">Managing Your Cookie Preferences</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You can control and manage cookies in various ways. Please note that removing or blocking cookies
                  may impact your user experience and parts of our website may no longer be fully accessible.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {[
                    {
                      method: "Browser Settings",
                      description: "Most browsers allow you to manage cookie preferences through their settings"
                    },
                    {
                      method: "Opt-Out Tools",
                      description: "Industry programs like the Digital Advertising Alliance offer opt-out tools"
                    },
                    {
                      method: "Our Cookie Banner",
                      description: "Use our cookie consent banner to select your preferences"
                    },
                    {
                      method: "Device Settings",
                      description: "Mobile devices often have settings to limit ad tracking"
                    }
                  ].map((item, index) => (
                    <div key={index} className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-1">{item.method}</h4>
                      <p className="text-blue-700 text-sm">{item.description}</p>
                    </div>
                  ))}
                </div>
                
                <div className="bg-orange-50 rounded-lg p-5 border border-orange-200">
                  <div className="flex items-start space-x-3">
                    <InfoIcon className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    <p className="text-orange-700 text-sm">
                      We may update our use of cookies and tracking technologies from time to time. 
                      We will notify you of any material changes through our website or other communications.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
          <div 
  id="contact" 
  ref={el => registerRef('contact', el)}
  className="mb-16 scroll-mt-24 px-4 sm:px-6 lg:px-8"
>
  {/* Heading */}
  <div className="flex items-center space-x-4 mb-8">
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-3 shadow-lg">
      <Mail className="w-8 h-8 text-white" />
    </div>
    <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Contact Us</h2>
  </div>

  {/* Contact Section */}
  <div className="bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 rounded-2xl p-6 sm:p-8 text-white text-center">
    <p className="text-blue-100 mb-8 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
      If you have any questions, concerns, or requests regarding this Privacy Policy or our privacy practices, 
      please don't hesitate to contact our Data Protection Officer using the information below.
    </p>
    
    {/* Info Grid */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      {/* Left Column */}
      <div className="space-y-6">
        <div className="flex items-center p-4 bg-white/10 backdrop-blur-sm rounded-lg">
          <Mail className="w-6 h-6 text-blue-300 flex-shrink-0" />
          <div className="ml-4 text-left">
            <p className="font-medium">Email</p>
            <p className="text-blue-200 break-words">support@amberwebsolution.com</p>
          </div>
        </div>
        
        <div className="flex items-center p-4 bg-white/10 backdrop-blur-sm rounded-lg">
          <Phone className="w-6 h-6 text-blue-300 flex-shrink-0" />
          <div className="ml-4 text-left">
            <p className="font-medium">Phone</p>
            <p className="text-blue-200">+91-9355544035</p>
          </div>
        </div>
        
        <div className="flex items-start p-4 bg-white/10 backdrop-blur-sm rounded-lg">
          <MapPin className="w-6 h-6 text-blue-300 mt-1 flex-shrink-0" />
          <div className="ml-4 text-left">
            <p className="font-medium">Address</p>
            <p className="text-blue-200 leading-relaxed">
             Unit No-1107, TOWER-C, Noida One, Rasoolpur Nawada, Industrial Area, Sector 62, Noida, Uttar Pradesh 201309
            </p>
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-left">
        <h3 className="text-lg sm:text-xl font-semibold mb-4">Data Protection Officer</h3>
        <p className="text-blue-100 mb-4 text-sm sm:text-base">
          Our Data Protection Officer oversees our privacy program and ensures compliance with 
          data protection laws. You can contact them directly with any privacy-related concerns.
        </p>
        <div className="space-y-1">
          {/* <p className="font-medium">Sarah Johnson</p> */}
          <p className="text-blue-200 break-words">support@amberwebsolution.com</p>
          <p className="text-blue-200">+91-9355544035</p>
        </div>
      </div>
    </div>

    {/* Response Time */}
    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-left">
      <h3 className="text-lg sm:text-xl font-semibold mb-4">Response Time</h3>
      <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
        We strive to respond to all legitimate requests within 30 days. Occasionally, it may take 
        longer if your request is particularly complex or you have made several requests. In this case, 
        we will notify you and keep you updated.
      </p>
    </div>
  </div>
</div>


          </div>
        </div>
      </section>
    </div>
  );
};

// Helper components for icons not in lucide-react
const InfoIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const UserIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const CpuIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
  </svg>
);

const Edit = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

const Trash2 = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const Pause = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const Download = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

const Slash = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const X = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const AlertCircle = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default PrivacyPolicy;