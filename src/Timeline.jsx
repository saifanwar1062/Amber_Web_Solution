import { useState, useEffect } from 'react';

const Timeline = () => {
  const [visibleItems, setVisibleItems] = useState([]);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setVisibleItems([0, 1, 2, 3]);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const timelineData = [
    {
      year: "2020",
      title: "Establishment",
      content: "Digitally Bird took flight in 2020, founded by Mohit & Devender Kumar Panday a group of passionate web designers and digital marketing experts. They set out on a mission to offer top-notch website design and digital marketing services to businesses of all sizes.",
      color: "from-slate-600 to-slate-800",
      bgColor: "bg-slate-700",
      position: "left"
    },
    {
      year: "2021",
      title: "Engagements",
      content: "In their first year, Digitally Bird rapidly gained recognition for their creative designs and data-driven marketing strategies. They expanded their clientele, collaborating with diverse industries and achieving impressive results for their clients.",
      color: "from-amber-400 to-amber-600",
      bgColor: "bg-amber-500",
      position: "right"
    },
    {
      year: "2022",
      title: "Best Team",
      content: "By 2022, Digitally Bird had established itself as a reputable player in the industry, earning positive reviews from satisfied clients. They continued to grow their team, hiring talented professionals to meet the increasing demand for their services.",
      color: "from-rose-400 to-rose-600",
      bgColor: "bg-rose-500",
      position: "left"
    },
    {
      year: "2023",
      title: "Business Worldwide",
      content: "As they entered 2023, Digitally Bird soared to new heights. They further strengthened their position in the market, winning industry awards and accolades for their exceptional work. Their commitment to delivering outstanding customer experiences and their innovative approach to web design and digital marketing made them a preferred choice for businesses worldwide.",
      color: "from-blue-600 to-blue-800",
      bgColor: "bg-blue-700",
      position: "right"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl font-bold text-gray-800 mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
            Inspiring Journey of Growth and Innovation
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-blue-400 via-purple-400 to-blue-600 h-full rounded-full shadow-lg"></div>
          
          {/* Animated dots on central line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-3 h-3 bg-blue-400 rounded-full top-0 animate-pulse shadow-lg"></div>
          <div className="absolute left-1/2 transform -translate-x-1/2 w-3 h-3 bg-purple-400 rounded-full top-1/3 animate-pulse shadow-lg" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute left-1/2 transform -translate-x-1/2 w-3 h-3 bg-rose-400 rounded-full top-2/3 animate-pulse shadow-lg" style={{ animationDelay: '1s' }}></div>
          <div className="absolute left-1/2 transform -translate-x-1/2 w-3 h-3 bg-blue-600 rounded-full bottom-0 animate-pulse shadow-lg" style={{ animationDelay: '1.5s' }}></div>

          {timelineData.map((item, index) => (
            <div 
              key={index} 
              className={`relative mb-16 transition-all duration-1000 transform ${
                visibleItems.includes(index) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className={`flex items-center ${item.position === 'right' ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* Content Card */}
                <div className={`w-5/12 ${item.position === 'right' ? 'pl-8' : 'pr-8'}`}>
                  <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                    <div className="flex items-center mb-4">
                      <div className={`w-3 h-3 ${item.bgColor} rounded-full mr-3 animate-pulse`}></div>
                      <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed text-sm">{item.content}</p>
                  </div>
                </div>

                {/* Year Badge */}
                <div className="w-2/12 flex justify-center relative z-10">
                  <div className={`bg-gradient-to-r ${item.color} text-white px-6 py-3 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 relative overflow-hidden group`}>
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                    <span className="font-bold text-lg relative z-10">{item.year}</span>
                    
                    {/* Floating particles effect */}
                    <div className="absolute -top-1 -left-1 w-2 h-2 bg-white rounded-full opacity-50 animate-ping"></div>
                    <div className="absolute -bottom-1 -right-1 w-1 h-1 bg-white rounded-full opacity-70 animate-ping" style={{ animationDelay: '0.5s' }}></div>
                  </div>
                </div>

                {/* Spacer */}
                <div className="w-5/12"></div>
              </div>

              {/* Connection Line to Central Timeline */}
              <div className={`absolute top-12 w-8 h-0.5 bg-gradient-to-r ${item.color} ${
                item.position === 'right' 
                  ? 'right-1/2 mr-6' 
                  : 'left-1/2 ml-6'
              } animate-pulse`}></div>
            </div>
          ))}
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-r from-rose-200 to-amber-200 rounded-full opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-20 w-16 h-16 bg-gradient-to-r from-purple-200 to-blue-200 rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Timeline;