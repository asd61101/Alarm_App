import React from 'react';
import HeroSection from '../components/HeroSection';
import ServiceCard from '../components/ServiceCard';
import { 
  Search, 
  PenTool, 
  Target, 
  Code, 
  BarChart3, 
  Users, 
  Award, 
  TrendingUp,
  CheckCircle,
  Star,
  Quote
} from 'lucide-react';

const Home: React.FC = () => {
  const services = [
    {
      icon: Search,
      title: 'SEO Optimization',
      description: 'Boost your search rankings and organic traffic with our proven SEO strategies and techniques.',
      features: ['Keyword Research', 'On-Page SEO', 'Technical SEO', 'Link Building'],
      link: '/services/seo'
    },
    {
      icon: PenTool,
      title: 'Content Marketing',
      description: 'Create compelling content that engages your audience and drives conversions.',
      features: ['Content Strategy', 'Blog Writing', 'Social Media Content', 'Video Content'],
      link: '/services/content-marketing'
    },
    {
      icon: Target,
      title: 'Paid Media',
      description: 'Maximize your ROI with targeted advertising campaigns across all major platforms.',
      features: ['Google Ads', 'Facebook Ads', 'LinkedIn Ads', 'Campaign Optimization'],
      link: '/services/paid-media'
    },
    {
      icon: Code,
      title: 'Web Development',
      description: 'Build fast, responsive, and user-friendly websites that convert visitors into customers.',
      features: ['Responsive Design', 'E-commerce', 'Performance Optimization', 'CMS Integration'],
      link: '/services/web-development'
    },
    {
      icon: BarChart3,
      title: 'Digital Strategy',
      description: 'Develop comprehensive digital strategies that align with your business goals.',
      features: ['Market Analysis', 'Competitor Research', 'Growth Planning', 'ROI Tracking'],
      link: '/services/digital-strategy'
    },
    {
      icon: Users,
      title: 'Social Media Marketing',
      description: 'Build and engage your community across all social media platforms.',
      features: ['Social Strategy', 'Community Management', 'Influencer Marketing', 'Social Advertising'],
      link: '/services/social-media'
    }
  ];

  const stats = [
    { icon: Users, number: '500+', label: 'Happy Clients' },
    { icon: Award, number: '1000+', label: 'Projects Completed' },
    { icon: TrendingUp, number: '300%', label: 'Average Growth' },
    { icon: Star, number: '4.9/5', label: 'Client Rating' }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      position: 'CEO, TechStart',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      content: 'NP Digital transformed our online presence completely. Our website traffic increased by 250% in just 6 months, and our conversion rates have never been better.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      position: 'Marketing Director, GrowthCorp',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      content: 'The team at NP Digital is exceptional. Their strategic approach to digital marketing helped us achieve our revenue goals ahead of schedule.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      position: 'Founder, EcoSolutions',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      content: 'Working with NP Digital was a game-changer for our business. Their expertise in SEO and content marketing delivered results beyond our expectations.',
      rating: 5
    }
  ];

  const features = [
    {
      title: 'Data-Driven Approach',
      description: 'Every decision we make is backed by comprehensive data analysis and industry insights.'
    },
    {
      title: 'Proven Track Record',
      description: 'Over 500 successful campaigns and a 95% client retention rate speak to our expertise.'
    },
    {
      title: '24/7 Support',
      description: 'Our dedicated team is always available to address your questions and concerns.'
    },
    {
      title: 'Custom Solutions',
      description: 'We tailor our strategies to meet your unique business needs and objectives.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <HeroSection
        subtitle="Leading Digital Marketing Agency"
        title={
          <>
            Grow Your Business with{' '}
            <span className="gradient-text">Digital Excellence</span>
          </>
        }
        description="We help businesses achieve remarkable growth through innovative digital marketing strategies, cutting-edge web development, and data-driven solutions that deliver measurable results."
        primaryAction={{
          text: 'Get Started Today',
          href: '/contact'
        }}
        secondaryAction={{
          text: 'View Our Work',
          href: '/portfolio'
        }}
        size="xl"
      />

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-lg text-gray-900 mb-6">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer comprehensive digital marketing solutions to help your business thrive in the digital landscape.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                features={service.features}
                link={service.link}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="heading-lg text-gray-900 mb-6">
                Why Choose <span className="gradient-text">NP Digital</span>?
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                With over a decade of experience in digital marketing, we've helped hundreds of businesses 
                achieve their online goals. Our team of experts combines creativity with data-driven strategies 
                to deliver exceptional results.
              </p>
              
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8">
                <a href="/about" className="btn-primary">
                  Learn More About Us
                </a>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-w-4 aspect-h-3">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
                  alt="Team collaboration"
                  className="rounded-lg shadow-xl object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg opacity-20 blur-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-lg text-gray-900 mb-6">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our clients have to say about working with us.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card p-8">
                <Quote className="w-10 h-10 text-blue-500 mb-6" />
                <p className="text-gray-700 mb-6 leading-relaxed">{testimonial.content}</p>
                
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-gray-600 text-sm">{testimonial.position}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container text-center">
          <h2 className="heading-lg mb-6">Ready to Grow Your Business?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss how we can help you achieve your digital marketing goals and drive real results for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary bg-white text-blue-600 hover:bg-gray-100">
              Get Free Consultation
            </a>
            <a href="/portfolio" className="btn-secondary border-white text-white hover:bg-white/10">
              View Our Portfolio
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;