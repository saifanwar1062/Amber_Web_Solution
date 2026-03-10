import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Facebook, Instagram, Linkedin, ChevronDown, Menu, X } from 'lucide-react';
import logo_pic from './assets/amberfinal1.png'; // Update with your actual logo path

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isTabletView, setIsTabletView] = useState(false);
  const timeoutRef = useRef(null);

  // Check if we're in tablet view
  useEffect(() => {
    const checkScreenSize = () => {
      setIsTabletView(window.innerWidth >= 768 && window.innerWidth < 1024);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMouseEnter = (dropdown) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setOpenDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    // For tablet view, keep dropdown open longer when clicked
    const delay = isTabletView && openDropdown ? 2000 : 300;
    
    timeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, delay);
  };

  const toggleDropdown = (dropdown) => {
    if (openDropdown === dropdown) {
      setOpenDropdown(null);
    } else {
      setOpenDropdown(dropdown);
      // For tablet view, set a timeout to close the dropdown after 3 seconds
      if (isTabletView) {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => {
          setOpenDropdown(null);
        }, 3000);
      }
    }
  };

  // Close mobile menu when clicking on a link
  const closeMobileMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  // Clean up timeout on component unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="w-full sticky top-0 z-50 shadow-lg">
      {/* Main Navigation */}
      <nav className="bg-gradient-to-r from-white via-white to-blue-400 text-gray-800 shadow-lg border-b border-blue-200">
        <div className="w-full px-2 sm:px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="flex justify-between items-center h-12 xs:h-14 sm:h-16 md:h-18 lg:h-20 xl:h-22">
            {/* Logo */}
            <Link to ="/" className="flex items-center justify-center">
              <img 
                src={logo_pic} 
                alt="Amber Web Solution Digital Marketing Logo" 
                className="max-w-[80px] sm:max-w-[100px] md:max-w-[120px] lg:max-w-[140px] xl:max-w-[150px] 2xl:max-w-[160px] w-auto h-auto object-contain" 
              />
            </Link>

            {/* Desktop/Tablet Menu */}
            <div className="hidden md:flex items-center space-x-3 lg:space-x-4 xl:space-x-6 2xl:space-x-8">
              <Link to="/" className="hover:text-blue-700 transition-colors duration-300 font-semibold text-gray-700 text-xs lg:text-sm xl:text-base whitespace-nowrap">Home</Link>
              <Link to="/Aboutus" className="hover:text-blue-700 transition-colors duration-300 font-semibold text-gray-700 text-xs lg:text-sm xl:text-base whitespace-nowrap">About</Link>
              
              {/* Services Dropdown - Enhanced */}
              <div 
                className="relative group"
                onMouseEnter={() => !isTabletView && handleMouseEnter('services')}
                onMouseLeave={!isTabletView ? handleMouseLeave : undefined}
              >
                <button 
                  className="flex items-center space-x-1 hover:text-black transition-colors duration-300 font-semibold text-black text-xs lg:text-sm xl:text-base whitespace-nowrap"
                  onClick={() => isTabletView && toggleDropdown('services')}
                >
                  <span>Services</span>
                  <ChevronDown className={`w-4 h-4 transform transition-transform duration-300 ${openDropdown === 'services' ? 'rotate-180' : ''}`} />
                </button>
                {openDropdown === 'services' && (
                  <div 
                    className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-80 lg:w-96 xl:w-[28rem] bg-white text-blue-700 rounded-xl shadow-2xl z-50 border border-blue-100 backdrop-blur-sm overflow-hidden"
                    onMouseEnter={!isTabletView ? () => handleMouseEnter('services') : undefined}
                    onMouseLeave={!isTabletView ? handleMouseLeave : undefined}
                  >
                    
                    {/* Enhanced Grid Layout for Desktop */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                      
                      {/* IT Services Section */}
                      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 lg:p-5">
                        <div className="mb-3 pb-2 border-b border-blue-200">
                          <h3 className="font-bold text-blue-600 text-sm lg:text-base text-center">
                            IT Services
                          </h3>
                        </div>
                        <div className="space-y-1">
                          <Link 
                            to="/Customwebsite" 
                            className="block px-3 py-2 hover:bg-blue-100 hover:text-blue-800 text-xs lg:text-sm font-medium transition-all duration-300 rounded-lg text-gray-700 hover:shadow-sm transform hover:translate-x-1"
                            onClick={closeMobileMenu}
                          >
                            Custom Website Development
                          </Link>
                          <Link 
                            to="/Ecommercesolution" 
                            className="block px-3 py-2 hover:bg-blue-100 hover:text-blue-800 text-xs lg:text-sm font-medium transition-all duration-300 rounded-lg text-gray-700 hover:shadow-sm transform hover:translate-x-1"
                            onClick={closeMobileMenu}
                          >
                            E-commerce Solutions
                          </Link>
                          <Link 
                            to="/Mobileappdevelopment" 
                            className="block px-3 py-2 hover:bg-blue-100 hover:text-blue-800 text-xs lg:text-sm font-medium transition-all duration-300 rounded-lg text-gray-700 hover:shadow-sm transform hover:translate-x-1"
                            onClick={closeMobileMenu}
                          >
                            Mobile App Development
                          </Link>
                          <Link 
                            to="/Erpcrmsolution" 
                            className="block px-3 py-2 hover:bg-blue-100 hover:text-blue-800 text-xs lg:text-sm font-medium transition-all duration-300 rounded-lg text-gray-700 hover:shadow-sm transform hover:translate-x-1"
                            onClick={closeMobileMenu}
                          >
                            ERP/CRM Solutions
                          </Link>
                          <Link 
                            to="/Cloudservicesmaintenance" 
                            className="block px-3 py-2 hover:bg-blue-100 hover:text-blue-800 text-xs lg:text-sm font-medium transition-all duration-300 rounded-lg text-gray-700 hover:shadow-sm transform hover:translate-x-1"
                            onClick={closeMobileMenu}
                          >
                            Cloud Services & Maintenance
                          </Link>
                          
                        </div>
                      </div>
                      
                      {/* Digital Marketing Section */}
                      <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 lg:p-5">
                        <div className="mb-3 pb-2 border-b border-green-200">
                          <h3 className="font-bold text-blue-600 text-sm lg:text-base text-center">
                            Digital Marketing
                          </h3>
                        </div>
                        <div className="space-y-1">
                          <Link 
                            to="/SocialMediaMarketing" 
                            className="block px-3 py-2 hover:bg-green-100 hover:text-green-800 text-xs lg:text-sm font-medium transition-all duration-300 rounded-lg text-gray-700 hover:shadow-sm transform hover:translate-x-1"
                            onClick={closeMobileMenu}
                          >
                            Social Media Marketing
                          </Link>
                          <Link 
                            to="/SEO" 
                            className="block px-3 py-2 hover:bg-green-100 hover:text-green-800 text-xs lg:text-sm font-medium transition-all duration-300 rounded-lg text-gray-700 hover:shadow-sm transform hover:translate-x-1"
                            onClick={closeMobileMenu}
                          >
                            SEO & Local SEO
                          </Link>
                          <Link 
                            to="/GoogleMetaAds" 
                            className="block px-3 py-2 hover:bg-green-100 hover:text-green-800 text-xs lg:text-sm font-medium transition-all duration-300 rounded-lg text-gray-700 hover:shadow-sm transform hover:translate-x-1"
                            onClick={closeMobileMenu}
                          >
                            Google & Meta Ads
                          </Link>
                          <Link 
                            to="/Emailmarketing" 
                            className="block px-3 py-2 hover:bg-green-100 hover:text-green-800 text-xs lg:text-sm font-medium transition-all duration-300 rounded-lg text-gray-700 hover:shadow-sm transform hover:translate-x-1"
                            onClick={closeMobileMenu}
                          >
                            Email Marketing
                          </Link>
                          <Link 
                            to="/Brandingandgraphic" 
                            className="block px-3 py-2 hover:bg-green-100 hover:text-green-800 text-xs lg:text-sm font-medium transition-all duration-300 rounded-lg text-gray-700 hover:shadow-sm transform hover:translate-x-1"
                            onClick={closeMobileMenu}
                          >
                            Branding & Graphic Design
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <Link to="/Casestudy" className="hover:text-blue-700 transition-colors duration-300 font-semibold text-gray-700 text-xs lg:text-sm xl:text-base whitespace-nowrap">Case Study</Link>
              <Link to="/Portfolio" className="hover:text-blue-600 transition-colors duration-300 font-semibold text-gray-700 text-xs lg:text-sm xl:text-base whitespace-nowrap">Portfolio</Link>
              <Link to="/Blog" className="hover:text-blue-600 transition-colors duration-300 font-semibold text-gray-700 text-xs lg:text-sm xl:text-base whitespace-nowrap">Blog</Link>
              <Link to="/Contact" className="hover:text-blue-600 transition-colors duration-300 font-semibold text-gray-700 text-xs lg:text-sm xl:text-base whitespace-nowrap">Contact</Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex-shrink-0">
              <button onClick={toggleMenu} className="text-gray-800 hover:text-blue-600 transition-colors duration-300 p-1">
                {isMenuOpen ? <X size={20} className="xs:w-6 xs:h-6" /> : <Menu size={20} className="xs:w-6 xs:h-6" />}
              </button>
            </div>
          </div>

          {/* Enhanced Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-blue-200 bg-gradient-to-b from-blue-50 to-white shadow-inner">
              <div className="py-3 max-h-[calc(100vh-80px)] overflow-y-auto px-2">
                <Link 
                  to="/" 
                  onClick={closeMobileMenu}
                  className="block px-4 py-3 hover:bg-blue-100 text-gray-700 hover:text-blue-700 font-medium text-center transition-all duration-300 mx-2 rounded-lg text-sm mb-1"
                >
                  Home
                </Link>
                <Link 
                  to="/Aboutus" 
                  onClick={closeMobileMenu}
                  className="block px-4 py-3 hover:bg-blue-100 text-gray-700 hover:text-blue-700 font-medium text-center transition-all duration-300 mx-2 rounded-lg text-sm mb-1"
                >
                  About
                </Link>
                
                {/* Enhanced Services Mobile Dropdown */}
                <div className="mx-2 mb-1">
                  <button 
                    onClick={() => toggleDropdown('services-mobile')}
                    className="w-full px-4 py-3 hover:bg-blue-100 text-blue-600 hover:text-blue-700 font-medium text-center flex items-center justify-center transition-all duration-300 rounded-lg text-sm"
                  >
                    <span>Services</span>
                    <ChevronDown className={`ml-2 w-4 h-4 transform transition-transform duration-300 ${openDropdown === 'services-mobile' ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {openDropdown === 'services-mobile' && (
                    <div className="bg-white rounded-xl mt-2 border border-blue-200 shadow-lg overflow-hidden">
                      {/* IT Services Mobile Section */}
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50">
                        <div className="px-4 py-3 font-bold text-blue-700 text-center border-b border-blue-200 flex items-center justify-center">
                          <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                          IT Services
                        </div>
                        <div className="py-2">
                          <Link 
                            to="/Customwebsite" 
                            onClick={closeMobileMenu} 
                            className="block px-6 py-3 hover:bg-blue-100 text-blue-600 hover:text-blue-800 text-sm text-center transition-all duration-300 font-medium"
                          >
                            Custom Website Development
                          </Link>
                          <Link 
                            to="/Ecommercesolution" 
                            onClick={closeMobileMenu} 
                            className="block px-6 py-3 hover:bg-blue-100 text-gray-700 hover:text-blue-800 text-sm text-center transition-all duration-300 font-medium"
                          >
                            E-commerce Solutions
                          </Link>
                          <Link 
                            to="/Mobileappdevelopment" 
                            onClick={closeMobileMenu} 
                            className="block px-6 py-3 hover:bg-blue-100 text-gray-700 hover:text-blue-800 text-sm text-center transition-all duration-300 font-medium"
                          >
                            Mobile App Development
                          </Link>
                          <Link 
                            to="/Erpcrmsolution" 
                            onClick={closeMobileMenu} 
                            className="block px-6 py-3 hover:bg-blue-100 text-gray-700 hover:text-blue-800 text-sm text-center transition-all duration-300 font-medium"
                          >
                            ERP/CRM Solutions
                          </Link>
                          <Link 
                            to="/Cloudservicesmaintenance" 
                            onClick={closeMobileMenu} 
                            className="block px-6 py-3 hover:bg-blue-100 text-gray-700 hover:text-blue-800 text-sm text-center transition-all duration-300 font-medium"
                          >
                            Cloud Services & Maintenance
                          </Link>
                          
                        </div>
                      </div>
                      
                      {/* Digital Marketing Mobile Section */}
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50">
                        <div className="px-4 py-3 font-bold text-green-700 text-center border-b border-green-200 flex items-center justify-center">
                          <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
                          Digital Marketing
                        </div>
                        <div className="py-2">
                          <Link 
                            to="/SocialMediaMarketing" 
                            onClick={closeMobileMenu} 
                            className="block px-6 py-3 hover:bg-green-100 text-gray-700 hover:text-green-800 text-sm text-center transition-all duration-300 font-medium"
                          >
                            Social Media Marketing
                          </Link>
                          <Link 
                            to="/SEO" 
                            onClick={closeMobileMenu} 
                            className="block px-6 py-3 hover:bg-green-100 text-gray-700 hover:text-green-800 text-sm text-center transition-all duration-300 font-medium"
                          >
                            SEO & Local SEO
                          </Link>
                          <Link 
                            to="/GoogleMetaAds" 
                            onClick={closeMobileMenu} 
                            className="block px-6 py-3 hover:bg-green-100 text-gray-700 hover:text-green-800 text-sm text-center transition-all duration-300 font-medium"
                          >
                            Google & Meta Ads
                          </Link>
                          <Link 
                            to="/Emailmarketing" 
                            onClick={closeMobileMenu} 
                            className="block px-6 py-3 hover:bg-green-100 text-gray-700 hover:text-green-800 text-sm text-center transition-all duration-300 font-medium"
                          >
                            Email Marketing
                          </Link>
                          <Link 
                            to="/Brandingandgraphic" 
                            onClick={closeMobileMenu} 
                            className="block px-6 py-3 hover:bg-green-100 text-gray-700 hover:text-green-800 text-sm text-center transition-all duration-300 font-medium"
                          >
                            Branding & Graphic Design
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <Link 
                  to="/Casestudy" 
                  onClick={closeMobileMenu} 
                  className="block px-4 py-3 hover:bg-blue-100 text-gray-700 hover:text-blue-700 font-medium text-center transition-all duration-300 mx-2 rounded-lg text-sm mb-1"
                >
                  Case Study
                </Link>

                <Link 
                  to="/Portfolio" 
                  onClick={closeMobileMenu} 
                  className="block px-4 py-3 hover:bg-blue-100 text-gray-700 hover:text-blue-700 font-medium text-center transition-all duration-300 mx-2 rounded-lg text-sm mb-1"
                >
                  Portfolio
                </Link>
                <Link 
                  to="/Blog" 
                  onClick={closeMobileMenu} 
                  className="block px-4 py-3 hover:bg-blue-100 text-gray-700 hover:text-blue-700 font-medium text-center transition-all duration-300 mx-2 rounded-lg text-sm mb-1"
                >
                  Blog
                </Link>
                <Link 
                  to="/Contact" 
                  onClick={closeMobileMenu} 
                  className="block px-4 py-3 hover:bg-blue-100 text-gray-700 hover:text-blue-700 font-medium text-center transition-all duration-300 mx-2 rounded-lg text-sm mb-1"
                >
                  Contact
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
} 