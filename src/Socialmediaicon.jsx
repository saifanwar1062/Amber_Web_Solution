import { useState, useEffect } from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, X, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SocialMedia() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [openDirection, setOpenDirection] = useState('right'); // 'left' or 'right'
  
  useEffect(() => {
    const checkIsMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      
      // Auto-detect direction based on position
      if (!mobile) {
        const buttonElement = document.querySelector('[data-social-button]');
        if (buttonElement) {
          const rect = buttonElement.getBoundingClientRect();
          const viewportWidth = window.innerWidth;
          // If button is on the right half, open to left, otherwise open to right
          setOpenDirection(rect.left > viewportWidth / 2 ? 'left' : 'right');
        }
      }
    };
    
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, [isExpanded]);

  const socials = [
    { 
      icon: <Facebook className="md:text-white text-black text-lg" />, 
      name: "Facebook",
      // link: "https://www.facebook.com/Amber Web Solutiondigitalitsolution/", 
      bgColor: "bg-[#1877F2]",
      hoverColor: "hover:bg-[#166fe5]"
    },

    { 
      icon: <Instagram className="md:text-white text-black text-lg" />, 
      name: "Instagram",
      // link: "https://www.instagram.com/Amber Web Solution_digital_it_solution/", 
      bgColor: "bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
      hoverColor: "hover:from-[#e6762a] hover:via-[#c9246f] hover:to-[#7530a0]"
    },
    { 
      icon: <Linkedin className="md:text-white text-black text-lg" />, 
      name: "LinkedIn",
      // link: "https://www.linkedin.com/company/Amber Web Solution-digital-it-solution/about/?viewAsMember=true", 
      bgColor: "bg-[#0077B5]",
      hoverColor: "hover:bg-[#006ba1]"
    },
    { 
      icon: <Youtube className="md:text-white text-black text-lg" />, 
      name: "YouTube",
      // link: "https://youtube.com/@Amber Web Solution?si=gL6z1GwrFfOkmVax", 
      bgColor: "bg-[#FF0000]",
      hoverColor: "hover:bg-[#e60000]"
    },
  ];

  const getTabsPosition = () => {
    if (isMobile) return "flex-row";
    return openDirection === 'right' ? "flex-row" : "flex-row-reverse";
  };

  const getTabsTransform = () => {
    if (isMobile) return "translate-x-0";
    return openDirection === 'right' ? "translate-x-4" : "-translate-x-4";
  };

  return (
    <>
      {/* Desktop and Tablet View */}
      <div className={`fixed bottom-8 ${openDirection === 'right' ? 'left-4' : 'right-4'} transform -translate-y-1/2 z-50 hidden md:block`}>
        
        {/* Main floating button */}
        <motion.button 
          data-social-button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-center w-16 h-16 rounded-full shadow-lg z-50 relative bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isExpanded ? "close" : "open"}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              {isExpanded ? (
                <X className="text-white text-xl" />
              ) : (
                <Plus className="text-white text-xl" />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.button>

        {/* Desktop tabs - horizontal layout */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              className={`absolute top-1/2 ${openDirection === 'right' ? 'left-full ml-4' : 'right-full mr-4'} transform -translate-y-1/2 ${getTabsTransform()}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <div className={`flex ${getTabsPosition()} gap-3 items-center`}>
                {socials.map((social, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {/* Tab with icon and label */}
                    <motion.a
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-3 py-3 px-4 rounded-full shadow-lg ${social.bgColor} ${social.hoverColor} transition-all duration-300 min-w-max`}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {social.icon}
                      <span className="text-white text-sm font-medium whitespace-nowrap">
                        {social.name}
                      </span>
                    </motion.a>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile View */}
      <div className="fixed bottom-15 left-4 z-50 md:hidden bg-transparent">
        
        {/* Mobile floating button */}
        <motion.button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-center w-16 h-16 rounded-full shadow-lg z-50 relative bg-gradient-to-r from-blue-500 to-purple-600"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isExpanded ? "close" : "open"}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              {isExpanded ? (
                <X className="text-white text-lg" />
              ) : (
                <Plus className="text-white text-lg" />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.button>

        {/* Mobile expanded tabs */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              className="absolute bottom-full left-0 mb-4 w-52 h-110 max-w-[calc(100vw-2rem)]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white rounded-2xl shadow-2xl p-4 border border-gray-200">
                <h3 className="text-gray-800 font-bold mb-4 text-center">Follow Us</h3>
                
                <div className="space-y-3">
                  {socials.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-4 w-full p-3 rounded-xl ${social.bgColor} ${social.hoverColor} transition-all duration-300 shadow-md`}
                      whileHover={{ scale: 1.02, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white bg-opacity-100  ">
                        {social.icon}
                      </div>
                      <span className="text-white font-medium flex-1 text-left">
                        {social.name}
                      </span>
                    </motion.a>
                  ))}
                </div>
                
               
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile backdrop */}
      <AnimatePresence>
        {isMobile && isExpanded && (
          <motion.div 
            className="fixed inset-0 bg-white/5 backdrop-blur-sm z-40 md:hidden"

            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsExpanded(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
} 