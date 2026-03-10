import React, { useState, useEffect } from "react";
import { Helmet } from 'react-helmet-async';
import Case_pic from './assets/Casestudypic.jpg'
import {

  Target,
  TrendingUp,
  Users,
  Award,
  ArrowRight,
  CheckCircle,
  BarChart3,
  Globe,
  Zap,
  Eye,
  MousePointer,
  DollarSign,
  Calendar,
  Star,

  Lightbulb,
  Rocket,
  Shield,
  RefreshCw,
  PiggyBank,
  Search,
  FileText,

  TrendingDown,
  PieChart,
  Settings,
} from "lucide-react";
// import Pdf from "./assets/Case study latest.pdf"

const CaseStudy = () => {
  const [isVisible, setIsVisible] = useState({});
  const [activeTab, setActiveTab] = useState(0);
  const [animatedNumbers, setAnimatedNumbers] = useState({
    revenue: 0,
    leads: 0,
    traffic: 0,
    conversion: 0,
  });

  // Function to handle PDF download
  const downloadBrochure = () => {
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = Pdf; // Path to your PDF file
    link.download = 'Case study latest.pdf'; // Name of the downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };



  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("[id]").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Animate numbers when results section is visible
  useEffect(() => {
    if (isVisible.results) {
      const animateNumber = (target, key, suffix = "") => {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          setAnimatedNumbers((prev) => ({
            ...prev,
            [key]: Math.floor(current),
          }));
        }, 30);
      };

      animateNumber(340, "revenue");
      animateNumber(2500, "leads");
      animateNumber(180, "traffic");
      animateNumber(4.2, "conversion");
    }
  }, [isVisible.results]);

  const results = [
    {
      icon: TrendingUp,
      label: "Revenue Growth",
      value: "340%",
      description: "Increase in monthly revenue",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Users,
      label: "Lead Generation",
      value: "2,500+",
      description: "Qualified leads generated",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Eye,
      label: "Website Traffic",
      value: "180%",
      description: "Boost in organic traffic",
      color: "from-indigo-500 to-indigo-600",
    },
    {
      icon: MousePointer,
      label: "Conversion Rate",
      value: "4.2%",
      description: "Average conversion improvement",
      color: "from-violet-500 to-violet-600",
    },
  ];

  const strategies = [
    {
      title: "SEO Optimization",
      description:
        "Comprehensive keyword research and on-page optimization to improve search rankings and organic visibility.",
      icon: Globe,
      details: [
        "Keyword research & analysis",
        "Technical SEO audit",
        "Content optimization",
        "Link building strategy",
      ],
    },
    {
      title: "Content Marketing",
      description:
        "Strategic content creation and distribution across multiple channels to engage target audience.",
      icon: BarChart3,
      details: [
        "Blog content strategy",
        "Video marketing",
        "Infographic design",
        "Social media content",
      ],
    },
    {
      title: "Social Media Management",
      description:
        "Engaging social media campaigns with targeted audience segmentation and community building.",
      icon: Users,
      details: [
        "Platform optimization",
        "Community management",
        "Paid social campaigns",
        "Influencer partnerships",
      ],
    },
    {
      title: "PPC Advertising",
      description:
        "Data-driven paid advertising campaigns with optimized ROI and strategic budget allocation.",
      icon: DollarSign,
      details: [
        "Google Ads management",
        "Facebook advertising",
        "LinkedIn campaigns",
        "Retargeting strategies",
      ],
    },
  ];

  const executionSteps = [
    {
      title: "Website Audit & Analysis",
      description:
        "Conducted comprehensive technical and content audit to identify optimization opportunities.",
      icon: Shield,
      timeline: "Week 1",
    },
    {
      title: "Competitor Research",
      description:
        "Analyzed top competitors to identify market gaps and positioning strategies.",
      icon: Target,
      timeline: "Week 2",
    },
    {
      title: "Content Strategy Development",
      description:
        "Created comprehensive content calendar and SEO-optimized blog strategy.",
      icon: Lightbulb,
      timeline: "Week 3-4",
    },
    {
      title: "Campaign Launch",
      description:
        "Implemented multi-channel marketing campaigns with tracking and analytics.",
      icon: Rocket,
      timeline: "Week 5-8",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
       <Helmet>
                <title>Case Studies | Digital Marketing & IT Solutions – Amber Web Solution</title>
                <meta name="description" content="Discover Amber Web Solution case studies on SEO, digital marketing, apps, websites, and branding. Learn how our solutions helped businesses grow and succeed." />
                <meta name="keywords" content="Amber Web Solution case studies, digital marketing case studies, IT solutions case studies, SEO success stories, mobile app development case study, website design case study, branding and graphic design case study, client success stories Amber Web Solution, business growth case studies, marketing results case studies" />
          
          
            </Helmet>
      {/* Hero Section with Background Image - Centered */}
      <section className="relative text-white overflow-hidden md:min-h-[560px] flex items-center justify-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${Case_pic})`

          }}
        ></div>
        <div className="absolute inset-0 bg-gray-900/60 z-0"></div>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-5">
          <div className="max-w-3xl mx-auto text-white text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Transforming Businesses
              <span className="text-blue-500 block mt-2">
                with Data-Driven Digital Marketing
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white font-semibold max-w-2xl mx-auto">
              Witness how Amber Web Solution Digital Marketing revolutionized TechStart Solutions' online presence, recording tremendous growth through focused digital marketing solutions and vetted results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={downloadBrochure} className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                Read Full Case Study
                <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto">
          <div
            className={`transform transition-all duration-1000 ${isVisible.about
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
              }`}
            id="about"
          >
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                About This
                <span className="bg-gradient-to-r from-blue-900 via-purple-800 to-indigo-900 bg-clip-text text-transparent">
                  {" "}
                  Case Study
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                This comprehensive case study showcases our expertise in
                delivering measurable results through strategic digital
                marketing solutions that transform businesses.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                  Amber Web Solution Digital Marketing Excellence
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start space-x-4 group hover:bg-blue-50 p-4 rounded-lg transition-all duration-300">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        Strategic Approach
                      </h4>
                      <p className="text-gray-600">
                        We develop customized strategies based on thorough
                        market analysis and client objectives to ensure maximum
                        impact.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 group hover:bg-purple-50 p-4 rounded-lg transition-all duration-300">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        Data-Driven Results
                      </h4>
                      <p className="text-gray-600">
                        Every campaign is backed by comprehensive analytics and
                        performance metrics that drive continuous improvement.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 group hover:bg-indigo-50 p-4 rounded-lg transition-all duration-300">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        Continuous Optimization
                      </h4>
                      <p className="text-gray-600">
                        We constantly refine and improve campaigns for maximum
                        ROI and performance through agile methodologies.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center group">
                      <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Users className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="font-bold text-2xl text-gray-900 mb-2">
                        500+
                      </h4>
                      <p className="text-gray-600 text-sm flex justify-center">
                        Successful Projects
                      </p>
                    </div>

                    <div className="text-center group">
                      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Star className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="font-bold text-2xl text-gray-900 mb-2">
                        98%
                      </h4>
                      <p className="text-gray-600 text-sm flex justify-center">
                        Client Satisfaction
                      </p>
                    </div>

                    <div className="text-center group">
                      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Award className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="font-bold text-2xl text-gray-900 mb-2">
                        50+
                      </h4>
                      <p className="text-gray-600 text-sm flex justify-center">Industry Awards</p>
                    </div>

                    <div className="text-center group">
                      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Calendar className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="font-bold text-2xl text-gray-900 mb-2">
                        8+
                      </h4>
                      <p className="text-gray-600 text-sm flex justify-center">Years Experience</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Content */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Client Background */}
          <div
            className={`mb-20 transform transition-all duration-1000 ${isVisible.client
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
              }`}
            id="client"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 text-center">
              Client{" "}
              <span className="bg-gradient-to-r from-blue-900 via-purple-800 to-indigo-900 bg-clip-text text-transparent">
                Background
              </span>
            </h2>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3 "></div>
                    TechStart Solutions
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    TechStart Solutions is a rapidly expanding B2B software firm that deals with cloud-based project management software for SMEs. Established in 2019, they developed an innovative product but lacked online presence and qualified leads generation amid intense competition in the SaaS industry.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Even though they provided sophisticated features and a better product, TechStart Solutions struggled to access their preferred customers and turn online visitors into leads. Their online marketing was disjointed, without the strategic direction required to power sustainable business growth.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    In order to meet their aggressive growth targets in the competitive B2B software space, the company understood that an all-around digital transformation was necessary to enhance brand awareness, drive quality traffic, and generate high-quality leads.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg hover:shadow-md transition-shadow">
                    <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
                      <Globe className="w-4 h-4 mr-2" />
                      Industry
                    </h4>
                    <p className="text-blue-700">B2B Software & Technology</p>
                  </div>
                  <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg hover:shadow-md transition-shadow">
                    <h4 className="font-semibold text-purple-900 mb-2 flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      Company Size
                    </h4>
                    <p className="text-purple-700">50-100 Employees</p>
                  </div>
                  <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 p-4 rounded-lg hover:shadow-md transition-shadow">
                    <h4 className="font-semibold text-indigo-900 mb-2 flex items-center">
                      <Target className="w-4 h-4 mr-2" />
                      Target Market
                    </h4>
                    <p className="text-indigo-700">SME Project Managers</p>
                  </div>
                  <div className="bg-gradient-to-r from-violet-50 to-violet-100 p-4 rounded-lg hover:shadow-md transition-shadow">
                    <h4 className="font-semibold text-violet-900 mb-2 flex items-center">
                      <DollarSign className="w-4 h-4 mr-2" />
                      Revenue Range
                    </h4>
                    <p className="text-violet-700">$5M - $10M ARR</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Challenges */}
          <div
            className={`mb-20 transform transition-all duration-1000 ${isVisible.challenges
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
              }`}
            id="challenges"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 text-center">
              Challenges &{" "}
              <span className="bg-gradient-to-r from-blue-900 via-purple-800 to-indigo-900 bg-clip-text text-transparent">
                Problems
              </span>
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-red-500 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group">
                <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-6 h-6 text-red-600 transform rotate-180" />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-3">
                  Low Online Visibility
                </h3>
                <p className="text-gray-600">
                  Poor search engine rankings and minimal organic traffic
                  despite having valuable content and competitive pricing.
                </p>
                <ul className="mt-3 text-sm text-gray-500 space-y-1">
                  <li>• Page 3+ Google rankings</li>
                  <li>• Limited brand awareness</li>
                  <li>• Weak content strategy</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-orange-500 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group">
                <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-3">
                  Lead Generation Struggles
                </h3>
                <p className="text-gray-600">
                  Difficulty in attracting and converting qualified prospects
                  into potential customers through digital channels.
                </p>
                <ul className="mt-3 text-sm text-gray-500 space-y-1">
                  <li>• Low conversion rates (1.2%)</li>
                  <li>• Unqualified leads</li>
                  <li>• Poor funnel optimization</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-yellow-500 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group">
                <div className="bg-yellow-100 w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Target className="w-6 h-6 text-yellow-600" />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-3">
                  Unfocused Strategy
                </h3>
                <p className="text-gray-600">
                  Scattered marketing efforts without a cohesive strategy or
                  clear measurement metrics and KPIs.
                </p>
                <ul className="mt-3 text-sm text-gray-500 space-y-1">
                  <li>• No unified approach</li>
                  <li>• Inconsistent messaging</li>
                  <li>• Lack of analytics</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Objectives & Goals Section */}
          <div
            className={`mb-28 transform transition-all duration-1000 ${isVisible.objectives
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
              }`}
            id="objectives"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-16 text-center">
              Objectives &
              <span className="bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-800 bg-clip-text text-transparent">{" "}
                Goals
              </span>
            </h2>

            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden border border-gray-100">
              {/* Decorative Background Elements */}
              <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-50"></div>
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100 rounded-full translate-x-1/3 translate-y-1/3 opacity-40"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-white to-purple-50/40 pointer-events-none"></div>

              {/* Subtle grid pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-10 pointer-events-none"></div>

              <div className="grid lg:grid-cols-2 gap-16 relative z-10">
                {/* Primary Objectives */}
                <div>
                  <div className="flex items-center mb-8">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mr-4">
                      <Target className="w-6 h-6 text-blue-700" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      Primary Objectives
                    </h3>
                  </div>

                  <div className="space-y-7">
                    {[
                      {
                        title: "Revenue Growth",
                        value: "340%",
                        color: "from-blue-600 to-blue-700",
                        width: "w-4/5",
                        icon: <TrendingUp className="w-5 h-5 text-blue-600" />,
                      },
                      {
                        title: "Conversion Rate",
                        value: "4.5%",
                        color: "from-purple-600 to-purple-700",
                        width: "w-3/4",
                        icon: <RefreshCw className="w-5 h-5 text-purple-600" />,
                      },
                      {
                        title: "Market Share",
                        value: "15%",
                        color: "from-indigo-600 to-indigo-700",
                        width: "w-3/5",
                        icon: <Award className="w-5 h-5 text-indigo-600" />,
                      },
                      {
                        title: "Customer Acquisition Cost",
                        value: "-65%",
                        color: "from-violet-600 to-violet-700",
                        width: "w-5/6",
                        icon: (
                          <DollarSign className="w-5 h-5 text-violet-600" />
                        ),
                      },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-1"
                      >
                        <div className="flex items-center mb-4">
                          <span className="mr-3 flex items-center justify-center">
                            {item.icon}
                          </span>
                          <h4 className="font-semibold text-gray-900 text-lg">
                            {item.title}
                          </h4>
                          <span
                            className={`ml-auto text-2xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}
                          >
                            {item.value}
                          </span>
                        </div>
                        <div className="bg-gray-200 h-2.5 rounded-full overflow-hidden">
                          <div
                            className={`bg-gradient-to-r ${item.color} h-full ${item.width} rounded-full transition-all duration-1000 ease-out`}
                            style={{ transitionDelay: `${i * 150}ms` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Strategic Goals */}
                <div>
                  <div className="flex items-center mb-8">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center mr-4">
                      <BarChart3 className="w-6 h-6 text-purple-700" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      Strategic Goals
                    </h3>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    {[
                      {
                        icon: <Target className="w-5 h-5 text-blue-600" />,
                        title: "Brand Awareness",
                        desc: "Establish TechStart as a thought leader in project management software.",
                        color: "blue",
                      },
                      {
                        icon: <Users className="w-5 h-5 text-purple-600" />,
                        title: "Lead Generation",
                        desc: "Develop consistent pipeline of qualified leads through digital channels.",
                        color: "purple",
                      },
                      {
                        icon: (
                          <TrendingUp className="w-5 h-5 text-indigo-600" />
                        ),
                        title: "Revenue Growth",
                        desc: "Drive measurable growth through optimized conversion funnels.",
                        color: "indigo",
                      },
                      {
                        icon: <PiggyBank className="w-5 h-5 text-violet-600" />,
                        title: "ROI Optimization",
                        desc: "Maximize return on investment through data-driven optimization.",
                        color: "violet",
                      },
                      {
                        icon: <Lightbulb className="w-5 h-5 text-yellow-600" />,
                        title: "Innovation & R&D",
                        desc: "Invest in product innovation to stay ahead of competitors.",
                        color: "yellow",
                      },
                      {
                        icon: <Globe className="w-5 h-5 text-green-600" />,
                        title: "Global Expansion",
                        desc: "Expand into new markets with localized solutions.",
                        color: "green",
                      },
                    ].map((goal, i) => (
                      <div
                        key={i}
                        className={`bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-1 hover:border-${goal.color}-200/50`}
                      >
                        <div
                          className={`w-10 h-10 rounded-lg bg-${goal.color}-100 flex items-center justify-center mb-3`}
                        >
                          {goal.icon}
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-2 text-lg">
                          {goal.title}
                        </h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {goal.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom decorative accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500"></div>
            </div>
          </div>
        </div>

        {/* Strategy & Approach */}
        <div
          className={`mb-20 transform transition-all duration-1000 ${isVisible.strategy
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0"
            }`}
          id="strategy"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 text-center">
            Strategy &{" "}
            <span className="bg-gradient-to-r from-blue-900 via-purple-800 to-indigo-900 bg-clip-text text-transparent">
              Approach
            </span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {strategies.map((strategy, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <strategy.icon className="w-8 h-8 text-blue-600 " />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-3 ">
                  {strategy.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {strategy.description}
                </p>
                <ul className="space-y-2">
                  {strategy.details.map((detail, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-gray-500 flex items-center"
                    >
                      <div className="w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-2"></div>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl hover:shadow-3xl transition-all duration-500 border border-gray-100 overflow-hidden relative">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-50 rounded-full translate-y-1/2 -translate-x-1/2 opacity-50"></div>

            {/* Section Header */}
            <div className="text-center mb-16 relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl mb-5">
                <Calendar className="w-8 h-8 text-blue-700" />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                Implementation Timeline
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Our strategic approach to delivering exceptional results through
                a carefully planned process
              </p>
            </div>

            {/* Timeline */}
            <div className="relative">
              {/* Main timeline line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-300 via-purple-400 to-indigo-500 transform -translate-x-1/2 hidden md:block"></div>

              {/* Mobile timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-300 via-purple-400 to-indigo-500 md:hidden"></div>

              <div className="space-y-16 md:space-y-20">
                {[
                  {
                    phase: "Phase 1",
                    title: "Research & Analysis",
                    duration: "Weeks 1-2",
                    description:
                      "Comprehensive market analysis, competitor research, and current state assessment",
                    icon: <Search className="w-6 h-6" />,
                    color: "blue",
                  },
                  {
                    phase: "Phase 2",
                    title: "Strategy Development",
                    duration: "Weeks 3-4",
                    description:
                      "Creating detailed marketing strategy, content calendar, and campaign planning",
                    icon: <FileText className="w-6 h-6" />,
                    color: "purple",
                  },
                  {
                    phase: "Phase 3",
                    title: "Campaign Launch",
                    duration: "Weeks 5-8",
                    description:
                      "Implementation of SEO, content marketing, social media, and paid advertising campaigns",
                    icon: <Rocket className="w-6 h-6" />,
                    color: "indigo",
                  },
                  {
                    phase: "Phase 4",
                    title: "Optimization & Scale",
                    duration: "Ongoing",
                    description:
                      "Continuous monitoring, A/B testing, campaign optimization, and performance scaling",
                    icon: <TrendingUp className="w-6 h-6" />,
                    color: "green",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                      } items-start group timeline-item`}
                  >
                    {/* Timeline dot with animation */}
                    <div
                      className={`absolute left-3 w-8 h-8 rounded-full bg-gradient-to-br from-${item.color}-500 to-${item.color}-600 flex items-center justify-center z-10 transform transition-all duration-500 group-hover:scale-125 group-hover:shadow-lg md:left-1/2 md:-translate-x-1/2`}
                    >
                      <div className="text-white">{item.icon}</div>
                      <div className="absolute -inset-2 bg-blue-100 rounded-full opacity-0 group-hover:opacity-100 animate-ping -z-10 transition-opacity duration-700"></div>
                    </div>

                    {/* Content Card */}
                    <div
                      className={`ml-12 md:ml-0 md:w-5/12 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                        }`}
                    >
                      <div
                        className={`bg-white p-6 rounded-2xl border-l-4 border-${item.color}-500 shadow-md hover:shadow-xl transition-all duration-500 transform group-hover:-translate-y-2 group-hover:border-${item.color}-600`}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span
                            className={`text-xs font-semibold px-3 py-1 rounded-full bg-${item.color}-100 text-${item.color}-800`}
                          >
                            {item.phase}
                          </span>
                          <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                            {item.duration}
                          </span>
                        </div>

                        <h4 className="font-bold text-xl text-gray-900 mb-3">
                          {item.title}
                        </h4>

                        <p className="text-gray-600 leading-relaxed">
                          {item.description}
                        </p>

                        {/* Progress indicator for ongoing phase */}
                        {item.duration === "Ongoing" && (
                          <div className="mt-5">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-medium text-gray-500">
                                Progress
                              </span>
                              <span className="text-xs font-medium text-green-600">
                                75%
                              </span>
                            </div>
                            <div className="bg-gray-200 h-2 rounded-full overflow-hidden">
                              <div className="bg-gradient-to-r from-green-500 to-green-600 h-full w-3/4 rounded-full transition-all duration-1000"></div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Start and end markers */}
              <div className="absolute left-3 w-4 h-4 rounded-full bg-blue-400 top-0 md:left-1/2 md:-translate-x-1/2">
                <div className="absolute inset-0 bg-blue-200 rounded-full animate-ping"></div>
              </div>
              <div className="absolute left-3 w-4 h-4 rounded-full bg-indigo-600 bottom-0 md:left-1/2 md:-translate-x-1/2"></div>
            </div>
          </div>
        </div>

        <div
          className={`mb-28 transform transition-all duration-1000 ${isVisible.execution
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0"
            }`}
          id="execution"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Execution &{" "}
              <span className="bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-800 bg-clip-text text-transparent">
                Implementation
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive approach to turning strategy into measurable
              results
            </p>
          </div>

          {/* Execution Steps */}
          <div className="grid md:grid-cols-2 gap-16 ml-26 mr-26 mb-8">
            {executionSteps.map((step, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 group border border-gray-100 relative overflow-hidden"
              >

                <div className="flex items-start space-x-6 mb-4 relative z-10">
                  <div className="bg-gradient-to-r from-blue-100 to-purple-100 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 flex-shrink-0">
                    <step.icon className="w-7 h-7 text-blue-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-2xl text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <span className="text-sm text-purple-700 font-medium bg-purple-100 px-3 py-1.5 rounded-full">
                      {step.timeline}
                    </span>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg relative z-10">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Key Implementation Highlights */}
          <div className="bg-white rounded-3xl p-10 shadow-2xl hover:shadow-3xl transition-all duration-500 border border-gray-100 overflow-hidden relative">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-blue-50 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-40"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-50 rounded-full translate-x-1/2 translate-y-1/2 opacity-40"></div>

            <div className="text-center mb-12 relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl mb-5">
                <Target className="w-8 h-8 text-blue-700" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">
                Key Implementation Highlights
              </h3>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Comprehensive strategies across all digital marketing channels
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-10 relative z-10">
              {/* SEO Foundation */}
              <div className="bg-gradient-to-b from-white to-gray-50 p-7 rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                    <Globe className="w-6 h-6 text-blue-700" />
                  </div>
                  <h4 className="font-semibold text-xl text-gray-900">
                    SEO Foundation
                  </h4>
                </div>
                <ul className="space-y-4">
                  {[
                    "Technical SEO audit and fixes",
                    "Keyword research for 500+ terms",
                    "On-page optimization for 50+ pages",
                    "Local SEO implementation",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-800 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Content Strategy */}
              <div className="bg-gradient-to-b from-white to-gray-50 p-7 rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mr-4">
                    <BarChart3 className="w-6 h-6 text-purple-700" />
                  </div>
                  <h4 className="font-semibold text-xl text-gray-900">
                    Content Strategy
                  </h4>
                </div>
                <ul className="space-y-4">
                  {[
                    "Weekly blog content creation",
                    "Video marketing campaigns",
                    "Downloadable resource library",
                    "Email nurture sequences",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Paid Advertising */}
              <div className="bg-gradient-to-b from-white to-gray-50 p-7 rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mr-4">
                    <DollarSign className="w-6 h-6 text-indigo-700" />
                  </div>
                  <h4 className="font-semibold text-xl text-gray-900">
                    Paid Advertising
                  </h4>
                </div>
                <ul className="space-y-4">
                  {[
                    "Google Ads campaign setup",
                    "LinkedIn sponsored content",
                    "Retargeting campaigns",
                    "A/B testing protocols",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div
          className={`mb-20 transform transition-all duration-1000 ${isVisible.results
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0"
            }`}
          id="results"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 text-center">
            Outstanding{" "}
            <span className="bg-gradient-to-r from-blue-900 via-purple-800 to-indigo-900 bg-clip-text text-transparent">
              Results
            </span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 m-12">
            {results.map((result, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div
                  className={`bg-gradient-to-br ${result.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <result.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-3xl text-gray-900 mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                  {result.value}
                </h3>
                <h4 className="font-semibold text-lg text-gray-900 mb-1">
                  {result.label}
                </h4>
                <p className="text-gray-600 text-sm">{result.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden">
            {/* Header Section */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl mb-4 shadow-sm">
                <BarChart3 className="w-8 h-8 text-blue-700" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                Performance Analytics Dashboard
              </h3>
              <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                Track and measure the success of our marketing initiatives with
                comprehensive real-time data analytics
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              {/* Monthly Growth Progression */}
              <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-3xl border border-gray-200 hover:shadow-lg transition-all duration-300 group h-full">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                    <TrendingUp className="w-5 h-5 text-blue-700" />
                  </div>
                  <h4 className="font-semibold text-xl text-gray-900">
                    Monthly Growth Progression
                  </h4>
                </div>

                <div className="space-y-5">
                  {[
                    {
                      month: "Month 1-3",
                      progress: 25,
                      metric: "Foundation Building",
                      color: "blue",
                      icon: <Settings className="w-4 h-4 text-blue-600" />,
                    },
                    {
                      month: "Month 4-6",
                      progress: 60,
                      metric: "Momentum Growth",
                      color: "purple",
                      icon: <Rocket className="w-4 h-4 text-purple-600" />,
                    },
                    {
                      month: "Month 7-9",
                      progress: 85,
                      metric: "Accelerated Results",
                      color: "indigo",
                      icon: <TrendingUp className="w-4 h-4 text-indigo-600" />,
                    },
                    {
                      month: "Month 10-12",
                      progress: 100,
                      metric: "Peak Performance",
                      color: "violet",
                      icon: <Award className="w-4 h-4 text-violet-600" />,
                    },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-xl bg-white border border-gray-100 hover:border-blue-100 hover:shadow-sm transition-all duration-300"
                    >
                      <div className="flex items-center mb-3">
                        <div
                          className={`w-8 h-8 rounded-md bg-${item.color}-100 flex items-center justify-center mr-3`}
                        >
                          {item.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                            <span className="text-base font-medium text-gray-800 truncate mb-1 sm:mb-0">
                              {item.month}
                            </span>
                            <span
                              className={`text-xs font-medium text-${item.color}-700 bg-${item.color}-100 px-2 py-1 rounded-full whitespace-nowrap`}
                            >
                              {item.metric}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-200 h-2 rounded-full overflow-hidden mb-1.5">
                        <div
                          className={`bg-gradient-to-r from-${item.color}-500 to-${item.color}-600 h-full rounded-full transition-all duration-1000 ease-out`}
                          style={{ width: `${item.progress}%` }}
                        ></div>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">
                          Target achievement
                        </span>
                        <span className="text-xs font-semibold text-gray-700">
                          {item.progress}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Performance Indicators */}
              <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-3xl border border-gray-200 hover:shadow-lg transition-all duration-300 group h-full">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                    <Target className="w-5 h-5 text-purple-700" />
                  </div>
                  <h4 className="font-semibold text-xl text-gray-900">
                    Key Performance Indicators
                  </h4>
                </div>

                <div className="space-y-5">
                  {[
                    {
                      title: "Cost Per Lead",
                      value: "-65%",
                      description: "Reduced from $45 to $15.75",
                      progress: 65,
                      color: "blue",
                      icon: <TrendingDown className="w-4 h-4 text-blue-600" />,
                    },
                    {
                      title: "Customer Lifetime Value",
                      value: "+180%",
                      description: "Increased from $2,400 to $6,720",
                      progress: 80,
                      color: "purple",
                      icon: <TrendingUp className="w-4 h-4 text-purple-600" />,
                    },
                    {
                      title: "Return on Ad Spend",
                      value: "8.5x",
                      description: "Every $1 spent generates $8.50",
                      progress: 85,
                      color: "indigo",
                      icon: <DollarSign className="w-4 h-4 text-indigo-600" />,
                    },
                    {
                      title: "Market Share Growth",
                      value: "+12%",
                      description: "From 3% to 15% in target market",
                      progress: 75,
                      color: "violet",
                      icon: <PieChart className="w-4 h-4 text-violet-600" />,
                    },
                  ].map((kpi, index) => (
                    <div
                      key={index}
                      className={`bg-gradient-to-r from-${kpi.color}-50 to-${kpi.color}-100 p-5 rounded-xl border border-${kpi.color}-200 hover:shadow-sm transition-all duration-300 hover:-translate-y-0.5`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center truncate">
                          <div
                            className={`w-10 h-10 rounded-lg bg-${kpi.color}-200 flex items-center justify-center mr-3`}
                          >
                            {kpi.icon}
                          </div>
                          <div className="truncate">
                            <h5
                              className={`font-semibold text-${kpi.color}-900 text-base truncate`}
                            >
                              {kpi.title}
                            </h5>
                          </div>
                        </div>
                        <span
                          className={`text-xl font-bold text-${kpi.color}-700 bg-white px-2 py-1 rounded-md shadow-sm whitespace-nowrap ml-2`}
                        >
                          {kpi.value}
                        </span>
                      </div>

                      <p className={`text-${kpi.color}-700 text-xs mb-3 truncate`}>
                        {kpi.description}
                      </p>

                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className={`text-xs font-medium text-${kpi.color}-700`}
                        >
                          Progress
                        </span>
                        <span
                          className={`text-xs font-bold text-${kpi.color}-700`}
                        >
                          {kpi.progress}%
                        </span>
                      </div>

                      <div
                        className={`bg-${kpi.color}-200 h-2 rounded-full overflow-hidden`}
                      >
                        <div
                          className={`bg-gradient-to-r from-${kpi.color}-500 to-${kpi.color}-600 h-full rounded-full transition-all duration-1000`}
                          style={{ width: `${kpi.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Conclusion */}
        <div
          className="mb-20 transform transition-all duration-1000"
          id="conclusion"
          style={{
            transform: isVisible.conclusion
              ? "translateY(0)"
              : "translateY(10px)",
            opacity: isVisible.conclusion ? 1 : 0,
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 text-center">
              Conclusion &{" "}
              <span className="bg-gradient-to-r from-blue-900 via-purple-800 to-indigo-900 bg-clip-text text-transparent">
                Key Takeaways
              </span>
            </h2>

            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000"></div>

              <div className="bg-white rounded-2xl p-6 sm:p-8 md:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                {/* Subtle grid pattern in background */}
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDYwIDYwIj48ZyBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMS41Ij48cGF0aCBkPSJNIDAgMCBMIDYwIDAgTCA2MCA2MCIvPjxwYXRoIGQ9Ik0gMCAwIEwgMCA2MCBMIDYwIDYwIi8+PC9nPjwvc3ZnPg==')]"></div>

                <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-8 relative z-10">
                  <div>
                    <div className="flex items-center mb-6">
                      <div className="w-10 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 mr-4"></div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        Campaign Success Factors
                      </h3>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-4 group p-4 rounded-xl transition-all duration-300 hover:shadow-md border border-transparent hover:border-blue-100">
                        <div className="bg-gradient-to-r from-blue-500 to-blue-600 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-md">
                          <Zap className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">
                            Data-Driven Strategy
                          </h4>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            Comprehensive analytics and performance tracking
                            enabled continuous optimization and strategic
                            decision-making throughout the campaign lifecycle.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4 group p-4 rounded-xl transition-all duration-300 hover:shadow-md border border-transparent hover:border-purple-100">
                        <div className="bg-gradient-to-r from-purple-500 to-purple-600 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-md">
                          <Target className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">
                            Integrated Approach
                          </h4>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            Multi-channel marketing strategy created powerful
                            synergies between SEO, content marketing, social
                            media, and paid advertising efforts.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4 group p-4 rounded-xl transition-all duration-300 hover:shadow-md border border-transparent hover:border-indigo-100">
                        <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-md">
                          <Users className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">
                            Customer-Centric Focus
                          </h4>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            Deep understanding of target audience needs and pain
                            points drove highly relevant and engaging content
                            creation that resonated with users.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center mb-6">
                      <div className="w-10 h-0.5 bg-gradient-to-r from-green-500 to-teal-500 mr-4"></div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        Long-Term Impact
                      </h3>
                    </div>
                    <div className="space-y-6">
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-5 rounded-xl border border-green-100 transform transition-all duration-300 hover:-translate-y-1">
                        <div className="flex items-start mb-2">
                          <div className="bg-green-100 p-2 rounded-lg mr-3">
                            <TrendingUp className="w-5 h-5 text-green-700" />
                          </div>
                          <h4 className="font-semibold text-green-900">
                            Sustainable Growth Foundation
                          </h4>
                        </div>
                        <p className="text-green-700 text-sm pl-9">
                          Established scalable systems and processes that
                          continue to drive organic growth and engagement beyond
                          the initial campaign period.
                        </p>
                      </div>

                      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-5 rounded-xl border border-blue-100 transform transition-all duration-300 hover:-translate-y-1">
                        <div className="flex items-start mb-2">
                          <div className="bg-blue-100 p-2 rounded-lg mr-3">
                            <Award className="w-5 h-5 text-blue-700" />
                          </div>
                          <h4 className="font-semibold text-blue-900">
                            Market Leadership Position
                          </h4>
                        </div>
                        <p className="text-blue-700 text-sm pl-9">
                          TechStart Solutions now recognized as an industry
                          thought leader with significant competitive advantage
                          in the digital marketplace.
                        </p>
                      </div>

                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-5 rounded-xl border border-purple-100 transform transition-all duration-300 hover:-translate-y-1">
                        <div className="flex items-start mb-2">
                          <div className="bg-purple-100 p-2 rounded-lg mr-3">
                            <Users className="w-5 h-5 text-purple-700" />
                          </div>
                          <h4 className="font-semibold text-purple-900">
                            Team Capability Enhancement
                          </h4>
                        </div>
                        <p className="text-purple-700 text-sm pl-9">
                          Internal team equipped with advanced skills and
                          knowledge to maintain, expand, and innovate upon our
                          digital marketing success.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-8 sm:py-12 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
        {/* Background Animated Circles */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-16 left-12 w-20 h-20 bg-blue-400 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute top-32 right-24 w-32 h-32 bg-purple-400 rounded-full blur-2xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-indigo-400 rounded-full blur-lg animate-pulse delay-2000"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className={`transform transition-all duration-1000 ${isVisible?.cta ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
            id="cta"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 ">
              Ready to Transform Your{" "}
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Digital Marketing?
              </span>
            </h2>

            <p className="text-base sm:text-lg text-gray-300 mb-6 max-w-2xl mx-auto leading-relaxed">
              Let Amber Web Solution Digital Marketing create a customized strategy that delivers measurable
              results for your business. Start your journey to digital excellence today.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
         
              <button onClick={downloadBrochure} className="group px-6 py-3 border-2 border-white/30 text-white rounded-lg font-semibold hover:bg-white/10 transform hover:scale-105 transition-all duration-300 backdrop-blur-sm text-sm sm:text-base">
                Download Case Study PDF
                <CheckCircle className="inline-block ml-2 w-4 h-4 group-hover:scale-110 transition-transform" />
              </button>
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <div className="text-center group">
                <div className="bg-white/10 backdrop-blur-sm w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <Target className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="font-bold text-base sm:text-lg text-white mb-1">Strategic Planning</h3>
                <p className="text-gray-300 text-sm">
                  Tailored strategies aligned with your unique business goals.
                </p>
              </div>

              <div className="text-center group">
                <div className="bg-white/10 backdrop-blur-sm w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="font-bold text-base sm:text-lg text-white mb-1">Proven Results</h3>
                <p className="text-gray-300 text-sm">
                  Data-driven campaigns with transparent reporting and measurable ROI.
                </p>
              </div>

              <div className="text-center group">
                <div className="bg-white/10 backdrop-blur-sm w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <Award className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="font-bold text-base sm:text-lg text-white mb-1">Expert Team</h3>
                <p className="text-gray-300 text-sm">
                  Industry professionals delivering exceptional digital marketing results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <br />
    </div>
  );
};

export default CaseStudy;
