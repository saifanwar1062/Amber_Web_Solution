import React, { useState } from 'react';
import { Search, Calendar, User, ArrowRight, Tag, TrendingUp, Zap, Target, BarChart3, Users, Globe, BookOpen, Award, Lightbulb, Heart, Share2, Clock, Eye, MessageCircle, Star, Check } from 'lucide-react';
import blog_pic from './assets/Blog_image.jpg';
import Quickenquiry from "./Quickenquiry";
import { Helmet } from 'react-helmet-async';
import Contacthomepage from './Contacthomepage';
import './Blog.css'
const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const blogPosts = [
    {
      id: 1,
      title: "The Future of AI-Powered Digital Marketing: Trends to Watch in 2025",
      excerpt: "Artificial Intelligence is revolutionizing how brands connect with customers across digital platforms. From predictive analytics that anticipate consumer behavior to personalized content creation that speaks directly to individual preferences, AI is transforming the marketing landscape. Machine learning algorithms now analyze vast datasets to identify patterns and trends that human marketers might miss, enabling more precise targeting and improved campaign performance. This comprehensive guide explores the cutting-edge AI trends that will dominate digital marketing strategies this year, including natural language processing for content optimization, computer vision for visual marketing, and automated decision-making systems that optimize campaigns in real-time.",
      author: "Sarah Chen",
      date: "August 18, 2025",
      category: "AI & Technology",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
      readTime: "8 min read",
      tags: ["AI", "Marketing Automation", "Trends", "Machine Learning"],
      views: "2.3K",
      likes: "156",
      comments: "23"
    },
    {
      id: 2,
      title: "Maximizing ROI Through Advanced Social Media Analytics",
      excerpt: "Transform your social media presence from guesswork to data-driven success with sophisticated analytics tools and methodologies. In today's competitive digital landscape, understanding the nuances of social media performance is crucial for business growth. Advanced analytics platforms provide deep insights into audience behavior, content performance, and engagement patterns that can significantly impact your return on investment. This detailed analysis covers how to leverage advanced analytics tools to identify high-performing content types, optimize posting schedules based on audience activity patterns, track conversion funnels from social media to sales, and measure the true impact of social media efforts on business outcomes. Learn how to set up comprehensive tracking systems, interpret complex data visualizations, and make informed decisions that drive measurable results.",
      author: "Marcus Rodriguez",
      date: "August 15, 2025",
      category: "Social Media",
      image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=800&h=400&fit=crop",
      readTime: "6 min read",
      tags: ["Analytics", "Social Media", "ROI", "Data Analysis"],
      views: "1.8K",
      likes: "134",
      comments: "18"
    },
    {
      id: 3,
      title: "Voice Search Optimization: Preparing Your Brand for the Audio Revolution",
      excerpt: "With voice assistants becoming ubiquitous in households and mobile devices worldwide, optimizing for voice search is no longer optional for businesses seeking digital success. The rapid adoption of smart speakers, voice-enabled smartphones, and AI assistants has fundamentally changed how consumers search for information and make purchasing decisions. This comprehensive guide explores the technical and strategic aspects of voice search optimization, covering natural language processing considerations, conversational keyword research methodologies, and the importance of featured snippets in voice search results. Discover proven strategies to make your content discoverable through voice queries, including schema markup implementation, local SEO optimization for voice searches, and creating content that answers specific questions in a conversational tone. Stay ahead of the audio-first future by understanding user intent in voice searches and adapting your content strategy accordingly.",
      author: "Emily Watson",
      date: "August 12, 2025",
      category: "SEO",
      image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=800&h=400&fit=crop",
      readTime: "7 min read",
      tags: ["Voice Search", "SEO", "Optimization", "Voice AI"],
      views: "3.1K",
      likes: "198",
      comments: "31"
    },
    {
      id: 4,
      title: "Building Customer Trust in the Digital Age: A Comprehensive Guide",
      excerpt: "Trust is the cornerstone of successful digital relationships and the foundation upon which sustainable business growth is built. In an era where consumers are increasingly skeptical of digital interactions and concerned about data privacy, establishing and maintaining trust has become both more challenging and more critical than ever before. This in-depth exploration covers actionable strategies for building authentic connections with your audience through transparent communication practices, strategic use of social proof elements, and consistent brand experiences across all touchpoints. Learn how to implement trust signals throughout your customer journey, from initial website visits to post-purchase follow-ups. Discover the psychology behind consumer trust decisions, the impact of reviews and testimonials on purchasing behavior, and how to leverage user-generated content to build credibility. We'll also examine case studies of brands that have successfully built trust in digital environments and analyze the common pitfalls that can damage consumer confidence.",
      author: "David Park",
      date: "August 10, 2025",
      category: "Brand Strategy",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop",
      readTime: "10 min read",
      tags: ["Brand Trust", "Customer Relations", "Digital Strategy", "Consumer Psychology"],
      views: "2.7K",
      likes: "201",
      comments: "42"
    },
    {
      id: 5,
      title: "The Power of Video Marketing: Creating Content That Converts",
      excerpt: "Video content continues to dominate digital landscapes, commanding attention and driving engagement across all platforms and demographics. However, creating effective videos that not only capture attention but also convert viewers into customers requires strategic thinking, creative execution, and a deep understanding of your audience's preferences and behaviors. This comprehensive guide explores the entire video marketing ecosystem, from initial concept development to distribution strategy and performance measurement. Learn how to produce compelling video content that drives engagement through storytelling techniques, visual composition principles, and audio design considerations. Discover platform-specific optimization strategies for YouTube, Instagram, TikTok, LinkedIn, and other major video platforms, including aspect ratio considerations, caption strategies, and thumbnail optimization. We'll cover the technical aspects of video production, including lighting, sound recording, editing workflows, and the tools needed for professional results on any budget. Additionally, explore how to integrate video content into your broader marketing strategy, measure video performance effectively, and scale your video production process for consistent content creation.",
      author: "Alex Kim",
      date: "August 5, 2025",
      category: "Content Marketing",
      image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=400&fit=crop",
      readTime: "11 min read",
      tags: ["Video Marketing", "Content Strategy", "Conversion", "Visual Storytelling"],
      views: "5.6K",
      likes: "342",
      comments: "56"
    },
    {
      id: 6,
      title: "Personalization at Scale: AI-Driven Customer Experience Strategies",
      excerpt: "Modern consumers expect personalized experiences that recognize their individual preferences, behaviors, and needs. Achieving personalization at scale requires sophisticated AI systems that can process vast amounts of customer data and deliver relevant experiences in real-time. This detailed exploration covers machine learning algorithms for customer segmentation, predictive modeling for content recommendations, and dynamic personalization techniques that adapt to user behavior patterns. Learn how to implement personalization engines that work across email marketing, website experiences, mobile apps, and social media platforms. Discover the balance between personalization and privacy, including GDPR compliance considerations and ethical data usage practices. We'll examine successful personalization case studies from leading brands and provide actionable frameworks for measuring personalization effectiveness and ROI.",
      author: "Jennifer Liu",
      date: "August 3, 2025",
      category: "AI & Technology",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
      readTime: "12 min read",
      tags: ["Personalization", "AI", "Customer Experience", "Machine Learning"],
      views: "3.8K",
      likes: "245",
      comments: "29"
    },
    {
      id: 7,
      title: "Influencer Marketing 2025: Beyond Follower Counts",
      excerpt: "The influencer marketing landscape has evolved dramatically, moving beyond simple follower metrics to focus on authentic engagement, niche expertise, and meaningful brand partnerships. Today's successful influencer campaigns prioritize micro and nano-influencers who demonstrate genuine connection with their audiences and align closely with brand values. This comprehensive analysis explores the new metrics that matter in influencer marketing, including engagement quality, audience authenticity, and conversion tracking methodologies. Learn how to identify the right influencers for your brand through advanced vetting processes, negotiate fair partnerships that benefit both parties, and measure campaign success through comprehensive analytics frameworks. We'll cover content collaboration strategies, legal considerations for influencer partnerships, and emerging trends like virtual influencers and AI-generated content creators. Discover how to build long-term relationships with influencers that extend beyond single campaigns and create authentic brand advocacy.",
      author: "Ryan Martinez",
      date: "August 1, 2025",
      category: "Social Media",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=400&fit=crop",
      readTime: "9 min read",
      tags: ["Influencer Marketing", "Social Media", "Brand Partnerships", "Content Creation"],
      views: "2.9K",
      likes: "189",
      comments: "33"
    }
  ];

  const categories = ['All', 'AI & Technology', 'Social Media', 'SEO', 'Brand Strategy', 'Conversion', 'Content Marketing'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogPosts[0];

  const expertTips = [
    {
      title: "Content Consistency",
      description: "Maintain a regular publishing schedule to build audience trust and improve search engine rankings through consistent fresh content delivery.",
      icon: <Calendar className="w-6 h-6" />
    },
    {
      title: "Audience Research",
      description: "Deeply understand your target audience's pain points, preferences, and behaviors to create content that truly resonates and drives engagement.",
      icon: <Target className="w-6 h-6" />
    },
    {
      title: "Data-Driven Decisions",
      description: "Use analytics and performance metrics to guide your content strategy, optimize for better results, and allocate resources effectively.",
      icon: <BarChart3 className="w-6 h-6" />
    },
    {
      title: "Multi-Channel Distribution",
      description: "Leverage multiple platforms and channels to maximize content reach, engage diverse audiences, and build a comprehensive digital presence.",
      icon: <Share2 className="w-6 h-6" />
    }
  ];


  return (
    <div className="min-h-screen bg-white">
       <Helmet>
                <title> Amber Web Solution Blog – Digital Transformation, IT & Tech Insights</title>
                <meta name="description" content="Explore Amber Web Solution Blog for expert insights on digital transformation, IT solutions, cloud computing, AI, mobile apps, and tech trends to grow your business." />
                <meta name="keywords" content=" digital transformation blog, IT solutions insights, technology trends 2025, cloud computing blog, AI and machine learning insights, enterprise IT solutions, mobile app development tips, business technology strategies, digital innovation blog, IT consulting insights" />
          
            </Helmet>
      {/* Header */}
      <header className="relative h-100 md:h-140 flex items-center justify-center bg-cover bg-center bg-no-repeat">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${blog_pic})` }}
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
      
        {/* Content */}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-25">
          <div className="text-center">
            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent leading-tight">
              Amber Web Solution Blog
            </h1>
            
            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent leading-relaxed px-2 sm:px-4 mb-6 sm:mb-8 font-semibold">
             Uncover expert knowledge and successful online marketing strategies that are crafted to make your business expand, remain competitive, and prosper in the modern online world. 
            </p>
            
            {/* Stats */}
            <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 text-blue-100">
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                <span className="text-sm font-medium">{blogPosts.length}+ Articles</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-blue-200/50"></div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4" />
                <span className="text-sm font-medium">50K+ Readers</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-blue-200/50"></div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                <span className="text-sm font-medium">Industry Leading</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <button onClick={() => setIsPopupOpen(true)} className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center">
                Start with Us
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        {/* Search and Filter Section */}
      
        {/* Expert Tips Section */}
        <div className="mb-12 lg:mb-20">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Pro Tips for Digital Success
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-justify leading-relaxed">
              Learn from industry experts and implement proven strategies that drive real results. These fundamental principles form the backbone of successful digital marketing campaigns.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {expertTips.map((tip, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-800 to-purple-800 rounded-lg flex items-center justify-center text-white mb-4">
                  {tip.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{tip.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed text-justify">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Featured Article */}
        <div className="mb-10 lg:mb-14">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
              Editor's Choice
            </h2>
          </div>
          <div className="bg-white rounded-xl lg:rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-500 max-w-5xl mx-auto">
            <div className="lg:flex">
              {/* Image */}
              <div className="lg:w-1/2">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-52 sm:h-64 lg:h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="lg:w-1/2 p-4 sm:p-6 lg:p-8">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <span className="bg-gradient-to-r from-blue-800 to-purple-800 text-white px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium">
                    {featuredPost.category}
                  </span>
                  <span className="text-gray-500 text-[11px] sm:text-xs flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {featuredPost.readTime}
                  </span>
                  <span className="text-gray-500 text-[11px] sm:text-xs flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {featuredPost.views}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 leading-snug">
                  {featuredPost.title}
                </h3>

                <p className="text-gray-700 mb-4 sm:mb-6 leading-relaxed text-justify text-xs sm:text-sm line-clamp-3 lg:line-clamp-5">
                  {featuredPost.excerpt}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {featuredPost.tags.map(tag => (
                    <span key={tag} className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-[10px] sm:text-xs flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-800 to-purple-800 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-xs sm:text-sm">{featuredPost.author}</p>
                      <p className="text-[10px] sm:text-xs text-gray-500">{featuredPost.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3" />
                      {featuredPost.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-3 h-3" />
                      {featuredPost.comments}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="mb-16 lg:mb-24">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Latest Articles</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-justify leading-relaxed">
              Explore our comprehensive collection of expert insights, practical strategies, and innovative approaches to digital marketing success.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
            {filteredPosts.slice(1).map(post => (
              <article key={post.id} className="bg-white rounded-xl lg:rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 group">
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 sm:h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-xs font-medium text-gray-800">{post.category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-3 mb-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {post.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3" />
                      {post.likes}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 leading-tight line-clamp-2 group-hover:text-blue-800 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-700 mb-4 leading-relaxed text-justify text-sm line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-800 to-purple-800 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{post.author}</p>
                        <p className="text-xs text-gray-500">{post.date}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* NEWSLETTER SIGNUP - REDESIGNED */}
        <section className="relative mb-16 lg:mb-24 overflow-hidden rounded-2xl">
          {/* Background with gradient and subtle pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 opacity-95 z-0"></div>
          
          {/* Animated background elements */}
          <div className="absolute inset-0 z-0 opacity-10">
            <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full filter blur-3xl opacity-20 animate-pulse-slow"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-300 rounded-full filter blur-3xl opacity-20 animate-pulse-slow" style={{animationDelay: '2s'}}></div>
          </div>
          
          {/* Content container */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
              
              {/* Text content */}
              <div className="w-full lg:w-1/2 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                  <Zap className="w-4 h-4 text-yellow-300" />
                  <span className="text-sm font-medium text-white">Exclusive Content</span>
                </div>
                
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
                  Join Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Inner Circle</span>
                </h2>
                
                <p className="text-lg text-blue-100 mb-8 lg:mb-10 leading-relaxed">
                  Get premium digital marketing insights before anyone else. Our subscribers receive exclusive content, early access to new strategies, and special resources not available to the public.
                </p>
                
                {/* Benefits list */}
                <div className="hidden sm:block space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-blue-700 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-blue-100">Weekly expert insights delivered to your inbox</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-blue-700 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-blue-100">Exclusive downloadable resources and templates</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-blue-700 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-blue-100">Early access to new tools and strategies</span>
                  </div>
                </div>
              </div>
              
              {/* Form container */}
             <Contacthomepage/> 
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <div className="mb-16 lg:mb-24">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Impact
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-justify leading-relaxed">
              These numbers represent the trust and engagement of our global community of marketing professionals and business leaders.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="text-center p-6 sm:p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl lg:rounded-2xl hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-800 to-purple-800 rounded-lg lg:rounded-xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{blogPosts.length}+</h3>
              <p className="text-gray-600 text-sm sm:text-base flex justify-center">Expert Articles</p>
              <p className="text-xs text-gray-500 mt-1 flex justify-center">Published & Growing</p>
            </div>
            <div className="text-center p-6 sm:p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl lg:rounded-2xl hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-800 to-purple-800 rounded-lg lg:rounded-xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">50K+</h3>
              <p className="text-gray-600 text-sm sm:text-base flex justify-center">Monthly Readers</p>
              <p className="text-xs text-gray-500 mt-1 flex justify-center">Active Community</p>
            </div>
            <div className="text-center p-6 sm:p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl lg:rounded-2xl hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-800 to-purple-800 rounded-lg lg:rounded-xl flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">98%</h3>
              <p className="text-gray-600 text-sm sm:text-base flex justify-center">Success Rate</p>
              <p className="text-xs text-gray-500 mt-1 flex justify-center">Client Satisfaction</p>
            </div>
            <div className="text-center p-6 sm:p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl lg:rounded-2xl hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-800 to-purple-800 rounded-lg lg:rounded-xl flex items-center justify-center mx-auto mb-4">
                <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">40+</h3>
              <p className="text-gray-600 text-sm sm:text-base flex justify-center">Countries Served</p>
              <p className="text-xs text-gray-500 mt-1 flex justify-center">Global Reach</p>
            </div>
          </div>
        </div>

        {/* Additional Content Section - Marketing Insights */}
        <div className="mb-16 lg:mb-24">
          <div className="text-center mb-8 sm:mb-12">
          
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Amber Web Solution Blog?
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-justify leading-relaxed">
              Our commitment to delivering high-quality, actionable content sets us apart in the digital marketing education space. We combine theoretical knowledge with practical application to help you achieve real results.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white p-6 sm:p-8 rounded-xl lg:rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 ">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Expert-Authored Content</h3>
              <p className="text-gray-700 leading-relaxed text-justify mb-4">
                Every article is crafted by industry professionals with years of hands-on experience in digital marketing, ensuring you receive insights that are both current and practical.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Industry veterans with 10+ years experience</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Real-world case studies and examples</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Peer-reviewed and fact-checked content</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-xl lg:rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Actionable Strategies</h3>
              <p className="text-gray-700 leading-relaxed text-justify mb-4">
                We focus on providing step-by-step guides and practical frameworks that you can implement immediately to see measurable improvements in your marketing efforts.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Step-by-step implementation guides</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Downloadable templates and checklists</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Measurable results and KPI tracking</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-xl lg:rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 md:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-teal-600 rounded-lg flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Cutting-Edge Insights</h3>
              <p className="text-gray-700 leading-relaxed text-justify mb-4">
                Stay ahead of the competition with early insights into emerging trends, new technologies, and innovative strategies that are shaping the future of digital marketing.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Weekly trend analysis and predictions</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Early access to new platform features</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Technology innovation coverage</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Quickenquiry
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />

      {/* Add custom styles for animations */}

    </div>
  );
};

export default Blog;