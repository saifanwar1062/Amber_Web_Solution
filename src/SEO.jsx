import React, { useState, useEffect } from 'react';
import {
  Search, MapPin, Link, FileText, ChevronRight, ArrowRight, CheckCircle,
  BarChart3, TrendingUp, Globe, Users, Clock, Target, Zap, Award, Star,
  PieChart, Eye, MousePointer, Shield, MessageCircle, ThumbsUp
} from 'lucide-react';
import Seoimage from './assets/SEO_image.png'
import Quickenquiry from './Quickenquiry';
import BookDemo from "./Bookdemo";
import { Helmet } from 'react-helmet-async';

const SEO = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  const [isOpenBook, setIsOpenBook] = useState(false)
  const [isPopupOpen, setIsPopupOpen] = useState(false);


  useEffect(() => {
    setIsVisible(true);
    const timer = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Data arrays
  const processSteps = [
    { icon: <Search className="w-8 h-8" />, title: "SEO Audit & Analysis", description: "Comprehensive analysis of your website's current SEO performance, identifying opportunities and gaps.", duration: "Week 1" },
    { icon: <Target className="w-8 h-8" />, title: "Strategy Development", description: "Custom SEO strategy tailored to your business goals, target audience, and competitive landscape.", duration: "Week 2" },
    { icon: <Zap className="w-8 h-8" />, title: "Implementation", description: "Execute on-page optimizations, technical improvements, and content creation according to the strategy.", duration: "Week 3-4" },
    { icon: <BarChart3 className="w-8 h-8" />, title: "Monitor & Optimize", description: "Continuous monitoring, reporting, and optimization to ensure sustained growth and improved rankings.", duration: "Ongoing" }
  ];

  const services = [
    { icon: <Search className="text-blue-700 w-8 h-8" />, title: "Technical SEO & Site Optimization", color: "blue", description: "Fix technical issues that prevent search engines from properly crawling and indexing your website.", features: ["Site speed optimization", "Mobile responsiveness", "SSL & security setup", "XML sitemap creation"] },
    { icon: <Target className="text-green-700 w-8 h-8" />, title: "Keyword Research & On-Page SEO", color: "green", description: "Target the right keywords and optimize every page element to rank higher in search results.", features: ["Comprehensive keyword research", "Title & meta optimization", "Header tag structure", "Internal linking strategy"] },
    { icon: <MapPin className="text-purple-700 w-8 h-8" />, title: "Local SEO & Google My Business", color: "purple", description: "Dominate local search results and attract customers in your geographic area.", features: ["Google My Business optimization", "Local citation building", "Review management", "Local content creation"] },
    { icon: <Link className="text-indigo-700 w-8 h-8" />, title: "Authority Link Building", color: "indigo", description: "Build high-quality backlinks from authoritative websites to increase your domain authority.", features: ["Strategic outreach campaigns", "Guest posting opportunities", "Digital PR & media coverage", "Broken link building"] },
    { icon: <FileText className="text-violet-700 w-8 h-8" />, title: "Content Strategy & Creation", color: "violet", description: "Create SEO-optimized content that engages your audience and ranks for valuable keywords.", features: ["Content gap analysis", "SEO blog writing", "Topic cluster development", "Content optimization"] },
    { icon: <PieChart className="text-orange-700 w-8 h-8" />, title: "SEO Analytics & Reporting", color: "orange", description: "Track performance, measure ROI, and get detailed insights into your SEO campaign success.", features: ["Comprehensive tracking setup", "Monthly performance reports", "ROI measurement", "Competitive analysis"] }
  ];

  const packages = [
    { name: "Starter", price: "$499", period: "/month", description: "Perfect for small businesses and startups", features: ["10 Target Keywords", "On-Page SEO Optimization", "Basic Technical SEO", "Monthly Reports", "Email Support", "Google My Business Setup"], popular: false },
    { name: "Professional", price: "$999", period: "/month", description: "Ideal for growing businesses", features: ["25 Target Keywords", "Advanced On-Page SEO", "Complete Technical SEO", "Content Strategy & Creation", "Link Building Campaign", "Local SEO Optimization", "Bi-weekly Reports", "Phone + Email Support"], popular: true },
    { name: "Enterprise", price: "$1999", period: "/month", description: "For established businesses and e-commerce", features: ["50+ Target Keywords", "Enterprise SEO Strategy", "Advanced Technical SEO", "Content Marketing Suite", "Authority Link Building", "Multi-location SEO", "Weekly Reports", "Dedicated Account Manager", "Priority Support"], popular: false }
  ];

  const testimonials = [
    { name: "Sarah Johnson", company: "TechStart Inc.", role: "CEO", content: "Our organic traffic increased by 340% within 6 months. The team's expertise in technical SEO and content strategy is outstanding.", rating: 5 },
    { name: "Michael Chen", company: "Local Bistro Chain", role: "Marketing Director", content: "Thanks to their local SEO work, we now appear in the top 3 for 'restaurants near me' in all our locations. Revenue is up 60%.", rating: 5 },
    { name: "Emily Rodriguez", company: "E-commerce Fashion", role: "Founder", content: "From page 3 to position #1 for our main keywords. The ROI on our SEO investment has been incredible - 400% increase in conversions.", rating: 5 }
  ];

  const faqData = [
    { question: "How long does it take to see SEO results?", answer: "Typically, you'll start seeing improvements in 3-4 months, with significant results in 6-12 months. SEO is a long-term strategy that builds momentum over time." },
    { question: "What's the difference between SEO and PPC advertising?", answer: "SEO provides long-term organic visibility without ongoing ad costs, while PPC gives immediate results but requires continuous investment. SEO has higher long-term ROI." },
    { question: "Do you guarantee first page rankings?", answer: "While we can't guarantee specific rankings (no ethical SEO company can), we guarantee improved visibility, traffic, and search performance based on industry best practices." },
    { question: "How do you measure SEO success?", answer: "We track keyword rankings, organic traffic growth, conversion rates, local visibility, and overall ROI. You'll receive detailed monthly reports showing progress." },
    { question: "Can you help with both local and national SEO?", answer: "Absolutely! We specialize in both local SEO for businesses targeting specific geographic areas and national/international SEO for broader reach." },
    { question: "What industries do you work with?", answer: "We work with businesses across all industries including healthcare, legal, e-commerce, restaurants, professional services, and technology companies." }
  ];

  const whyChooseUs = [
    { icon: <Award className="text-blue-700 w-8 h-8" />, title: "Google Certified Experts", description: "Our team holds Google certifications and stays updated with the latest algorithm changes and best practices." },
    { icon: <Shield className="text-green-700 w-8 h-8" />, title: "White Hat Methods Only", description: "We use only ethical, Google-approved SEO techniques that protect your website from penalties and ensure long-term success." },
    { icon: <BarChart3 className="text-purple-700 w-8 h-8" />, title: "Transparent Reporting", description: "Monthly detailed reports showing rankings, traffic growth, and ROI so you always know how your investment is performing." },
    { icon: <Users className="text-orange-700 w-8 h-8" />, title: "Dedicated Account Manager", description: "Work directly with an experienced SEO specialist who understands your business and goals." },
    { icon: <Zap className="text-indigo-700 w-8 h-8" />, title: "Proven Track Record", description: "500+ successful SEO campaigns with an average 340% increase in organic traffic within 12 months." },
    { icon: <MessageCircle className="text-red-700 w-8 h-8" />, title: "Ongoing Support", description: "Continuous optimization, regular check-ins, and prompt responses to ensure your SEO strategy stays effective." }
  ];

  const industries = [
    'Healthcare & Medical', 'Legal Services', 'E-commerce & Retail', 'Real Estate',
    'Financial Services', 'Technology & SaaS', 'Restaurants & Food', 'Home Services',
    'Professional Services', 'Education', 'Manufacturing', 'Non-Profit Organizations'
  ];

  const tools = [
    'Google Analytics', 'Google Search Console', 'SEMrush', 'Ahrefs',
    'Screaming Frog', 'Moz Pro', 'Yoast SEO', 'GTmetrix',
    'Google PageSpeed', 'Schema.org', 'BrightLocal', 'Majestic'
  ];

  // Component builders
  const Button = ({ variant = "primary", children, className = "" }) => (
    <button className={`font-semibold py-4 px-8 rounded-lg transition-all duration-300 flex items-center justify-center text-lg ${variant === "primary" ? "bg-indigo-600 hover:bg-indigo-700 text-white" :
      variant === "secondary" ? "bg-transparent border-2 border-white text-white hover:bg-white/10" :
        "bg-white text-blue-900 hover:bg-gray-100"
      } ${className}`}>
      {children}
    </button>
  );

  const Card = ({ children, className = "", hover = true }) => (
    <div className={`bg-white rounded-xl shadow-lg border border-gray-100 ${hover ? 'hover:shadow-xl hover:-translate-y-2 transition-all duration-300' : ''
      } ${className}`}>
      {children}
    </div>
  );

  const Section = ({ children, className = "", background = "white" }) => (
    <section className={`py-16 md:py-24 px-4 md:px-8 ${background === "gray" ? "bg-gray-50" :
      background === "blue" ? "bg-gradient-to-r from-blue-900 to-purple-900 text-white" :
        background === "blue-light" ? "bg-blue-50" : "bg-white"
      } ${className}`}>
      {children}
    </section>
  );



  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>SEO Services | Boost Google Rankings & Traffic – Amber Web Solution</title>
        <meta name="description" content="Amber Web Solution offers expert SEO services to boost Google rankings, drive traffic, and grow your business with keyword research, on-page SEO, and link building." />
        <meta name="keywords" content="SEO services company, professional SEO agency, best SEO company in India, search engine optimization services, SEO experts for business growth, affordable SEO packages, on-page & off-page SEO, technical SEO services, keyword research & link building, increase website traffic" />
       
      </Helmet>
      {/* Hero Section */}
      <section className="relative md:h-125 sm:h-80 h-130 flex items-center justify-center overflow-hidden px-4 py-16">
        {/* Background with overlay gradient */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${Seoimage})` }}
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Main content */}
        <div className="relative z-20 text-center text-white w-full max-w-5xl mx-auto">
          <h1 className={`text-4xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
            Dominate Google Rankings & Drive Qualified Traffic
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
            Proven SEO techniques that increase organic visibility, drive relevant website traffic, and convert site visitors into loyal customers—giving you measurable results for your business success.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button onClick={() => setIsPopupOpen(true)} className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center">
              Start With Us
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>


          </div>

          <div className="flex justify-center">
            <p className="text-blue-100 mb-2">Trusted by 300+ businesses worldwide</p>

          </div>
        </div>

      </section>

      {/* Quick Benefits Bar */}
      <section className="py-4 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            {[
              { icon: <TrendingUp className="w-5 h-5" />, text: "Average 300% Traffic Increase" },
              { icon: <Clock className="w-5 h-5" />, text: "Results in 90-180 Days" },
              { icon: <Award className="w-5 h-5" />, text: "Google Certified Experts" }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-center space-x-2">
                <div className="text-yellow-400">{item.icon}</div>
                <span className="font-semibold">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-10 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Complete SEO Services
            </h2>
            <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
              From tech SEO to content strategy, we have all areas of search optimization covered to get your site ranked higher, generate qualified traffic, and convert visitors into repeat customers.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 group text-center flex flex-col"
              >
                {/* Icon */}
                <div
                  className={`bg-${service.color}-100 w-14 h-14 rounded-full flex items-center justify-center mb-4 mx-auto group-hover:bg-${service.color}-200 transition-colors duration-300`}
                >
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-4 text-sm md:text-base leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-4 text-sm text-left mx-auto max-w-xs">
                  {service.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center text-gray-700"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="text-green-500 mr-2 w-4 h-4 flex-shrink-0"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}

              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Process Section */}
      <Section background="gray" className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          {/* Heading */}
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-blue-900 mb-4">
              Our Proven SEO Process
            </h2>
            <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto">
              A systematic approach that delivers consistent results and measurable growth for your business.
            </p>
          </div>

          {/* Process Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <Card
                key={index}
                className="p-6 text-center group relative rounded-xl shadow-sm"
              >
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <div className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-0.5 rounded-full inline-block mb-3">
                  {step.duration}
                </div>
                <h3 className="text-lg font-semibold text-blue-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-700">{step.description}</p>

                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <ArrowRight className="w-5 h-5 text-blue-300" />
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </Section>


      {/* Stats Section */}
      <Section background="blue" className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          {/* Heading */}
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl md:text-4xl font-bold mb-4">
              SEO Delivers Results
            </h2>
            <p className="text-base md:text-lg max-w-2xl mx-auto">
              Data-driven SEO strategies that drive real business growth and measurable ROI
            </p>
          </div>
          {/* First Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              { icon: <BarChart3 />, stat: "68%", desc: "Of online experiences begin with a search engine" },
              { icon: <TrendingUp />, stat: "53%", desc: "Of all website traffic comes from organic search" },
              { icon: <MousePointer />, stat: "14.6%", desc: "Average conversion rate for SEO leads" },
              { icon: <Users />, stat: "8.5B", desc: "Daily Google searches worldwide" }
            ].map((item, i) => (
              <div
                key={i}
                className="text-center p-4 bg-white/10 rounded-lg backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                <div className="flex justify-center items-center text-3xl mb-3 text-indigo-300">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-1">{item.stat}</h3>
                <p className="text-sm md:text-base">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Second Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: <Eye />, stat: "+340%", desc: "Average organic traffic increase" },
              { icon: <Target />, stat: "Top 3", desc: "Average ranking position achieved" },
              { icon: <TrendingUp />, stat: "250%", desc: "Average ROI improvement" }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm mb-5 flex justify-center items-center flex-col">
                  <div className="flex justify-center items-center text-2xl text-yellow-400">
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-bold mt-2">{item.stat}</h4>
                </div>
                <p className="text-sm md:text-base flex justify-center">{item.desc}</p>
              </div>
            ))}
          </div>


        </div>
      </Section>



      {/* Testimonials Section */}
      <Section className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          {/* Heading */}
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-blue-900 mb-4">
              Client Success Stories
            </h2>
            <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto">
              See how our SEO strategies have transformed businesses and delivered exceptional results.
            </p>
          </div>

          {/* Testimonial Card */}
          <div className="relative max-w-3xl mx-auto">
            <div className="bg-gray-50 rounded-xl p-6 md:p-8 text-center shadow-sm">
              {/* Stars */}
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-lg md:text-xl text-gray-800 mb-6 italic">
                "{testimonials[currentTestimonial].content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-center space-x-3">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm md:text-base">
                  {testimonials[currentTestimonial].name[0]}
                </div>
                <div className="text-left">

                  <div className="text-gray-600 text-xs md:text-sm">
                    {testimonials[currentTestimonial].role}, {testimonials[currentTestimonial].company}
                  </div>
                </div>
              </div>
            </div>

            {/* Dots Navigation */}
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${currentTestimonial === index ? "bg-blue-600" : "bg-gray-300"
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
      </Section>


      {/* Why Choose Us Section */}
      <Section background="blue-light" className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          {/* Heading */}
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-blue-900 mb-4">
              Why Choose Our SEO Services?
            </h2>
            <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto">
              We combine technical expertise, proven strategies, and transparent reporting to deliver SEO results that grow your business.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="p-6 text-center rounded-xl shadow-sm">
                <div
                  className={`bg-${item.icon.props.className.split("-")[1]}-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-blue-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-gray-700">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </Section>






      {/* Tools & Technologies Section */}
      <Section background="gray">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-blue-900 mb-6">Tools & Technologies We Use</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              We leverage industry-leading SEO tools and technologies to deliver comprehensive analysis and optimization.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {tools.map((tool, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Globe className="text-blue-600 w-6 h-6" />
                </div>
                <h4 className="font-semibold text-gray-800 text-sm">{tool}</h4>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Industries We Serve */}
      <Section>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-blue-900 mb-6">Industries We Serve</h2>
            <p className="text-lgs text-gray-700 max-w-3xl mx-auto">
              Our SEO expertise spans across diverse industries, delivering customized strategies for each sector.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <div key={index} className="bg-blue-50 p-6 rounded-lg text-center hover:bg-blue-100 transition-colors cursor-pointer">
                <h4 className="font-semibold text-blue-900">{industry}</h4>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Final CTA Section */}
      <Section background="blue">
        <div className="max-w-4xl mx-auto text-center px-4 py-10">
          {/* Heading */}
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            Ready to Dominate Search Results?
          </h2>
          <p className="text-base md:text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Join 500+ businesses that have transformed their online presence with our proven SEO strategies. Start your journey to higher rankings and increased revenue today.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-6">
            {/* SEO Audit Button */}
            <button
              onClick={() => setIsPopupOpen(true)}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold 
               border border-gray-300 bg-gray-100 text-gray-800 
               hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 
               hover:text-white hover:border-transparent 
               transition-all duration-300 shadow-sm"
            >
              Get Your Free SEO Audit
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>

            {/* Schedule Consultation Button */}
            <button
              onClick={() => setIsOpenBook(true)}
              className="px-6 py-3 rounded-2xl font-semibold 
               border border-gray-300 text-white 
               hover:bg-gray-100 hover:text-gray-900 
               transition-all duration-300 shadow-sm"
            >
              Schedule a Consultation
            </button>
          </div>


          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[
              {
                icon: <Clock className="w-6 h-6" />,
                title: "Free Audit",
                desc: "Comprehensive SEO analysis of your website",
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "Expert Team",
                desc: "Google certified SEO specialists",
              },
              {
                icon: <ThumbsUp className="w-6 h-6" />,
                title: "Guaranteed Results",
                desc: "Improved rankings and traffic within 90 days",
              },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="bg-white/10 p-4 rounded-lg mb-3 backdrop-blur-sm flex items-center justify-center flex-col">
                  {/* Icon */}
                  <div className="text-yellow-400 mb-2 flex items-center justify-center">
                    {item.icon}
                  </div>
                  {/* Title */}
                  <div className="text-white font-semibold text-sm md:text-base">
                    {item.title}
                  </div>
                </div>
                <p className="text-white text-sm flex justify-center">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </Section>




      <Quickenquiry
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
      <BookDemo isOpen={isOpenBook} onClose={() => setIsOpenBook(false)} />
      <br />
    </div>
  );
};

export default SEO;