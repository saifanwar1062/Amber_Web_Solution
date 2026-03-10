import React, { useState } from 'react';
import {
  Send,
  BarChart3,
  Target,
  Users,
  Mail,
  CheckCircle,
  ArrowRight,
  Play,
  Award,
  Clock,
  ChevronDown,
  Quote,
  Calendar,
  Zap,
  Shield,
  Palette,
  Brain,
  TrendingUp,
  MessageCircle,
  Phone,
  Mail as MailIcon
} from 'lucide-react';
import Quickenquiry from "./Quickenquiry";
import { Helmet } from 'react-helmet-async';
import Emailpic from "./assets/Email_pic.jpg"
const Emailmarketing = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [activeFAQ, setActiveFAQ] = useState(null);

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const services = [
    {
      icon: <Send size={36} className="text-indigo-600" />,
      title: "Campaign Management",
      description: "End-to-end management of your email campaigns from strategy to execution and analysis."
    },
    {
      icon: <BarChart3 size={36} className="text-indigo-600" />,
      title: "Analytics & Reporting",
      description: "Comprehensive tracking and detailed reports to measure your campaign performance."
    },
    {
      icon: <Target size={36} className="text-indigo-600" />,
      title: "Audience Segmentation",
      description: "Target specific customer groups with personalized content for higher engagement."
    },
    {
      icon: <Users size={36} className="text-indigo-600" />,
      title: "Subscriber Growth",
      description: "Strategies to grow your email list with qualified, engaged subscribers."
    }
  ];

  const features = [
    {
      title: "Custom Template Design",
      description: "Beautiful, responsive email templates that reflect your brand and drive engagement.",
      benefits: ["Mobile-optimized design", "Brand consistency", "Higher open rates"],
      icon: <Palette size={24} className="text-indigo-600" />
    },
    {
      title: "Automation Workflows",
      description: "Set up automated email sequences that nurture leads and convert customers.",
      benefits: ["Welcome series", "Abandoned cart emails", "Re-engagement campaigns"],
      icon: <Zap size={24} className="text-indigo-600" />
    },

  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "$499",
      period: "month",
      description: "Perfect for small businesses getting started with email marketing",
      features: ["Up to 5,000 subscribers", "3 Email Campaigns/Month", "Basic Analytics", "Email Support"],
      popular: false
    },
    {
      name: "Professional",
      price: "$899",
      period: "month",
      description: "Ideal for growing businesses with expanding needs",
      features: ["Up to 15,000 subscribers", "10 Email Campaigns/Month", "Advanced Analytics", "A/B Testing", "Priority Support"],
      popular: true
    },
    {
      name: "Enterprise",
      price: "$1,499",
      period: "month",
      description: "For large organizations with complex email marketing requirements",
      features: ["Unlimited subscribers", "Unlimited Campaigns", "Dedicated Account Manager", "Custom Integrations", "24/7 Support"],
      popular: false
    }
  ];

  const testimonials = [
    {
      
      company: "TechGadgets Inc.",
      content: "Amber Web Solution transformed our email marketing strategy. Our open rates increased by 45% and conversions by 60% within just three months!",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
   
      company: "StyleFashion Co.",
      content: "The segmentation strategies implemented by Amber Web Solution helped us deliver personalized content that resonated with our audience. Revenue from email increased by 300%.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
     
      company: "HealthyLiving Foods",
      content: "Their automated email sequences have been a game-changer for our customer retention. We've seen a 40% reduction in churn since implementation.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Strategy",
      description: "We analyze your business goals, audience, and current email efforts to develop a customized strategy.",
      icon: <Brain size={24} className="text-indigo-600" />
    },
    {
      step: "02",
      title: "Implementation",
      description: "Our team sets up your campaigns, segments your audience, and creates compelling content.",
      icon: <Zap size={24} className="text-indigo-600" />
    },
    {
      step: "03",
      title: "Optimization",
      description: "We continuously test and refine your campaigns based on performance data and insights.",
      icon: <TrendingUp size={24} className="text-indigo-600" />
    },
    {
      step: "04",
      title: "Reporting",
      description: "Receive detailed reports with actionable insights to understand your ROI and performance.",
      icon: <BarChart3 size={24} className="text-indigo-600" />
    }
  ];

  const faqs = [
    {
      question: "How long does it take to see results from email marketing?",
      answer: "Most clients begin seeing improved engagement within 2-4 weeks, with significant ROI typically appearing within 3-6 months of consistent campaign execution."
    },
    {
      question: "Do you handle email design and copywriting?",
      answer: "Yes, our full-service approach includes professional design responsive to all devices and persuasive copywriting tailored to your brand voice and audience."
    },
    {
      question: "What email marketing platforms do you work with?",
      answer: "We're experienced with all major platforms including Mailchimp, Constant Contact, HubSpot, ActiveCampaign, and Marketo. We can also recommend the best platform for your specific needs."
    },
    {
      question: "How do you ensure our emails don't end up in spam folders?",
      answer: "We follow email deliverability best practices including proper list hygiene, authentication protocols (SPF, DKIM, DMARC), and content optimization to maximize inbox placement rates."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };



  return (
    <div className="min-h-screen bg-white">
       <Helmet>
                <title>Email Marketing Services | Campaigns & Lead Growth – Amber Web Solution</title>
                <meta name="description" content="Amber Web Solution delivers expert email marketing solutions to nurture leads and drive conversions. Get tailored campaigns with automation and performance analytics." />
                <meta name="keywords" content="Email marketing services, Best email marketing company, Email campaign management, Email automation services, Targeted email marketing, Lead generation through email, Business email marketing solutions, Professional email marketing agency, Customer engagement with email marketing, Email marketing strategy for businesses, Email marketing with analytics, Email marketing campaign optimization" />
           
            </Helmet>
      {/* Hero Section */}
      <section
        className="relative md:h-140 flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${Emailpic})`
        }}
      >
        
        <div className="text-center text-white px-4 max-w-4xl mx-auto mt-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Email Marketing Excellence</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-center font-bold">
            Spark engagement, build qualified leads, and increase conversions with our data-driven email marketing campaigns that grow your business.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 py-5">
            <button onClick={() => setIsPopupOpen(true)} className="cursor-pointer bg-blue-500 text-white px-6 py-3 rounded-full font-bold hover:bg-white hover:text-black transition-colors flex items-center justify-center">
              Get Started <ArrowRight size={20} className="ml-2" />
            </button>

          </div>
        </div>

      </section>

      {/* About Section */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-6 text-center lg:text-left">About Our Email Marketing Services</h2>

            <p className="text-gray-600 text-lg mb-6 text-justify">
             At Amber Web Solution Digital Marketing, we build data-driven email marketing programs that yield quantifiable results. With 8+ years of proven experience, we've assisted companies of every size to drive engagement, convert leads, and generate revenue through targeted campaigns.
            </p>
            <p className="text-gray-600 text-lg mb-6 text-justify">
              Our certified email marketing specialists are always ahead of trends and compliance requirements, so your campaigns are effective, impactful, and in full compliance with changing regulations.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              <div className="flex items-center">
                <div className="bg-indigo-100 p-3 rounded-full mr-4">
                  <Shield size={24} className="text-indigo-600" />
                </div>
                <span className="font-semibold text-black">GDPR Compliant</span>
              </div>
              <div className="flex items-center">
                <div className="bg-indigo-100 p-3 rounded-full mr-4">
                  <Award size={24} className="text-indigo-600" />
                </div>
                <span className="font-semibold text-black">Award Winning</span>
              </div>
              <div className="flex items-center">
                <div className="bg-indigo-100 p-3 rounded-full mr-4">
                  <Calendar size={24} className="text-indigo-600" />
                </div>
                <span className="font-semibold text-black">8+ Years Experience</span>
              </div>
              <div className="flex items-center">
                <div className="bg-indigo-100 p-3 rounded-full mr-4">
                  <Users size={24} className="text-indigo-600" />
                </div>
                <span className="font-semibold text-black">200+ Clients</span>
              </div>
            </div>
          </div>
          <div className="bg-indigo-50 p-8 rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1533750349088-cd871a92f312?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Email marketing analytics dashboard"
              className="rounded-xl shadow-lg w-full"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-4">Our Email Marketing Services</h2>
            <div className="h-1 w-20 bg-indigo-800 mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg text-justify">
              We provide comprehensive email marketing solutions tailored to your business goals and audience needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow">
                <div className="flex justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-indigo-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-justify">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-4">Our Email Marketing Process</h2>
          <div className="h-1 w-20 bg-indigo-800 mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg text-justify">
            Our proven 4-step process ensures your email marketing campaigns are strategic, effective, and results-driven.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow">
              <div className="text-5xl font-bold text-indigo-500 mb-4">{step.step}</div>
              <div className="flex justify-center mb-4">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-indigo-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 text-justify">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Email Marketing Features</h2>
            <div className="h-1 w-20 bg-white mx-auto mb-6"></div>
            <p className="max-w-3xl mx-auto text-lg text-indigo-100 text-justify">
              Our platform offers everything you need to create effective email campaigns that deliver results.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Features List */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-lg cursor-pointer transition-all duration-300 ${activeFeature === index ? 'bg-indigo-800 text-white' : 'bg-white text-gray-800'}`}
                  onClick={() => setActiveFeature(index)}
                >
                  <div className="flex items-center mb-3">
                    <div className={`mr-3 ${activeFeature === index ? 'text-indigo-300' : 'text-indigo-600'}`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold">{feature.title}</h3>
                  </div>
                  <p className="mb-4 text-justify">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start text-justify">
                        <CheckCircle
                          size={18}
                          className={`mr-2 mt-1 flex-shrink-0 ${activeFeature === index ? 'text-indigo-200' : 'text-indigo-600'}`}
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Benefits Card */}
            <div className="flex justify-center lg:sticky lg:top-8">
              <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg w-full max-w-md text-gray-800">
                <h3 className="text-2xl font-bold text-indigo-900 mb-4 text-center">Why Email Marketing?</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <Award size={24} className="text-indigo-600 mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg mb-1">High ROI</h4>
                      <p className="text-gray-600 text-justify">Email marketing has an average ROI of $42 for every $1 spent, making it one of the most cost-effective marketing channels available.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Target size={24} className="text-indigo-600 mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg mb-1">Targeted Messaging</h4>
                      <p className="text-gray-600 text-justify">Reach the right audience with personalized content that resonates with their needs and interests, increasing engagement and conversions.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Clock size={24} className="text-indigo-600 mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg mb-1">Automation</h4>
                      <p className="text-gray-600 text-justify">Save time with automated campaigns that work 24/7, delivering the right message at the right time without manual intervention.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-4">Proven Results</h2>
          <div className="h-1 w-20 bg-indigo-800 mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg text-justify">
            Our data-driven approach to email marketing delivers measurable results for our clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 flex justify-center">
          <div className="p-2">
            <div className="text-4xl font-bold text-indigo-900 mb-2">42x</div>
            <p className="text-gray-600">Average ROI</p>
          </div>
          <div className="p-2">
            <div className="text-4xl font-bold text-indigo-900 mb-2">28%</div>
            <p className="text-gray-600">Higher Open Rates</p>
          </div>
          <div className="p-2">
            <div className="text-4xl font-bold text-indigo-900 mb-2">45%</div>
            <p className="text-gray-600">Increase in Conversions</p>
          </div>
          <div className="p-2">
            <div className="text-4xl font-bold text-indigo-900 mb-2">300%</div>
            <p className="text-gray-600">More Revenue</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-4">Client Success Stories</h2>
            <div className="h-1 w-20 bg-indigo-800 mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg text-justify">
              Don't just take our word for it. Here's what our clients have to say about our email marketing services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    
                    <p className="text-indigo-600">{testimonial.company}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  <Quote size={20} className="text-indigo-300 mr-2" />
                  <p className="text-gray-600 italic text-justify">{testimonial.content}</p>
                </div>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 md:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-4">Frequently Asked Questions</h2>
          <div className="h-1 w-20 bg-indigo-800 mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg flex justify-center">
            Have questions about our email marketing services? We've got answers.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <button
                className="w-full p-6 text-left flex justify-between items-center focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-lg font-medium text-indigo-900">{faq.question}</span>
                <ChevronDown
                  size={24}
                  className={`text-indigo-600 transition-transform ${activeFAQ === index ? 'transform rotate-180' : ''}`}
                />
              </button>
              {activeFAQ === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-600 text-justify">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>


      {/* Final CTA Section */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto text-center bg-indigo-800 rounded-2xl p-12 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Email Marketing?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto text-indigo-100 text-justify">
            Get in touch with our team today to discuss how we can help you achieve your marketing goals.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button  onClick={() => setIsPopupOpen(true)} className="bg-white text-indigo-900 px-6 py-3 rounded-full font-bold hover:bg-indigo-100 transition-colors flex items-center justify-center">
              Start Your Campaign <ArrowRight size={20} className="ml-2" />
            </button>

          </div>
          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-6 text-indigo-200">
            <div className="flex items-center">
              <Phone size={18} className="mr-2" />
              <span>+91-9355544035</span>
            </div>
            <div className="flex items-center">
              <MailIcon size={18} className="mr-2" />
              <span>support@amberwebsolution.com</span>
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

export default Emailmarketing;