import React, { useState, useEffect } from 'react';
import {
  Mail, Phone, MapPin, Clock, 
 Facebook, Linkedin, Instagram,
  ChevronDown, Award, Users as UsersIcon, Target, BarChart3, CheckCircle, Quote,
  Youtube
} from 'lucide-react';
import contact_pic from './assets/Contact_image.png'
import Quickenquiry from './Quickenquiry';
import Contacthomepage from './Contacthomepage';
import { Helmet } from 'react-helmet-async';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '', service: '', message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [floatingElements, setFloatingElements] = useState([]);
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  // Data arrays
  const services = [
    'SEO Optimization', 'Social Media Marketing', 'Google Meta Ads', 'Mobile App Development ', 'Cloud Service & Maintenance',
    'Custom Website Development', 'E-Commerce Soloution', 'Email Marketing', 'ERP/CRM Solution', 'Branding & Graphic Design',
  ];

  const faqs = [
    {
      question: "How quickly do you respond to inquiries?",
      answer: "We pride ourselves on our quick response time. Most inquiries receive a response within 2 business hours during our regular operating hours."
    },
    {
      question: "What industries do you specialize in?",
      answer: "Our team has extensive experience across multiple industries including e-commerce, healthcare, technology, real estate, education, and professional services."
    },
    {
      question: "Do you offer free consultations?",
      answer: "Yes, we offer complimentary 30-minute consultations to understand your needs and discuss how our services can help achieve your business goals."
    },
    {
      question: "What sets Amber Web Solution apart from other agencies?",
      answer: "Our unique approach combines data-driven strategies with creative excellence. We don't just execute campaigns; we build partnerships focused on your long-term success."
    }
  ];

  const testimonials = [
    {
      name: "Sarah setia", company: "TechNova Solutions", avatar: "SS",
      content: "Amber Web Solution transformed our digital presence completely. Their strategic approach to SEO and content marketing resulted in a 187% increase in qualified leads within just six months."
    },
    {
      name: "Mikal roy", company: "UrbanEats Delivery", avatar: "MR",
      content: "Working with Amber Web Solution has been a game-changer for our business. Their PPC management strategies reduced our customer acquisition cost by 42% while increasing conversion rates."
    },
    {
      name: "Amanda Rodriguez", company: "Wellness First", avatar: "AR",
      content: "The social media strategy developed by Amber Web Solution helped us build an engaged community of over 50,000 followers. Their content is always on-brand and drives meaningful engagement."
    }
  ];

  const stats = [
    { icon: UsersIcon, value: "250+", label: "Happy Clients" },
    { icon: BarChart3, value: "98%", label: "Client Retention" },
    { icon: Target, value: "300%", label: "Average ROI" },
    { icon: Award, value: "15+", label: "Industry Awards" }
  ];

  const contactMethods = [
    {
      icon: Phone, title: "Call Us", desc: "Speak directly with our experts for immediate assistance.",
      content: "+91-9355544035", link: "tel:+919355544035"
    },
    {
      icon: Mail, title: "Email Us", desc: "Get detailed responses to your inquiries within one business day.",
      content: "support@amberwebsolution.com", link: "mailto:support@amberwebsolution.com"
    },
     {
      icon: MapPin, title: "Head Office  ", desc: "Schedule an in-person meeting to discuss your project in detail.",
      content: "No-224, sy no. 80/3 3rd floor Old Madras Road Bangalore, Karnataka-560016"
    },
    {
      icon: MapPin, title: "Branch Office", desc: "Schedule an in-person meeting to discuss your project in detail.",
      content: "Unit No-1107, TOWER-C, Noida One, Rasoolpur Nawada, Industrial Area, Sector 62, Noida, Uttar Pradesh 201309"
    },
   
  ];

  const socialMedia = [
    { icon: Facebook, href: 'https://www.facebook.com/Amber Web Solutiondigitalitsolution/', label: 'Facebook' },
    { icon: Youtube, href: 'https://youtube.com/@Amber Web Solution?si=gL6z1GwrFfOkmVax', label: 'Youtube' },
    { icon: Linkedin, href: 'https://www.linkedin.com/company/Amber Web Solution-digital-it-solution/about/?viewAsMember=true', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/Amber Web Solution_digital_it_solution/', label: 'Instagram' }
  ];

  // Generate floating elements for interactive background
  useEffect(() => {
    const elements = Array.from({ length: 20 }, (_, i) => ({
      id: i, x: Math.random() * 100, y: Math.random() * 100,
      size: Math.random() * 4 + 2, duration: Math.random() * 20 + 10, delay: Math.random() * 5
    }));
    setFloatingElements(elements);
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', phone: '', company: '', service: '', message: '' });
    setIsSubmitting(false);
  };

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  // Reusable Section Header Component
  const SectionHeader = ({ title, highlight, subtitle, center = false }) => (
    <div className={`mb-12 ${center ? 'text-center' : ''}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        {title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">{highlight}</span>
      </h2>
      <p className={`text-gray-600 ${center ? 'mx-auto' : ''} max-w-3xl ${center ? 'text-center' : 'text-justify md:text-center'}`}>
        {subtitle}
      </p>
    </div>
  );

  // Reusable Card Component
  const Card = ({ children, className = "", hover = false }) => (
    <div className={`bg-white rounded-2xl p-6 ${hover ? 'hover:shadow-lg transition-all duration-300' : ''} ${className}`}>
      {children}
    </div>
  );

  

  return (
    <div className="min-h-screen bg-white ">
       <Helmet>
                <title>Contact Amber Web Solution – IT Solutions, Digital Services & Support</title>
                <meta name="description" content="Get in touch with Amber Web Solution for expert IT solutions, digital services, cloud computing, AI, mobile apps, and technology consulting. Reach out today!" />
                <meta name="keywords" content=" IT solutions contact, digital services support, technology consulting inquiry, cloud computing services, AI and mobile app support, enterprise IT solutions contact, Amber Web Solution support team, contact IT consulting firm, business technology solutions, digital transformation services" />
          
            </Helmet>
      {/* Hero Section */}
      <section className="relative text-white overflow-hidden flex items-center justify-center min-h-[480px] sm:min-h-[560px]">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${contact_pic})` }}
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto w-full flex flex-col items-center justify-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 leading-snug text-white drop-shadow-md">
            Get In Touch With
            <br className="hidden sm:block" />
            <span className="text-black text-md sm:text-4xl"> "Amber Web Solution "</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 text-white leading-relaxed font-medium max-w-2xl">
            Ready to elevate your digital presence? Let's discuss how Amber Web Solution can transform your marketing strategy.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center w-full max-w-sm">
            <button onClick={() => setIsPopupOpen(true)}

              className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-medium bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-300 text-white text-sm sm:text-base cursor-pointer"
            >

              Start Conversation
            </button>
            <a
              href="tel:+919355544035"
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-medium border-2 border-white text-white hover:bg-white/10 transition-all duration-300 text-sm sm:text-base"
            >
              <Phone size={18} />
              Call Now
            </a>
          </div>
        </div>
      </section>




      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Why Businesses Choose"
            highlight="Amber Web Solution"
            subtitle="With a proven track record of success across diverse industries, we deliver measurable results that drive growth and maximize return on investment for our clients."
            center
          />

          {/* Main Layout */}
          <div className="flex flex-col lg:flex-row gap-8 items-stretch">
            {/* Left Section (Stats Grid) */}
            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">
                {stats.map(({ icon: Icon, value, label }, index) => (
                  <Card
                    key={index}
                    hover
                    className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col justify-between h-full"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full mb-4 mx-auto">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{value}</h3>
                    <p className="text-gray-600 flex justify-center">{label}</p>
                  </Card>
                ))}
              </div>
            </div>

            {/* Right Section (Contact Form) */}
            <div className="flex-1">
              <Contacthomepage />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Multiple Ways to"
            highlight="Connect"
            subtitle="Choose the most convenient way to reach out to our team of digital marketing experts."
            center
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map(({ icon: Icon, title, desc, content, link }, index) => (
              <Card key={index} hover className="text-center p-6 transform hover:-translate-y-2 border border-gray-100">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{desc}</p>
                {link ? (
                  <a href={link} className="text-blue-600 font-semibold hover:text-purple-600 transition-colors">
                    {content}
                  </a>
                ) : (
                  <div className="text-blue-600 font-semibold whitespace-pre-line">{content}</div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Our"
            highlight="Process"
            subtitle="Our streamlined approach ensures that we fully understand your needs and deliver solutions that align with your business objectives."
            center
          />

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((step) => (
              <Card key={step} hover className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full mb-4 mx-auto">
                  <span className="text-xl font-bold">{step}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {step === 1 && "Discovery & Consultation"}
                  {step === 2 && "Strategy Development"}
                  {step === 3 && "Execution & Optimization"}
                </h3>
                <p className="text-gray-600 text-sm">
                  {step === 1 && "We begin with an in-depth conversation to understand your business goals, target audience, and challenges."}
                  {step === 2 && "Our team creates a comprehensive digital marketing plan with clear objectives, KPIs, and timelines."}
                  {step === 3 && "We implement the approved strategy while continuously monitoring performance and optimizing results."}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-6 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="What Our"
            highlight="Clients Say"
            subtitle="Don't just take our word for it. Here's what businesses like yours have achieved through our partnership."
            center
          />

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ name, company, avatar, content }, index) => (
              <Card key={index} hover className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {avatar}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{name}</h3>
                    <p className="text-sm text-gray-600">{company}</p>
                  </div>
                </div>
                <Quote className="text-blue-500 mb-3" size={20} />
                <p className="text-gray-600 text-sm italic">{content}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}


      {/* FAQ Section */}
      <section className="py-12 md:py-16 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <SectionHeader
            title="Frequently Asked"
            highlight="Questions"
            subtitle="Find answers to the most common questions about our services, process, and how we work with clients."
            center
          />

          {/* Extra helpful info */}

          {/* FAQs */}
          <div className="space-y-3 sm:space-y-4">
            {faqs.map(({ question, answer }, index) => (
              <Card key={index} className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
                <button
                  className="flex justify-between items-center w-full p-3 sm:p-4 text-left font-semibold text-gray-900 hover:bg-gray-100 transition-colors"
                  onClick={() => toggleFAQ(index)}
                >
                  <span className="text-sm sm:text-base">{question}</span>
                  <ChevronDown
                    size={20}
                    className={`transform transition-transform duration-200 ${activeFAQ === index ? 'rotate-180' : ''}`}
                  />
                </button>

                {activeFAQ === index && (
                  <div className="p-3 sm:p-4 border-t border-gray-100 bg-white">
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{answer}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>

          {/* Bottom Call-to-Action */}
          <div className="mt-10 flex justify-center">
            <p className="text-gray-700 text-sm sm:text-base">
              Didn’t find your answer?{" "}
              <button onClick={() => setIsPopupOpen(true)} className="text-blue-600 font-semibold hover:underline">
                Get in touch with us
              </button>
            </p>
          </div>
        </div>
      </section>


      {/* Social Media Section */}
      <section className="py-12 px-6 bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Follow Our Digital Journey
          </h2>
          <p className="text-blue-100 text-sm mb-6 flex justify-center">
            Stay updated with the latest digital marketing trends, insights, and success stories.
          </p>

          <div className="flex justify-center space-x-4 mb-8">
            {socialMedia.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href} target='_blank'
                className="inline-flex items-center justify-center w-10 h-10 bg-white/10 text-white rounded-full hover:bg-white hover:text-blue-900 transform hover:scale-110 transition-all duration-300"
                aria-label={label}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>


        </div>

      </section>
<br/>
      {/* Map Section */}
      <div className="bg-gray-100 py-3">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Visit Our Office
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Come visit us at our office for a personal consultation. Our
              expert team is ready to help plan your perfect pilgrimage.
            </p>
          </div>

          <div className="overflow-hidden flex justify-center mb-4">
            <div className="relative w-[80%] sm:w-[80%] md:w-[70%] h-[50vh]">
              <iframe
                title="Noida Office Location"
                className="w-full h-full rounded-2xl"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1752.462230389002!2d77.37126865803993!3d28.62535674142879!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce540f48e8491%3A0x3de24a0c69a336cc!2sNoida%20One!5e0!3m2!1sen!2sin!4v1718100000000!5m2!1sen!2sin"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>

              {/* Overlay Button */}
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Noida+One,+Sector+62,+Noida,+Uttar+Pradesh+201309"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3"
              >
                <button className="bg-purple-800 text-white px-4 py-2 text-sm sm:text-base rounded-lg hover:bg-purple-600 transition-colors shadow-md">
                  Get Directions
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>


      <br />
      <Quickenquiry
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />

    </div>
  );
};


export default Contact;