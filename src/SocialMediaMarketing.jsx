import React, { useState, useEffect } from 'react';
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Calendar,
  Palette,
  MessageCircle,
  Settings,
  TrendingUp,
  Users,
  Heart,
  Eye,
  ArrowRight,
  CheckCircle,

} from 'lucide-react';
import Quickenquiry from './Quickenquiry';
import SocialM_Pic from './assets/socialmediamarketingpic.png';
import { Helmet } from 'react-helmet-async';
const SocialMediaMarketing = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const services = [
    {
      icon: Calendar,
      title: "Strategy Planning & Calendar",
      description: "We develop custom social media plans for your brand, including content schedules to maintain regular, on-time posting on every platform. Our strategy is focused on business objectives and people behavior to drive maximum engagement and growth."
    },
    {
      icon: Palette,
      title: "Creative Design & Video Content",
      description: "Our creative team produces visually appealing graphics and compelling video content that grab attention in social feeds and represent your brand identity and core messaging."
    },
    {
      icon: MessageCircle,
      title: "Engagement Campaigns & DMs",
      description: "We handle your online community through strategic engagement campaigns and customized DM responses, establishing authentic relationships and increasing long-term brand loyalty."
    },
    {
      icon: Settings,
      title: "Profile Optimization",
      description: "We maximize social media profiles for highest visibility and conversions. From engaging bios to strategic keyword insertions, we make profiles real marketing assets."
    }
  ];

  const platforms = [
    { icon: Facebook, name: "Facebook", color: "text-blue-600", link: "https://www.facebook.com/Amber Web Solutiondigitalitsolution/" },
    { icon: Instagram, name: "Instagram", color: "text-pink-600", link: "https://www.instagram.com/Amber Web Solution_digital_it_solution/" },
    { icon: Linkedin, name: "LinkedIn", color: "text-blue-700", link: "https://www.linkedin.com/company/Amber Web Solution-digital-it-solution/about/?viewAsMember=true" },
    { icon: Youtube, name: "Youtube", color: "text-red-600", link: "https://youtube.com/@Amber Web Solution?si=gL6z1GwrFfOkmVax" },
  ];

  const stats = [
    { icon: Users, number: "500+", label: "Clients Served" },
    { icon: TrendingUp, number: "300%", label: "Avg Growth Rate" },
    { icon: Heart, number: "1M+", label: "Engagements Generated" },
    { icon: Eye, number: "50M+", label: "Impressions Delivered" }
  ];

  const [isPopupOpen, setIsPopupOpen] = useState(false);

 

  return (
    <div className="min-h-screen bg-white">
       <Helmet>
                <title>Social Media Marketing Services | SMM Agency – Amber Web Solution</title>
                <meta name="description" content="Amber Web Solution provides expert social media marketing services—boost brand awareness, run campaigns, drive engagement, and grow sales on major platforms." />
                <meta name="keywords" content=" Social media marketing services, Social media marketing company, Best SMM agency in India, Social media advertising services, Facebook marketing services, Instagram marketing agency, LinkedIn advertising company, Social media campaign management, Affordable social media marketing, Best social media marketing agency for small businesses, Social media marketing company to boost brand awareness, Affordable social media campaign management services in India" />
            
            </Helmet>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] md:h-140 flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${SocialM_Pic})` }}
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Hero Content */}
        <div className={`relative z-10 text-center px-4 sm:px-6 lg:px-8 w-full transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-6xl mx-auto py-10 md:py-0">
            <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-4 md:mb-6 leading-snug">
              Amber Web Solution
              <span className="py-2 block bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mt-2 text-3xl xs:text-4xl sm:text-5xl md:text-6xl">
                Social Media Marketing
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 mb-6 md:mb-8 leading-relaxed max-w-4xl mx-auto px-2 sm:px-4">
              We scale your Facebook, Instagram, LinkedIn, and YouTube presence with custom social media content that speaks your audience's language and sparks engagement.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center py-4 md:py-5">
              <button onClick={() => setIsPopupOpen(true)} className="cursor-pointer group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 w-auto xs:w-auto text-sm sm:text-base">
                Get Started Today
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Platforms We <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Dominate</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-900 max-w-3xl mx-auto text-justify px-4">
              We leverage the influence of leading social media sites to drive maximum reach and engagement, having your brand reach the right crowd at the right moment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-15">
            {platforms.map((platform, index) => (
              <a
                href={platform.link} target="_blank"
                key={platform.name}
                className="group bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center"
              >
                <div className="mb-4 sm:mb-6">
                  <platform.icon className={`w-12 h-12 sm:w-16 sm:h-16 mx-auto ${platform.color} group-hover:scale-110 transition-transform duration-300`} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{platform.name}</h3>

              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
              What We <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Do</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-900 max-w-2xl mx-auto text-justify px-2">
              Our full-service social media marketing solutions assist in putting your brand on a higher pedestal, increasing visibility, and generating valuable engagement on all key digital platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white border border-gray-100 rounded-xl p-5 sm:p-6 hover:shadow-xl hover:border-purple-200 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
                  <div className="flex-shrink-0">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-2.5 group-hover:scale-110 transition-transform duration-300">
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-900 text-sm sm:text-base leading-relaxed text-justify">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Stats Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
              Our Impact in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Numbers</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto text-center px-4">
              Real results that speak for themselves and demonstrate our commitment to delivering measurable success for every client.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 mb-4">
                  <stat.icon className="w-6 h-6 sm:w-12 sm:h-12 text-black mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-2">{stat.number}</div>
                  <div className="text-black font-medium text-sm sm:text-base">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>




      {/* Services Deep Dive Section */}
      <section className="py-8 sm:py-10 bg-white">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
              Comprehensive Social Media <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Solutions</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-900 max-w-3xl mx-auto text-justify px-2">
              Our comprehensive social media marketing strategy encompasses all areas of your online presence. From planning to community administration, we provide end-to-end solutions that enhance engagement, develop brand awareness, and create measurable outcomes on all major platforms.
            </p>
          </div>

          <div className="space-y-10">
            {/* Strategy Planning Deep Dive */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-center">
              <div className="order-2 lg:order-1">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-4 sm:p-5">
                  <Calendar className="w-10 h-10 sm:w-12 sm:h-12 text-blue-600 mb-3 sm:mb-4" />
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">Strategic Planning & Content Calendar</h3>
                  <p className="text-gray-900 text-justify text-sm sm:text-base leading-relaxed mb-4">
                    Our strategic planning process begins with a comprehensive audit of your current social media presence, competitor analysis, and industry benchmarking...
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-white rounded-lg p-3">
                      <h4 className="font-semibold text-gray-900 mb-1.5">Content Planning</h4>
                      <p className="text-xs sm:text-sm text-gray-900">30-90 day content roadmaps with strategic timing</p>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <h4 className="font-semibold text-gray-900 mb-1.5">Trend Analysis</h4>
                      <p className="text-xs sm:text-sm text-gray-900">Real-time trend monitoring and adaptation</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2 space-y-3">
                <div className="bg-white border-l-4 border-blue-600 p-4 rounded-r-xl shadow">
                  <h4 className="font-bold text-gray-900 mb-1.5">Competitive Analysis</h4>
                  <p className="text-sm text-gray-900 text-center">In-depth analysis of competitor strategies...</p>
                </div>
                <div className="bg-white border-l-4 border-purple-600 p-4 rounded-r-xl shadow">
                  <h4 className="font-bold text-gray-900 mb-1.5">Audience Segmentation</h4>
                  <p className="text-sm text-gray-900 text-center">Advanced demographic and psychographic profiling...</p>
                </div>
                <div className="bg-white border-l-4 border-indigo-600 p-4 rounded-r-xl shadow">
                  <h4 className="font-bold text-gray-900 mb-1.5">Platform Optimization</h4>
                  <p className="text-sm text-gray-900 text-center">Customized strategies for each platform...</p>
                </div>
              </div>
            </div>

            {/* Creative Content Deep Dive */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-center">
              <div className="space-y-3">
                <div className="bg-white border-r-4 border-pink-500 p-4 rounded-l-xl shadow">
                  <h4 className="font-bold text-gray-900 mb-1.5">Visual Storytelling</h4>
                  <p className="text-sm text-gray-900 text-center">Creating compelling visual narratives...</p>
                </div>
                <div className="bg-white border-r-4 border-orange-500 p-4 rounded-l-xl shadow">
                  <h4 className="font-bold text-gray-900 mb-1.5">Video Production</h4>
                  <p className="text-sm text-gray-900 text-center">Professional video content creation...</p>
                </div>
                <div className="bg-white border-r-4 border-green-500 p-4 rounded-l-xl shadow">
                  <h4 className="font-bold text-gray-900 mb-1.5">Graphic Design</h4>
                  <p className="text-sm text-gray-900 text-center">Custom graphics, infographics...</p>
                </div>
              </div>
              <div>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-4 sm:p-5">
                  <Palette className="w-10 h-10 sm:w-12 sm:h-12 text-purple-600 mb-3 sm:mb-4" />
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">Creative Design & Video Content</h3>
                  <p className="text-sm sm:text-base text-gray-900 text-left leading-relaxed mb-4">
                    Our creative team specializes in producing high-quality visual content...
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-white rounded-lg p-3">
                      <h4 className="font-semibold text-gray-900 mb-1.5">Brand Consistency</h4>
                      <p className="text-xs sm:text-sm text-gray-900">Unified visual identity across all platforms</p>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <h4 className="font-semibold text-gray-900 mb-1.5">Content Variety</h4>
                      <p className="text-xs sm:text-sm text-gray-900">Multiple format options for maximum engagement</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Industry Expertise Section */}
      <section className="py-8 sm:py-10 bg-gradient-to-br from-gray-900 to-blue-900">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3">
              Industry <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Expertise</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto text-justify px-2">
              Our portfolio varies across several different industries, each with their own challenges and audience. We utilize specialized expertise and tested methods designed to your vertical, maximizing relevance, participation, and outcomes with your target audience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                title: "E-commerce & Retail",
                description: "Product showcasing, seasonal campaigns, influencer partnerships, and conversion-focused content strategies that drive sales and build brand loyalty.",
                features: ["Product Photography", "Shopping Integration", "Seasonal Campaigns", "User-Generated Content"]
              },
              {
                title: "Healthcare & Wellness",
                description: "Compliant, educational content that builds trust while promoting health services, wellness products, and medical expertise through authentic storytelling.",
                features: ["Educational Content", "Compliance Management", "Patient Testimonials", "Health Awareness"]
              },
              {
                title: "Technology & SaaS",
                description: "Complex product explanations, thought leadership content, demo videos, and community building strategies for B2B technology companies.",
                features: ["Product Demos", "Thought Leadership", "Technical Content", "Community Building"]
              },
              {
                title: "Real Estate",
                description: "Property showcases, virtual tours, market insights, and local community engagement strategies that attract buyers and build realtor credibility.",
                features: ["Virtual Tours", "Market Updates", "Local SEO", "Lead Generation"]
              },
              {
                title: "Food & Hospitality",
                description: "Mouth-watering visuals, behind-the-scenes content, customer reviews, and event promotion strategies that drive foot traffic and bookings.",
                features: ["Food Photography", "Event Promotion", "Customer Reviews", "Location Marketing"]
              },
              {
                title: "Financial Services",
                description: "Educational content, market insights, compliance-friendly promotions, and trust-building strategies for financial institutions and advisors.",
                features: ["Financial Education", "Market Analysis", "Compliance Content", "Trust Building"]
              }
            ].map((industry, index) => (
              <div key={index} className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-4 hover:bg-opacity-20 transition-all duration-300">
                <h3 className="text-base sm:text-lg font-bold text-black mb-2">{industry.title}</h3>
                <p className="text-black text-justify text-sm sm:text-base leading-relaxed mb-4">{industry.description}</p>
                <div className="space-y-1.5">
                  {industry.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-black">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Advanced Analytics Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Advanced <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Analytics & Reporting</span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-900 text-justify leading-relaxed mb-8">
                Transparency and quantifiable results characterize our social media services. Our comprehensive reporting system monitors engagement, conversion, and ROI, providing you with a clear picture of performance. Data-driven decision-making is complemented by tools to measure and optimize your social media effect.
              </p>

              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="bg-blue-100 rounded-lg p-2 flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Real-Time Monitoring</h4>
                    <p className="text-gray-900 text-justify">24/7 monitoring of your social media accounts with instant alerts for significant changes in engagement, mentions, or performance metrics.</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="bg-purple-100 rounded-lg p-2 flex-shrink-0">
                    <Eye className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Competitive Intelligence</h4>
                    <p className="text-gray-900 text-justify">Track competitor performance, benchmark your results, and identify opportunities based on industry trends and competitor activities.</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="bg-indigo-100 rounded-lg p-2 flex-shrink-0">
                    <Users className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Audience Insights</h4>
                    <p className="text-gray-900 text-justify">Deep demographic analysis, behavior patterns, and preference tracking to continuously refine your targeting and content strategy.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">What's Included in Our Reports</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-2">Engagement Metrics</h4>
                  <p className="text-sm text-gray-900">Likes, comments, shares, saves, and engagement rate analysis</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-2">Reach & Impressions</h4>
                  <p className="text-sm text-gray-900">Organic and paid reach, impression counts, and visibility metrics</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-2">Audience Growth</h4>
                  <p className="text-sm text-gray-900">Follower growth rate, audience quality, and demographic insights</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-2">Content Performance</h4>
                  <p className="text-sm text-gray-900">Top-performing posts, content type analysis, and optimization recommendations</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-2">Conversion Tracking</h4>
                  <p className="text-sm text-gray-900">Lead generation, website traffic, and sales attribution from social media</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-2">ROI Analysis</h4>
                  <p className="text-sm text-gray-900">Cost per acquisition, lifetime value, and return on investment calculations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-8 sm:py-10 bg-white">
        <div className="max-w-4xl mx-auto text-center px-3 sm:px-4 lg:px-6">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Ready to Transform Your
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Social Media Presence?
              </span>
            </h2>
            <p className="text-base sm:text-s text-gray-900 mb-6 max-w-2xl mx-auto text-justify">
              Collaborate with us to create a social media strategy that generates tangible business outcomes. Our full-funnel methodology combines creative content and data-driven insights to drive ROI. Begin with a complimentary consultation today and learn how we can amplify your brand's online footprint.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-6">
              <button
                onClick={() => setIsPopupOpen(true)}
                className="cursor-pointer group bg-gradient-to-r from-blue-600 to-purple-600 
             hover:from-blue-700 hover:to-purple-700 text-white 
             px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-semibold 
             transition-all duration-300 transform hover:scale-105 
             flex items-center justify-center gap-2 w-full sm:w-auto text-center"
              >
                <span className="whitespace-nowrap">Start Your Journey</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 pt-6 border-t border-gray-200">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-gray-900 text-sm sm:text-base font-medium">Free consultation</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-gray-900 text-sm sm:text-base font-medium">No long-term contracts</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-gray-900 text-sm sm:text-base font-medium">Proven results</span>
              </div>
            </div>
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

export default SocialMediaMarketing;