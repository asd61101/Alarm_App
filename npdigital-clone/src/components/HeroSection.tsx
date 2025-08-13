import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description?: string;
  primaryAction?: {
    text: string;
    href: string;
  };
  secondaryAction?: {
    text: string;
    href: string;
  };
  backgroundImage?: string;
  overlay?: boolean;
  centered?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  description,
  primaryAction,
  secondaryAction,
  backgroundImage,
  overlay = true,
  centered = true,
  size = 'lg'
}) => {
  const sizeClasses = {
    sm: 'py-16 sm:py-20',
    md: 'py-20 sm:py-24',
    lg: 'py-24 sm:py-32',
    xl: 'py-32 sm:py-40'
  };

  const titleSizes = {
    sm: 'text-3xl sm:text-4xl lg:text-5xl',
    md: 'text-4xl sm:text-5xl lg:text-6xl',
    lg: 'text-5xl sm:text-6xl lg:text-7xl',
    xl: 'text-6xl sm:text-7xl lg:text-8xl'
  };

  return (
    <section 
      className={`relative ${sizeClasses[size]} overflow-hidden`}
      style={backgroundImage ? {
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      } : undefined}
    >
      {/* Background Gradient */}
      {!backgroundImage && (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50" />
      )}
      
      {/* Overlay */}
      {overlay && backgroundImage && (
        <div className="absolute inset-0 bg-black/40" />
      )}
      
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-purple-400/20 to-blue-600/20 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className={`${centered ? 'text-center' : ''} max-w-4xl ${centered ? 'mx-auto' : ''}`}>
          {subtitle && (
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-8">
              {subtitle}
            </div>
          )}
          
          <h1 className={`${titleSizes[size]} font-bold font-display tracking-tight mb-8 ${
            backgroundImage ? 'text-white' : 'text-gray-900'
          }`}>
            {title}
          </h1>
          
          {description && (
            <p className={`text-xl leading-relaxed mb-10 ${
              backgroundImage ? 'text-gray-200' : 'text-gray-600'
            } ${centered ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}>
              {description}
            </p>
          )}
          
          {(primaryAction || secondaryAction) && (
            <div className={`flex flex-col sm:flex-row gap-4 ${centered ? 'justify-center' : ''}`}>
              {primaryAction && (
                <a
                  href={primaryAction.href}
                  className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2 group"
                >
                  <span>{primaryAction.text}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              )}
              
              {secondaryAction && (
                <a
                  href={secondaryAction.href}
                  className={`btn-secondary text-lg px-8 py-4 inline-flex items-center space-x-2 ${
                    backgroundImage ? 'bg-white/10 border-white/20 text-white hover:bg-white/20' : ''
                  }`}
                >
                  <span>{secondaryAction.text}</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg 
          viewBox="0 0 1200 120" 
          fill="none" 
          className="w-full h-auto text-white"
        >
          <path 
            d="M0,120 L0,60 Q300,0 600,60 T1200,60 L1200,120 Z" 
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;