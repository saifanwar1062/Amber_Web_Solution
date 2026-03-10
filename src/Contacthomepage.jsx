import React, { useState } from 'react';
import { MessageSquare, AlertCircle, ArrowRight, CheckCircle, ChevronDown, Search } from 'lucide-react';

const Contacthomepage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+1',
    phone: '',
    services: [],
    message: '',
    isNotRobot: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isServiceDropdownOpen, setIsServiceDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Service options
  const serviceOptions = [
    { value: 'digital-marketing', label: 'Digital Marketing' },
    { value: 'seo-local-seo', label: 'SEO & Local SEO' },
    { value: 'google-&-meta-ads', label: 'Google & Meta Ads' },
    { value: 'social-media-marketing', label: 'Social Media Marketing' },
    { value: 'email-marketing', label: 'Email Marketing' },
    { value: 'branding-graphic-design', label: 'Branding & Graphic Design' },
    { value: 'custom-website-development', label: 'Custom Website Development' },
    { value: 'e-commerce-solution', label: 'E-Commerce Solution' },
    { value: 'mobile-app-development', label: 'Mobile App Development' },
    { value: 'erp/crm-solution', label: 'ERP/CRM Solution' },
    { value: 'cloud-services-&-maintenance', label: 'Cloud Services & Maintenance' }
  ];

  // Country codes data
  const countries = [
    { code: '+1', country: 'US', name: 'United States', flag: '🇺🇸' },
    { code: '+1', country: 'CA', name: 'Canada', flag: '🇨🇦' },
    { code: '+44', country: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
    { code: '+33', country: 'FR', name: 'France', flag: '🇫🇷' },
    { code: '+49', country: 'DE', name: 'Germany', flag: '🇩🇪' },
    { code: '+39', country: 'IT', name: 'Italy', flag: '🇮🇹' },
    { code: '+34', country: 'ES', name: 'Spain', flag: '🇪🇸' },
    { code: '+31', country: 'NL', name: 'Netherlands', flag: '🇳🇱' },
    { code: '+91', country: 'IN', name: 'India', flag: '🇮🇳' },
    { code: '+86', country: 'CN', name: 'China', flag: '🇨🇳' },
    { code: '+81', country: 'JP', name: 'Japan', flag: '🇯🇵' },
    { code: '+82', country: 'KR', name: 'South Korea', flag: '🇰🇷' },
    { code: '+65', country: 'SG', name: 'Singapore', flag: '🇸🇬' },
    { code: '+61', country: 'AU', name: 'Australia', flag: '🇦🇺' },
    { code: '+55', country: 'BR', name: 'Brazil', flag: '🇧🇷' },
    { code: '+52', country: 'MX', name: 'Mexico', flag: '🇲🇽' },
    { code: '+971', country: 'AE', name: 'UAE', flag: '🇦🇪' },
    { code: '+966', country: 'SA', name: 'Saudi Arabia', flag: '🇸🇦' },
    { code: '+90', country: 'TR', name: 'Turkey', flag: '🇹🇷' },
    { code: '+7', country: 'RU', name: 'Russia', flag: '🇷🇺' },
    { code: '+20', country: 'EG', name: 'Egypt', flag: '🇪🇬' },
    { code: '+27', country: 'ZA', name: 'South Africa', flag: '🇿🇦' },
    { code: '+234', country: 'NG', name: 'Nigeria', flag: '🇳🇬' },
    { code: '+254', country: 'KE', name: 'Kenya', flag: '🇰🇪' },
    { code: '+60', country: 'MY', name: 'Malaysia', flag: '🇲🇾' },
    { code: '+66', country: 'TH', name: 'Thailand', flag: '🇹🇭' },
    { code: '+84', country: 'VN', name: 'Vietnam', flag: '🇻🇳' },
    { code: '+63', country: 'PH', name: 'Philippines', flag: '🇵🇭' },
    { code: '+62', country: 'ID', name: 'Indonesia', flag: '🇮🇩' }
  ];

  const selectedCountry = countries.find(c => c.code === formData.countryCode) || countries[0];

  const filteredCountries = countries.filter(country => 
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.code.includes(searchTerm) ||
    country.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear errors when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    // Allow only letters, spaces, hyphens, apostrophes, and dots (for names like O'Connor, Jean-Claude, Jr.)
    const nameRegex = /^[a-zA-Z\s\-'.]*$/;
    
    if (nameRegex.test(value) || value === '') {
      setFormData(prev => ({ ...prev, name: value }));
      
      // Clear error when user starts typing valid characters
      if (errors.name && value.length > 0) {
        setErrors(prev => ({ ...prev, name: '' }));
      }
    }
  };

  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/[^\d]/g, ''); // Only digits

    // Ensure the first digit is 6,7,8, or 9
    if (value.length > 0 && !/^[6-9]/.test(value)) {
      value = ''; // Clear if invalid start
    }

    setFormData(prev => ({ ...prev, phone: value }));

    // Clear error if valid input exists
    if (errors.phone && value.length > 0) {
      setErrors(prev => ({ ...prev, phone: '' }));
    }
  };

  const handleServiceChange = (serviceValue) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(serviceValue)
        ? prev.services.filter(s => s !== serviceValue)
        : [...prev.services, serviceValue]
    }));

    // Clear error when user selects a service
    if (errors.services) {
      setErrors(prev => ({ ...prev, services: '' }));
    }
  };

  const handleCountrySelect = (country) => {
    setFormData(prev => ({ ...prev, countryCode: country.code }));
    setIsDropdownOpen(false);
    setSearchTerm('');
    if (errors.phone) {
      setErrors(prev => ({ ...prev, phone: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Enhanced name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    } else if (formData.name.trim().length > 50) {
      newErrors.name = 'Name must be less than 50 characters';
    } else if (!/^[a-zA-Z\s\-'.]+$/.test(formData.name.trim())) {
      newErrors.name = 'Name can only contain letters, spaces, hyphens, apostrophes, and periods';
    } else if (!/[a-zA-Z]/.test(formData.name.trim())) {
      newErrors.name = 'Name must contain at least one letter';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (formData.phone.length < 7) {
      newErrors.phone = 'Phone number is too short';
    }
    if (formData.services.length === 0) newErrors.services = 'Please select at least one service';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    if (!formData.isNotRobot) newErrors.isNotRobot = 'Please accept the terms';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Form submitted:', {
      ...formData,
      fullPhoneNumber: `${formData.countryCode} ${formData.phone}`
    });
    
    alert('Message sent successfully!');
    setIsSubmitting(false);
  };

  const getServiceDisplayText = () => {
    if (formData.services.length === 0) {
      return 'Select services';
    } else if (formData.services.length === 1) {
      const service = serviceOptions.find(s => s.value === formData.services[0]);
      return service ? service.label : 'Select services';
    } else {
      return `${formData.services.length} services selected`;
    }
  };

  return (
    <div className="order-1 lg:order-2 relative">
      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center space-x-3 mb-2">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Let's Connect</h3>
            </div>
            <p className="text-gray-600 text-sm">Quick response within 24 hours</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name & Email - Side by side on larger screens */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleNameChange}
                  className="w-full px-4 py-3 text-black border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm transition-all duration-200 hover:border-gray-400"
                  placeholder="Full name"
                  maxLength="50"
                />
                {errors.name && (
                  <div className="flex items-start mt-2 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4 mr-1 mt-0.5 flex-shrink-0" />
                    <span className="break-words">{errors.name}</span>
                  </div>
                )}
                {/* Real-time validation indicator */}
                {formData.name && !errors.name && formData.name.trim().length >= 2 && (
                  <div className="flex items-center mt-2 text-green-600 text-sm">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    <span>Valid name</span>
                  </div>
                )}
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 text-black border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm transition-all duration-200 hover:border-gray-400"
                  placeholder="Business Email address"
                />
                {errors.email && (
                  <div className="flex items-start mt-2 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4 mr-1 mt-0.5 flex-shrink-0" />
                    <span className="break-words">{errors.email}</span>
                  </div>
                )}
                {/* Email validation indicator */}
                {formData.email && !errors.email && /\S+@\S+\.\S+/.test(formData.email) && (
                  <div className="flex items-center mt-2 text-green-600 text-sm">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    <span>Valid email</span>
                  </div>
                )}
              </div>
            </div>

            {/* Phone & Service */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Enhanced Phone Input with Country Code */}
              <div className="relative">
                <div className="flex">
                  {/* Country Code Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="flex items-center px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-l-lg hover:bg-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 min-w-fit"
                    >
                      <span className="text-black text-lg mb-1 flex-shrink-0">
                        {selectedCountry.flag}
                      </span>
                      {/* Show code differently on screen sizes */}
                      <span className="text-sm font-medium text-black ml-1 hidden sm:inline">
                        {selectedCountry.code}
                      </span>
                      <span className="text-xs font-medium text-gray-700 ml-1 sm:hidden">
                        {selectedCountry.code}
                      </span>
                      <ChevronDown className="w-3 h-3 text-gray-500 ml-1 flex-shrink-0" />
                    </button>
                    {/* Country Dropdown Menu */}
                    {isDropdownOpen && (
                      <div className="absolute top-full left-0 z-50 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg w-72 max-h-60 overflow-hidden">
                        {/* Search Input */}
                        <div className="p-3 border-b border-gray-200">
                          <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                              type="text"
                              placeholder="Search countries..."
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-black"
                            />
                          </div>
                        </div>

                        {/* Country List */}
                        <div className="max-h-40 overflow-y-auto">
                          {filteredCountries.length > 0 ? (
                            filteredCountries.map((country, index) => (
                              <button
                                key={`${country.code}-${country.country}-${index}`}
                                type="button"
                                onClick={() => handleCountrySelect(country)}
                                className="w-full px-3 py-2 text-left hover:bg-gray-100 focus:bg-gray-100 flex items-center text-sm transition-colors duration-150 text-black"
                              >
                                <span className="text-base mr-3 flex-shrink-0">{country.flag}</span>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between">
                                    <span className="text-gray-900 truncate">{country.name}</span>
                                    <span className="text-gray-500 ml-2 flex-shrink-0">{country.code}</span>
                                  </div>
                                </div>
                              </button>
                            ))
                          ) : (
                            <div className="px-3 py-4 text-sm text-gray-500 text-center">
                              No countries found
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Phone Number Input */}
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    className="flex-1 px-4 py-3 text-black border border-l-0 border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm transition-all duration-200 hover:border-gray-400 min-w-0"
                    placeholder="Phone number"
                    maxLength="15"
                  />
                </div>

                {errors.phone && (
                  <div className="flex items-center mt-2 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
                    {errors.phone}
                  </div>
                )}
              </div>

              {/* Services Multi-Select Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsServiceDropdownOpen(!isServiceDropdownOpen)}
                  className="w-full px-4 py-3 text-left border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm transition-all duration-200 hover:border-gray-400 flex items-center justify-between bg-white"
                >
                  <span className={formData.services.length === 0 ? 'text-gray-500' : 'text-black'}>
                    {getServiceDisplayText()}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isServiceDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Service Dropdown Menu */}
                {isServiceDropdownOpen && (
                  <div className="absolute top-full left-0 z-50 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg w-full max-h-60 overflow-hidden">
                    <div className="max-h-60 overflow-y-auto">
                      {serviceOptions.map((service) => (
                        <label
                          key={service.value}
                          className="flex items-center px-3 py-2 hover:bg-gray-50 cursor-pointer text-sm transition-colors duration-150"
                        >
                          <input
                            type="checkbox"
                            checked={formData.services.includes(service.value)}
                            onChange={() => handleServiceChange(service.value)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mr-3"
                          />
                          <span className="text-black flex-1">{service.label}</span>
                          {formData.services.includes(service.value) && (
                            <CheckCircle className="w-4 h-4 text-blue-600 ml-2" />
                          )}
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {errors.services && (
                  <div className="flex items-center mt-2 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.services}
                  </div>
                )}
              </div>
            </div>

            {/* Selected Services Display */}
            {formData.services.length > 0 && (
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="text-sm font-medium text-blue-900 mb-2">Selected Services:</div>
                <div className="flex flex-wrap gap-2">
                  {formData.services.map((serviceValue) => {
                    const service = serviceOptions.find(s => s.value === serviceValue);
                    return (
                      <span
                        key={serviceValue}
                        className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {service?.label}
                        <button
                          type="button"
                          onClick={() => handleServiceChange(serviceValue)}
                          className="ml-1 text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Message Field */}
            <div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows="4"
                className="w-full px-4 py-3 text-black border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm resize-none transition-all duration-200 hover:border-gray-400"
                placeholder="Tell us about your project..."
              />
              {errors.message && (
                <div className="flex items-center mt-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.message}
                </div>
              )}
            </div>

            {/* Checkbox */}
            <div>
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="isNotRobot"
                  checked={formData.isNotRobot}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-1"
                />
                <span className="text-gray-700 text-sm leading-relaxed text-center">
                  I agree to receive communications and understand that my information will be handled according to the privacy policy. 
                </span>
              </label>
              {errors.isNotRobot && (
                <div className="flex items-center mt-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.isNotRobot}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`cursor-pointer w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl text-sm flex items-center justify-center space-x-2 group ${isSubmitting ? 'opacity-75 cursor-not-allowed' : 'transform hover:-translate-y-1'
                }`}
            >
              <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
              <ArrowRight className={`w-4 h-4 transition-transform ${isSubmitting ? '' : 'group-hover:translate-x-1'
                }`} />
            </button>

            {/* Features */}
            <div className="pt-4 border-t border-gray-100">
              <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 text-sm text-gray-500">
                <div className="flex items-center justify-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>24h Response</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Free Consultation</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>No Spam</span>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Click outside to close dropdowns */}
      {(isDropdownOpen || isServiceDropdownOpen) && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => {
            setIsDropdownOpen(false);
            setIsServiceDropdownOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default Contacthomepage;