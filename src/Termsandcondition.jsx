import React, { useState, useEffect } from 'react';
import {
  Shield, FileText, Users, Scale, Lock, AlertCircle,
  CheckCircle, ArrowRight, Globe, Clock, Mail,
  ChevronDown, ChevronUp, BookOpen, Heart, Zap,
  Target, BarChart3, Palette, Code, Smartphone,
  Award, TrendingUp, Eye, Calendar, Phone, X,
  Search, ArrowUp, MessageCircle, HelpCircle, Menu
} from 'lucide-react';
import Terms_pic from "./assets/Termsandcondition.png"
import Quickenquiry from './Quickenquiry';

const Termsandcondition = () => {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [expandedSections, setExpandedSections] = useState({});
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setShowScrollTop(window.scrollY > 500);



      // Update active section based on scroll position
      const sections = document.querySelectorAll('section[id]');
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollY]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const termsData = [
    {
      id: 'acceptance',
      title: 'Acceptance of Terms',
      icon: CheckCircle,
      content: 'By accessing and using Amber Web Solution Digital Marketing services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.',
      details: 'Your continued use of our services constitutes acceptance of any modifications to these terms. We reserve the right to update these terms periodically, and it is your responsibility to review them regularly.'
    },
    {
      id: 'services',
      title: 'Description of Services',
      icon: Globe,
      content: 'Amber Web Solution Digital Marketing provides comprehensive digital marketing solutions including but not limited to SEO, social media marketing, content creation, PPC advertising, web development, and digital strategy consulting.',
      details: 'Our services may include analytics reporting, competitor analysis, audience research, campaign management, and performance tracking. Specific deliverables will be outlined in individual service agreements.'
    },
    {
      id: 'privacy',
      title: 'Privacy Policy',
      icon: Lock,
      content: 'Your privacy is important to us. We collect and use information in accordance with our Privacy Policy. By using our services, you consent to the collection and use of information as outlined in our privacy policy.',
      details: 'We implement industry-standard security measures to protect your data. For detailed information about data collection, storage, and usage, please refer to our complete Privacy Policy document available on our website.'
    },
    {
      id: 'payment',
      title: 'Payment Terms',
      icon: Scale,
      content: 'Payment terms are agreed upon in individual service contracts. All payments must be made according to the agreed schedule. Late payments may result in service suspension and additional fees.',
      details: 'Invoices are typically issued monthly or as per the contract agreement. Payments are due within 15 days of invoice date. A late fee of 1.5% per month may be applied to overdue balances. We accept various payment methods including bank transfer, credit card, and digital payment platforms.'
    },
    {
      id: 'intellectual',
      title: 'Intellectual Property',
      icon: Shield,
      content: 'All content, designs, strategies, and materials created by Amber Web Solution Digital Marketing remain our intellectual property unless explicitly transferred to the client through written agreement.',
      details: 'Upon full payment, clients receive usage rights to the final deliverables. Source files and proprietary methodologies remain the property of Amber Web Solution Digital Marketing. Any third-party assets used in projects may be subject to their own licensing terms.'
    },
    {
      id: 'limitation',
      title: 'Limitation of Liability',
      icon: AlertCircle,
      content: 'Amber Web Solution Digital Marketing shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services.',
      details: 'Our total liability for any claim related to our services shall not exceed the amount paid by you for the specific service giving rise to the claim. This limitation applies regardless of the form of action (contract, warranty, tort, negligence, or otherwise).'
    }
  ];

  const servicesData = [
    { icon: Target, title: 'SEO Optimization', description: 'Improve your search engine rankings and organic traffic' },
    { icon: BarChart3, title: 'Analytics & Reporting', description: 'Data-driven insights to measure campaign performance' },
    { icon: Palette, title: 'Content Creation', description: 'Engaging content that resonates with your audience' },
    { icon: Code, title: 'Web Development', description: 'Responsive, user-friendly websites that convert' },
    { icon: Smartphone, title: 'Social Media Management', description: 'Build your brand across social platforms' },
    { icon: TrendingUp, title: 'PPC Advertising', description: 'Targeted ads that deliver measurable ROI' },
  ];

  const filteredTerms = termsData.filter(term =>
    term.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    term.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    term.details.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white font-sans">

      {/* Hero Section */}
      <div className="relative text-white overflow-hidden flex items-center justify-center min-h-[400px] md:min-h-[560px] px-4 sm:px-6 lg:px-8">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${Terms_pic})` }}
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white max-w-3xl sm:max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-snug sm:leading-tight">
            Terms &{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-purple-300">
              Conditions
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-10 text-blue-100 mx-auto leading-relaxed font-semibold px-2">
            Professional Digital Marketing Solutions with Clear, Transparent Terms to
            Protect Both Parties
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <button
              onClick={() => scrollToSection("terms-content")}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg sm:rounded-xl font-semibold text-white transform transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-2 shadow-lg text-sm sm:text-base"
            >
              Read Terms <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              onClick={() => setIsPopupOpen(true)}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-transparent border-2 border-white/30 rounded-lg sm:rounded-xl font-semibold text-white transform transition-all duration-300 hover:bg-white/10 hover:border-white/60 backdrop-blur-sm text-sm sm:text-base"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>




      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200 rounded-full -translate-y-32 translate-x-32 opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-200 rounded-full translate-y-32 -translate-x-32 opacity-20"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                About Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Terms & Conditions</span>
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto flex justify-center">
                Understanding the foundation of our professional relationship
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-lg flex-shrink-0">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Client-Focused Approach</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Our terms are designed to protect both parties while ensuring transparency and fairness in all our digital marketing partnerships. We believe in building long-term relationships based on trust and mutual success.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-lg flex-shrink-0">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Data Protection</h3>
                    <p className="text-gray-600 leading-relaxed">
                      We prioritize the security and privacy of your business information with industry-leading protection standards. Our systems are regularly audited and updated to meet evolving security requirements.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-lg flex-shrink-0">
                    <Scale className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Fair & Transparent</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Clear terms with no hidden clauses, ensuring you understand exactly what to expect from our services. We're committed to ethical business practices and complete transparency in all our dealings.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100 transform transition-all duration-300 hover:-translate-y-1">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">About Amber Web Solution Digital Marketing</h3>
                <div className="space-y-4">
                  <p className="text-gray-600 leading-relaxed">
                    Amber Web Solution Digital Marketing is a leading  committed to delivering exceptional results for businesses of all sizes. Founded in 2015, we specialize in comprehensive digital solutions that drive growth, enhance online presence, and maximize ROI.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Our team of experts combines creativity with data-driven strategies to create customized marketing campaigns that resonate with your target audience and achieve measurable success. We stay at the forefront of industry trends to ensure our clients always have a competitive edge.
                  </p>
                  <div className="flex items-center gap-4 mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700">Contact us for personalized solutions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Terms Content Section */}
      <section id="terms-content" className="py-20 bg-gray-50/50 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Terms & <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Conditions</span>
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto flex justify-center">
                Please read these terms carefully before using our services
              </p>
              <div className="flex items-center justify-center gap-2 mt-4 text-gray-600">
                <Clock className="w-5 h-5" />
                <span>Last updated: {new Date().toLocaleDateString()}</span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="bg-white rounded-xl p-4 mb-8 shadow-sm border border-gray-200 flex items-center">
              <Search className="w-5 h-5 text-gray-400 mr-3" />
              <input
                type="text"
                placeholder="Search terms and conditions..."
                className="w-full outline-none text-gray-700 placeholder-gray-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm('')} className="ml-2 text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Quick Navigation */}
            <div className="bg-white rounded-2xl p-6 mb-12 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Quick Navigation</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {termsData.map((term) => {
                  const IconComponent = term.icon;
                  return (
                    <button
                      key={term.id}
                      onClick={() => scrollToSection(term.id)}
                      className={`p-3 rounded-lg border transition-all duration-300 flex items-center gap-3 text-sm ${activeSection === term.id
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-blue-300 hover:bg-blue-50/50'
                        }`}
                    >
                      <IconComponent className="w-4 h-4" />
                      <span className="font-medium text-left">{term.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Terms Cards */}
            <div className="space-y-6">
              {filteredTerms.map((term, index) => {
                const IconComponent = term.icon;
                const isExpanded = expandedSections[term.id];

                return (
                  <div
                    key={term.id}
                    id={term.id}
                    className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transform transition-all duration-300 hover:shadow-md"
                  >
                    <div
                      className="bg-gradient-to-r from-blue-600 to-purple-600 p-5 cursor-pointer"
                      onClick={() => toggleSection(term.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="bg-white/20 p-2 rounded-lg">
                            <IconComponent className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-white">{index + 1}. {term.title}</h3>
                          </div>
                        </div>
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-white" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-white" />
                        )}
                      </div>
                    </div>

                    <div className={`overflow-hidden transition-all duration-500 ${isExpanded ? 'max-h-96' : 'max-h-32'}`}>
                      <div className="p-6">
                        <p className="text-gray-700 leading-relaxed mb-4">
                          {term.content}
                        </p>

                        {isExpanded && (
                          <div className="mt-6 pt-6 border-t border-gray-100">
                            <p className="text-gray-600 leading-relaxed">
                              {term.details}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Additional Terms */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-5">
                  <div className="flex items-center gap-4">
                    <div className="bg-white/20 p-2 rounded-lg">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">7. Additional Provisions</h3>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-gray-800 mb-3">Termination</h4>
                    <p className="text-gray-700 leading-relaxed">
                      Either party may terminate services with 30 days written notice. Upon termination, all outstanding payments become due immediately. Clients will receive all completed work up to the termination date, and any prepaid amounts for services not yet rendered will be refunded on a pro-rata basis.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-800 mb-3">Modifications</h4>
                    <p className="text-gray-700 leading-relaxed">
                      Amber Web Solution Digital Marketing reserves the right to modify these terms at any time. Changes will be communicated via email or website notification at least 15 days before they take effect. Continued use of our services after changes constitutes acceptance of the modified terms.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-800 mb-3">Governing Law</h4>
                    <p className="text-gray-700 leading-relaxed">
                      These terms shall be governed by and construed in accordance with the laws of the jurisdiction where Amber Web Solution Digital Marketing is headquartered. Any disputes shall be resolved through professional arbitration in accordance with the rules of the American Arbitration Association. The prevailing party in any dispute shall be entitled to recover reasonable attorney's fees and costs.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-800 mb-3">Force Majeure</h4>
                    <p className="text-gray-700 leading-relaxed">
                      Neither party shall be liable for any failure or delay in performance under these Terms due to circumstances beyond its reasonable control, including but not limited to acts of God, war, terrorism, riots, embargoes, acts of civil or military authorities, fire, floods, accidents, strikes, shortages of transportation facilities, fuel, energy, labor or materials.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Agreement Section */}
            <div className="mt-16 bg-white rounded-xl shadow-sm p-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Agreement</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                By using our services, you acknowledge that you have read these terms and conditions, understand them, and agree to be bound by them. You also agree to comply with all applicable laws and regulations regarding your use of our services.
              </p>
              <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
                <h4 className="text-lg font-semibold text-blue-900 mb-3">Important Notice:</h4>
                <p className="text-blue-800">
                  These terms and conditions constitute the entire agreement between you and Amber Web Solution Digital Marketing regarding the use of our services and supersede all prior agreements and understandings, whether written or oral.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 relative overflow-hidden"
      >
        {/* Decorative Circles */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-white rounded-full -translate-x-20 -translate-y-20 sm:-translate-x-28 sm:-translate-y-28"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-white rounded-full translate-x-20 translate-y-20 sm:translate-x-28 sm:translate-y-28"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            {/* Title */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Have Questions About Our Terms?
            </h2>
            <p className="text-base sm:text-lg md:text-xl mb-8 sm:mb-10 text-blue-100 max-w-2xl mx-auto">
              Our team is here to help clarify any concerns you may have about our terms or services
            </p>

            {/* Contact Cards */}
            <div className="grid md:grid-cols-2 gap-4 sm:gap-6 text-left mb-8 sm:mb-12">
              {/* Email */}
              <div className="bg-white/10 p-4 sm:p-6 rounded-lg sm:rounded-xl backdrop-blur-sm hover:bg-white/15 transition-all duration-300 border border-white/10">
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div className="bg-white/20 p-2 sm:p-3 rounded-lg">
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold">Email Us</h3>
                </div>
                <p className="text-white/90 text-sm sm:text-base">support@amberwebsolution.com</p>
             
              </div>

              {/* Phone */}
              <div className="bg-white/10 p-4 sm:p-6 rounded-lg sm:rounded-xl backdrop-blur-sm hover:bg-white/15 transition-all duration-300 border border-white/10">
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div className="bg-white/20 p-2 sm:p-3 rounded-lg">
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold">Call Us</h3>
                </div>
                <p className="text-white/90 text-sm sm:text-base">+91-9355544035</p>
             
              </div>
            </div>

            {/* Button */}
            <a href='tel:+919355544035' className=" w-50 py-3 bg-white text-blue-900 rounded-lg sm:rounded-xl font-semibold transform transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 mx-auto shadow-md text-sm sm:text-base">
              <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
              <p className='text-center'>Contact Our Team</p>
            </a>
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

export default Termsandcondition;