import React, { useState, useEffect } from 'react';
import logo_pic from './assets/amberfinal1.png'

const Whatsapp = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  // Predefined messages that appear when chat opens
  const predefinedMessages = [
    {
      id: 1,
      text: "🚀 Welcome to Amber Web Solution Digital – Your Growth Partner for Smart, Creative & Impactful Digital Marketing",
      time: "Just now",
      isBot: true
    },
    {
      id: 2,
      text: "💬 Please let us know how we can assist you. One of our agents will respond shortly",
      time: "Just now",
      isBot: true
    }
  ];

  // WhatsApp number (replace with your actual WhatsApp number)
  const whatsappNumber = "+919355544035"; // Format: country code + number without +
  const defaultMessage = "Hi! I'm interested in your services.";

  // Load messages when chat opens
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setIsTyping(true);
      
      // Simulate typing delay for each message
      predefinedMessages.forEach((message, index) => {
        setTimeout(() => {
          setMessages(prev => [...prev, message]);
          if (index === predefinedMessages.length - 1) {
            setIsTyping(false);
          }
        }, (index + 1) * 1000);
      });
    }
  }, [isOpen, messages.length]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const openWhatsApp = () => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="whatsapp-chat-widget fixed bottom-15 right-3 z-40">
      {/* Chat Popup */}
      <div className={`
        chat-popup absolute bottom-18 right-0 w-70 lg:w-80 md:w-70 sm:w-76 bg-white rounded-2xl shadow-2xl
        transform transition-all duration-300 ease-out origin-bottom-right
        ${isOpen 
          ? 'scale-100 opacity-100 translate-y-0' 
          : 'scale-0 opacity-0 translate-y-4 pointer-events-none'
        }
      `}>
        {/* Header */}
        <div className="bg-green-700 text-white p-4 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center overflow-hidden">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-white text-xs font-bold">
                  <img src={logo_pic} alt="Amber Web Solution" />
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Chat with us!</h3>
              <p className="text-green-100 text-sm">We're online now</p>
            </div>
          </div>
          <button 
            onClick={toggleChat}
            className="text-white hover:bg-green-800 rounded-full p-1 transition-colors duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages Area */}
        <div className="h-64 sm:h-80 overflow-y-auto p-4 bg-gray-50 space-y-3">
          {messages.map((message, index) => (
            <div 
              key={message.id} 
              className={`
                message-item flex items-end space-x-2
                ${message.isBot ? 'justify-start' : 'justify-end'}
              `}
              style={{
                animationDelay: `${index * 0.2}s`
              }}
            >
              {message.isBot && (
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
              )}
              <div className={`
                max-w-xs px-4 py-2 rounded-2xl shadow-sm
                ${message.isBot 
                  ? 'bg-white text-gray-800 rounded-bl-sm' 
                  : 'bg-green-500 text-white rounded-br-sm'
                }
              `}>
                <p className="text-sm text-left">{message.text}</p>
                <p className={`text-xs mt-1 ${message.isBot ? 'text-gray-500' : 'text-green-100'}`}>
                  {message.time}
                </p>
              </div>
            </div>
          ))}
          
          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-end space-x-2">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <div className="bg-white px-4 py-2 rounded-2xl rounded-bl-sm shadow-sm">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full bounce-animation"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full bounce-animation delay-100"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full bounce-animation delay-200"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer with Chat Button */}
        <div className="p-4 bg-white rounded-b-2xl border-t border-gray-100">
          <button
            onClick={openWhatsApp}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 flex items-center justify-center space-x-2 shadow-lg"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
            <span>Start Chat on WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <button
        onClick={toggleChat}
        className={`
          floating-button w-16 h-16 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl
          flex items-center justify-center transition-all duration-300 transform
          hover:scale-110 active:scale-95 relative overflow-hidden
          ${isOpen ? 'rotate-45' : 'rotate-0'}
        `}
      >
        {/* Ripple effect */}
        <div className="absolute inset-0 rounded-full bg-green-400 opacity-0 group-hover:opacity-20 group-hover:scale-110 transition-all duration-300"></div>
        
        {/* Pulsing ring */}
        <div className="absolute inset-0 rounded-full border-4 border-green-400 opacity-75 animate-ping"></div>
        
        {isOpen ? (
          <svg className="w-6 h-6 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-8 h-8 relative z-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
          </svg>
        )}
      </button>
    </div>
  );
};

export default Whatsapp;