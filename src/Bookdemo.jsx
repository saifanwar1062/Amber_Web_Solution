import React, { useState, useEffect } from 'react';
import { X, Calendar, ChevronLeft, ChevronRight, Clock, User, Mail, Phone, Building } from 'lucide-react';

const BookDemo = ({ isOpen, onClose }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessPlan: ''
  });
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [isValid, setIsValid] = useState({
    fullname: true,
    phoneNum: true
  });

  // Prevent body scroll when demo slide is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const closeDemo = () => {
    setSelectedDate(null);
    setSelectedTime('');
    setCurrentStep(1);
    setFormData({ name: '', email: '', phone: '', businessPlan: '' });
    setIsFormSubmitted(false);
    onClose();
  };

  // Calendar functions
  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const isDateDisabled = (day) => {
    const today = new Date();
    const checkDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return checkDate < today.setHours(0, 0, 0, 0);
  };
  
  const formatDateToYMD = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  
  const handleDateSelect = (day) => {
    if (!isDateDisabled(day)) {
      const selected = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      const formattedDate = formatDateToYMD(selected);
      setSelectedDate(formattedDate);
      setCurrentStep(2);
    }
  };

  const convertTo24HourFormat = (time12h) => {
    const [time, modifier] = time12h.split(' ');
    let [hours, minutes] = time.split(':');

    hours = parseInt(hours, 10);

    if (modifier === 'PM' && hours !== 12) {
      hours += 12;
    }
    if (modifier === 'AM' && hours === 12) {
      hours = 0;
    }

    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, '0');
    return `${hh}:${mm}:00`;
  }
  
  const handleTimeSelect = (time12h) => {
    const time24h = convertTo24HourFormat(time12h);
    setSelectedTime(time24h);
    setCurrentStep(3);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const fullNameValid = /^[A-Za-z ]+$/.test(formData.name);
    const phoneNumValid = /^[1-9][0-9]{9}$/.test(formData.phone);
    setIsValid({
      fullname: fullNameValid,
      phoneNum: phoneNumValid
    });
    
    if(!fullNameValid || !phoneNumValid){
      setTimeout(() => {
        setIsValid({
          fullname: true,
          phoneNum: true
        })
      }, 5000);
      return;
    }
    
    if (
      selectedDate && selectedTime &&
      formData.name && formData.email &&
      formData.phone && formData.businessPlan
    ) {
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        business_plan: formData.businessPlan,
        selected_date: selectedDate,
        selected_time: selectedTime
      };
      
      try {
        const response = await fetch('https://crmweb.hajumrahservice.com/api/umrah/booking-demo/create/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Secret-Key': 'hajj-umrah-services-9211948377-tawheed'
          },
          body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (response.ok) {
          setIsFormSubmitted(true);
        } else {
          alert('Form submission failed. Please check your inputs.');
        }
      } catch (error) {
        alert('Something went wrong. Please try again later.');
      }
    } else {
      alert('Please fill all required fields.');
    }
  };

  const resetForm = () => {
    setSelectedDate(null);
    setSelectedTime('');
    setCurrentStep(1);
    setFormData({ name: '', email: '', phone: '', businessPlan: '' });
    setIsFormSubmitted(false);
  };

  const goBackToStep = (step) => {
    setCurrentStep(step);
    if (step === 1) {
      setSelectedDate(null);
      setSelectedTime('');
    } else if (step === 2) {
      setSelectedTime('');
    }
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Add day headers
    const dayHeaders = dayNames.map(day => (
      <div key={day} className="text-center text-xs font-semibold text-gray-500 py-2">
        {day}
      </div>
    ));

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="p-2"></div>);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const isDisabled = isDateDisabled(day);
      const isSelected = selectedDate && new Date(selectedDate).getDate() === day;

      days.push(
        <button
          key={day}
          onClick={() => handleDateSelect(day)}
          disabled={isDisabled}
          className={`
            p-2 text-sm rounded-lg transition-all duration-200 relative
            ${isDisabled
              ? 'text-gray-300 cursor-not-allowed'
              : 'text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer'
            }
            ${isSelected
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg transform scale-105'
              : ''
            }
          `}
        >
          {day}
          {isSelected && (
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg opacity-20 animate-pulse"></div>
          )}
        </button>
      );
    }

    return (
      <div className="space-y-2">
        <div className="grid grid-cols-7 gap-1">
          {dayHeaders}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {days}
        </div>
      </div>
    );
  };

  const renderStepContent = () => {
    if (isFormSubmitted) {
      return (
        <div className="text-center space-y-6 py-8">
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Demo Booked Successfully!</h3>
            <p className="text-gray-600 mb-4">We've received your demo request and will contact you shortly.</p>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 text-left space-y-2">
              <p className="text-sm text-gray-700"><strong>Date:</strong> {new Date(selectedDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</p>
              <p className="text-sm text-gray-700"><strong>Time:</strong> {selectedTime}</p>
              <p className="text-sm text-gray-700"><strong>Name:</strong> {formData.name}</p>
              <p className="text-sm text-gray-700"><strong>Email:</strong> {formData.email}</p>
              <p className="text-sm text-gray-700"><strong>Phone:</strong> {formData.phone}</p>
              <p className="text-sm text-gray-700"><strong>Interest:</strong> {formData.businessPlan}</p>
            </div>
          </div>
          <div className="space-y-3">
            <button
              onClick={resetForm}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
            >
              Book Another Demo
            </button>
            <button
              onClick={closeDemo}
              className="w-full border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300"
            >
              Close
            </button>
          </div>
        </div>
      );
    }

    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</span>
                <span>Select Date</span>
              </h3>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  <ChevronLeft className="h-5 w-5 text-gray-600" />
                </button>
                <span className="text-sm font-medium text-gray-700 min-w-[120px] text-center">
                  {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </span>
                <button
                  onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  <ChevronRight className="h-5 w-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              {renderCalendar()}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</span>
                <span>Select Time</span>
              </h3>
              <button
                onClick={() => goBackToStep(1)}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Change Date
              </button>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm font-medium text-gray-700 mb-3">
                {new Date(selectedDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => handleTimeSelect(time)}
                    className="p-3 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-2 bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 border border-gray-200 hover:border-indigo-200"
                  >
                    <Clock className="h-4 w-4" />
                    <span>{time}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</span>
                <span>Your Information</span>
              </h3>
              <button
                onClick={() => goBackToStep(2)}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Change Time
              </button>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 mb-4">
              <p className="text-sm text-gray-700 mb-1">
                <strong>Date:</strong>{' '}
                {new Date(selectedDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>

              <p className="text-sm text-gray-700">
                <strong>Time:</strong> {selectedTime}
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>Full Name *</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 text-black focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    placeholder="Enter your full name"
                  />
                  {!isValid.fullname && <p className="text-red-500 text-sm mt-1">Enter valid Name</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                    <Mail className="h-4 w-4" />
                    <span>Email Address </span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    placeholder="Enter your email address"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                    <Phone className="h-4 w-4" />
                    <span>Phone Number *</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none w-full px-4 py-3 border border-gray-300 rounded-xl text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    placeholder="Enter your phone number"
                  />
                  {!isValid.phoneNum && <p className="text-red-500 text-sm mt-1">Enter valid Phone number</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                    <Building className="h-4 w-4" />
                    <span>Business Plan Interest *</span>
                  </label>
                  <select
                    required
                    value={formData.businessPlan}
                    onChange={(e) => setFormData({ ...formData, businessPlan: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                  >
                    <option value="" disabled>Select a business plan</option>
                    <option value="agency">Agency ID</option>
                    <option value="franchise">Franchises ID</option>
                    <option value="freelancer">Freelancer ID</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg group overflow-hidden relative"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative flex items-center justify-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>Confirm Demo Booking</span>
                </span>
              </button>
            </form>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Demo Booking Slide Panel */}
      <div className={`fixed inset-y-0 right-0 w-full max-w-full sm:max-w-md md:max-w-lg lg:max-w-xl bg-white shadow-2xl transform transition-transform duration-500 ease-in-out z-50 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-br from-blue-800/90 via-purple-800/90 to-indigo-800/90 text-white p-4 sm:p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
            <div className="relative flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold flex items-center space-x-2">
                  <Calendar className="h-6 w-6" />
                  <span>Book Your Demo</span>
                </h2>
                <p className="text-blue-100 text-sm mt-1">Schedule a personalized demo session</p>
              </div>
              <button
                onClick={closeDemo}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors duration-200"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {renderStepContent()}
          </div>
        </div>
      </div>

      {/* Demo Slide Overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        onClick={closeDemo}
      ></div>
    </>
  );
};

export default BookDemo;