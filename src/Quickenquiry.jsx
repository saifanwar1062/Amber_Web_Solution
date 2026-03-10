import React, { useState } from 'react';
import { X, Phone, Mail, MessageSquare, Send, User, Building } from 'lucide-react';

const Quickenquiry = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Simulate API call
      setTimeout(() => {
        console.log('Form submitted:', formData);
        setIsSubmitting(false);
        setIsSubmitted(true);
        
        // Reset form after success
        setTimeout(() => {
          setFormData({
            name: '',
            email: '',
            phone: '',
            company: '',
            message: ''
          });
          setIsSubmitted(false);
          onClose();
        }, 2000);
      }, 1500);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent">
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all duration-300 scale-95 animate-in fade-in-90 zoom-in-90 flex flex-col max-h-[95vh]">
        {/* Header with close button at top right */}
        <div className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white p-8 md:p-8 relative flex-shrink-0">
          <button 
            onClick={onClose}
            className="absolute top-3 right-3 md:top-4 md:right-4 text-white hover:text-indigo-200 transition-colors duration-200 rounded-full p-1"
            aria-label="Close"
          >
            <X size={20} className="md:w-6 md:h-6" />
          </button>
          
          {/* Company Name */}
          <div className="text-center mt-1 md:mt-2">
            <h2 className="text-xl md:text-3xl font-bold">Amber Web Solution</h2>
            <p className="text-sm md:text-lg font-medium text-indigo-100 flex justify-center"></p>
          </div>
        </div>
        
        {/* Progress indicator */}
        <div className="h-1 w-full bg-gray-200 flex-shrink-0">
          <div 
            className={`h-full transition-all duration-500 ${isSubmitting ? 'bg-indigo-600 w-3/4' : isSubmitted ? 'bg-green-500 w-full' : 'bg-indigo-600 w-0'}`}
          ></div>
        </div>

        {/* Form Content - Non-scrollable area */}
        <div className="flex-1 p-4 md:p-5">
          {isSubmitted ? (
            <div className="text-center h-full flex flex-col justify-center items-center py-4">
              <div className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-green-100 mb-3 md:mb-4">
                <Send className="w-6 h-6 md:w-7 md:h-7 text-green-600" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">Thank You!</h3>
              <p className="text-gray-600 text-sm md:text-base">Your message has been sent successfully. Our team will contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="h-full flex flex-col">
              <div className="grid grid-cols-1 gap-2 md:gap-3 flex-1">
                <div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User size={16} className="text-black md:w-4 md:h-4" />
                    </div>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`pl-9 md:pl-10 w-full text-black rounded-lg border ${errors.name ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 py-2 px-3 transition-colors duration-200 text-sm md:text-base`}
                      placeholder="Enter Your Full Name *"
                    />
                  </div>
                  {errors.name && <p className="mt-1 text-xs md:text-sm text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail size={16} className="text-gray-500 md:w-4 md:h-4" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`pl-9 md:pl-10 w-full text-black rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 py-2 px-3 transition-colors duration-200 text-sm md:text-base`}
                      placeholder="Enter Your Business Email ID *"
                    />
                  </div>
                  {errors.email && <p className="mt-1 text-xs md:text-sm text-red-600">{errors.email}</p>}
                </div>

                <div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone size={16} className="text-gray-500 md:w-4 md:h-4" />
                    </div>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`pl-9 md:pl-10 w-full text-black rounded-lg border ${errors.phone ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 py-2 px-3 transition-colors duration-200 text-sm md:text-base`}
                      placeholder="Enter Your Phone Number *"
                    />
                  </div>
                  {errors.phone && <p className="mt-1 text-xs md:text-sm text-red-600">{errors.phone}</p>}
                </div>

                <div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Building size={16} className="text-gray-500 md:w-4 md:h-4" />
                    </div>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="pl-9 md:pl-10 w-full text-black rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 py-2 px-3 transition-colors duration-200 text-sm md:text-base"
                      placeholder="Enter Your Company Name"
                    />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="relative h-full">
                    <div className="absolute top-2.5 left-3 pointer-events-none">
                      <MessageSquare size={16} className="text-gray-500 md:w-4 md:h-4" />
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className={`pl-9 md:pl-10 w-full text-black h-full rounded-lg border ${errors.message ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 py-2 px-3 transition-colors duration-200 text-sm md:text-base`}
                      placeholder="Specify Your exact business requirement for our experts to help you *"
                    ></textarea>
                  </div>
                  {errors.message && <p className="mt-1 text-xs md:text-sm text-red-600">{errors.message}</p>}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-2 md:py-2.5 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center disabled:opacity-75 text-sm md:text-base mt-3"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 md:h-4 md:w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    <Send size={16} className="mr-2 md:w-4 md:h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quickenquiry;