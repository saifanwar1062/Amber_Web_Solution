import React from 'react';

const Amber Web SolutionEmailMarketing = () => {
  return (
    <div className="font-sans text-gray-800">
      {/* Navigation */}
      <nav className="bg-white shadow-md py-4 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-600">Amber Web Solution</div>
          <div className="hidden md:flex space-x-8">
            <a href="#services" className="hover:text-blue-600 transition">Services</a>
            <a href="#about" className="hover:text-blue-600 transition">About</a>
            <a href="#process" className="hover:text-blue-600 transition">Process</a>
            <a href="#contact" className="hover:text-blue-600 transition">Contact</a>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-500 to-purple-600 py-20 px-6">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-10 md:mb-0 text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Email Marketing & Lead Nurturing Solutions</h1>
            <p className="text-lg mb-8 text-justify">
              Drive engagement and conversions with our targeted email marketing strategies. 
              We help businesses build meaningful connections with their audience through 
              personalized content and automated nurturing campaigns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Explore Services
              </button>
              <button className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
                Contact Us
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img 
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
              alt="Email Marketing Visualization" 
              className="rounded-lg shadow-xl w-full max-w-md"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 px-6 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Email Marketing Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-blue-600 text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-justify">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Process</h2>
          <div className="flex flex-col space-y-12">
            {processSteps.map((step, index) => (
              <div key={index} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}>
                <div className="md:w-1/2">
                  <img 
                    src={step.image} 
                    alt={step.title} 
                    className="rounded-lg shadow-md w-full"
                  />
                </div>
                <div className="md:w-1/2">
                  <div className="text-2xl font-bold text-blue-600 mb-2">Step {index + 1}</div>
                  <h3 className="text-2xl font-semibold mb-4">{step.title}</h3>
                  <p className="text-justify">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-blue-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Email Marketing?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto text-justify">
            Let us help you create meaningful connections with your audience and drive measurable results through strategic email marketing and lead nurturing campaigns.
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-100 transition">
            Get Started Today
          </button>
        </div>
      </section>

     
    </div>
  );
};

// Data for services
const services = [
  {
    icon: "📧",
    title: "Email Campaigns",
    description: "Create engaging email campaigns that convert leads into customers. Our targeted approach ensures your message reaches the right audience at the right time."
  },
  {
    icon: "🌱",
    title: "Lead Nurturing",
    description: "Develop relationships with potential customers through every stage of the buyer's journey. Our nurturing strategies keep your brand top-of-mind until they're ready to purchase."
  },
  {
    icon: "⚙️",
    title: "Automation",
    description: "Save time and increase efficiency with our automated email workflows. Set up triggered responses based on user behavior to deliver personalized content automatically."
  },
  {
    icon: "📊",
    title: "Analytics & Reporting",
    description: "Gain valuable insights into your campaign performance with detailed analytics. Track opens, clicks, conversions, and ROI to optimize your marketing strategy."
  },
  {
    icon: "🎯",
    title: "Segmentation",
    description: "Divide your audience into specific segments based on demographics, behavior, or engagement levels to deliver more targeted and relevant content."
  },
  {
    icon: "✉️",
    title: "Template Design",
    description: "Get professionally designed email templates that are responsive, on-brand, and optimized for maximum engagement across all devices and email clients."
  }
];

// Data for process steps
const processSteps = [
  {
    title: "Strategy Development",
    description: "We begin by understanding your business goals, target audience, and current marketing efforts. Our team develops a comprehensive email marketing strategy tailored to your specific needs and objectives.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Content Creation",
    description: "Our creative team develops engaging, valuable content that resonates with your audience. From compelling subject lines to persuasive body copy, we craft messages that drive action and build relationships.",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Implementation & Automation",
    description: "We set up automated workflows that deliver the right message to the right person at the right time. Our technical experts ensure seamless integration with your existing systems and platforms.",
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Analysis & Optimization",
    description: "We continuously monitor campaign performance, test different approaches, and optimize based on data-driven insights. Our detailed reporting keeps you informed about ROI and key metrics.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

export default Amber Web SolutionEmailMarketing;