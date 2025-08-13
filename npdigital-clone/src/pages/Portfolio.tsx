import React, { useState } from 'react';
import HeroSection from '../components/HeroSection';
import { ExternalLink, ArrowRight, TrendingUp, Users, Target } from 'lucide-react';

const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'seo', label: 'SEO' },
    { id: 'web-dev', label: 'Web Development' },
    { id: 'content', label: 'Content Marketing' },
    { id: 'paid-media', label: 'Paid Media' }
  ];

  const projects = [
    {
      id: 1,
      title: 'TechStart Website Redesign',
      category: 'web-dev',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      description: 'Complete website redesign and development for a growing tech startup, resulting in 300% increase in conversions.',
      client: 'TechStart Inc.',
      results: [
        { metric: 'Conversion Rate', value: '+300%' },
        { metric: 'Page Load Speed', value: '+65%' },
        { metric: 'Mobile Traffic', value: '+150%' }
      ],
      link: '#',
      tags: ['React', 'Performance', 'UX/UI']
    },
    {
      id: 2,
      title: 'E-commerce SEO Campaign',
      category: 'seo',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      description: 'Comprehensive SEO strategy for online retailer that doubled organic traffic and increased revenue by 180%.',
      client: 'ShopSmart',
      results: [
        { metric: 'Organic Traffic', value: '+200%' },
        { metric: 'Keyword Rankings', value: '+85%' },
        { metric: 'Revenue', value: '+180%' }
      ],
      link: '#',
      tags: ['Technical SEO', 'Content Strategy', 'Link Building']
    },
    {
      id: 3,
      title: 'B2B Content Marketing',
      category: 'content',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      description: 'Content marketing strategy that established thought leadership and generated 500% more qualified leads.',
      client: 'BusinessPro',
      results: [
        { metric: 'Lead Generation', value: '+500%' },
        { metric: 'Blog Traffic', value: '+250%' },
        { metric: 'Brand Awareness', value: '+120%' }
      ],
      link: '#',
      tags: ['Blog Strategy', 'Thought Leadership', 'Lead Generation']
    },
    {
      id: 4,
      title: 'Google Ads Optimization',
      category: 'paid-media',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
      description: 'Optimized Google Ads campaigns reducing cost-per-acquisition by 60% while increasing conversion volume.',
      client: 'GrowthCorp',
      results: [
        { metric: 'Cost per Acquisition', value: '-60%' },
        { metric: 'Conversion Volume', value: '+140%' },
        { metric: 'ROAS', value: '+220%' }
      ],
      link: '#',
      tags: ['Google Ads', 'Campaign Optimization', 'ROAS']
    },
    {
      id: 5,
      title: 'SaaS Platform Launch',
      category: 'web-dev',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      description: 'Full-stack development and launch strategy for a new SaaS platform, achieving 1000+ users in first month.',
      client: 'CloudSolutions',
      results: [
        { metric: 'User Acquisition', value: '1000+' },
        { metric: 'App Performance', value: '99.9%' },
        { metric: 'User Retention', value: '85%' }
      ],
      link: '#',
      tags: ['SaaS', 'Full-Stack', 'User Experience']
    },
    {
      id: 6,
      title: 'Local SEO Domination',
      category: 'seo',
      image: 'https://images.unsplash.com/photo-1564069114553-7215e1ff1890?w=600&h=400&fit=crop',
      description: 'Local SEO strategy that helped a restaurant chain dominate local search results across 15 locations.',
      client: 'Taste Buds Restaurant',
      results: [
        { metric: 'Local Rankings', value: '#1' },
        { metric: 'Store Visits', value: '+75%' },
        { metric: 'Online Orders', value: '+200%' }
      ],
      link: '#',
      tags: ['Local SEO', 'Multi-location', 'Restaurant Industry']
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div>
      {/* Hero Section */}
      <HeroSection
        title="Our Success Stories"
        description="Discover how we've helped businesses achieve remarkable growth through innovative digital marketing strategies and cutting-edge web development."
        size="md"
        primaryAction={{
          text: 'Start Your Project',
          href: '/contact'
        }}
        secondaryAction={{
          text: 'View All Work',
          href: '#portfolio'
        }}
      />

      {/* Portfolio Section */}
      <section id="portfolio" className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-lg text-gray-900 mb-6">Featured Projects</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
              Explore our portfolio of successful projects across various industries and digital marketing disciplines.
            </p>
            
            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeFilter === filter.id
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
          
          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="card overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <a
                    href={project.link}
                    className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-blue-600 hover:text-white"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                      {project.client}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Results */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {project.results.map((result, index) => (
                      <div key={index} className="text-center">
                        <div className="text-lg font-bold text-blue-600">{result.value}</div>
                        <div className="text-xs text-gray-500">{result.metric}</div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <a
                    href={project.link}
                    className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="section-padding bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="heading-lg text-gray-900 mb-6">Our Impact by Numbers</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These metrics represent the collective success of our partnerships with clients across various industries.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: TrendingUp, number: '250%', label: 'Average Traffic Increase' },
              { icon: Users, number: '500+', label: 'Projects Completed' },
              { icon: Target, number: '300%', label: 'Average ROI Improvement' },
              { icon: TrendingUp, number: '95%', label: 'Client Retention Rate' }
            ].map((stat, index) => {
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

      {/* Testimonial */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
                alt="Client testimonial"
                className="w-20 h-20 rounded-full mx-auto mb-6"
              />
              <blockquote className="text-2xl font-medium text-gray-900 mb-6">
                "Working with NP Digital transformed our entire business. Their strategic approach and execution excellence helped us achieve growth we never thought possible."
              </blockquote>
              <div className="text-gray-600">
                <div className="font-semibold">Michael Chen</div>
                <div>CEO, TechStart Inc.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container text-center">
          <h2 className="heading-lg mb-6">Ready to Be Our Next Success Story?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss how we can help your business achieve similar results and drive meaningful growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary bg-white text-blue-600 hover:bg-gray-100">
              Start Your Project
            </a>
            <a href="/about" className="btn-secondary border-white text-white hover:bg-white/10">
              Learn About Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;