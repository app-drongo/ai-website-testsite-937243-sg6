'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, CheckCircle } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  const config = {
    title: 'Build Your Website Test',
    subtitle: 'The Ultimate Testing Platform',
    description:
      'Create, test, and deploy your website with confidence. Our comprehensive testing suite ensures your site performs flawlessly across all devices and browsers.',
    ctaText: 'Start Testing Now',
    ctaHref: '#pricing',
    secondaryCtaText: 'Watch Demo',
    features: [
      'Cross-browser compatibility',
      'Performance optimization',
      'Mobile responsiveness',
      'SEO analysis',
    ],
    stats: [
      { value: '99.9%', label: 'Uptime' },
      { value: '50ms', label: 'Response Time' },
      { value: '10k+', label: 'Tests Run' },
    ],
  };

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentFeature(prev => (prev + 1) % config.features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [config.features.length]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(120,119,198,0.05),transparent_50%)]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <CheckCircle className="w-4 h-4 mr-2" />
              <span data-editable="badge">Now in Beta</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                <span data-editable="title">{config.title}</span>
              </h1>
              <p className="text-xl sm:text-2xl text-primary font-semibold">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Rotating Features */}
            <div className="flex items-center space-x-3 h-8">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="text-foreground font-medium transition-all duration-500">
                {config.features[currentFeature]}
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection(config.ctaHref)}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="group inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200 hover:scale-105 hover:shadow-lg"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>

              <button className="group inline-flex items-center justify-center px-8 py-4 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/80 transition-all duration-200">
                <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              {config.stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-foreground">
                    <span data-editable={`stat${index}Value`}>{stat.value}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span data-editable={`stat${index}Label`}>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Visual */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Main Card */}
            <div className="relative bg-card border border-border rounded-2xl p-8 shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-destructive"></div>
                  <div className="w-3 h-3 rounded-full bg-chart-4"></div>
                  <div className="w-3 h-3 rounded-full bg-chart-2"></div>
                </div>
                <div className="text-xs text-muted-foreground font-mono">website-test.com</div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <div className="h-4 bg-primary/20 rounded animate-pulse"></div>
                <div className="h-4 bg-muted rounded animate-pulse delay-100"></div>
                <div className="h-4 bg-accent/30 rounded animate-pulse delay-200 w-3/4"></div>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="h-20 bg-primary/10 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-primary" />
                  </div>
                  <div className="h-20 bg-chart-2/10 rounded-lg flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-chart-2 animate-pulse"></div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full flex items-center justify-center animate-bounce">
                <CheckCircle className="w-5 h-5 text-primary-foreground" />
              </div>

              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-chart-2 rounded-full flex items-center justify-center animate-pulse">
                <Play className="w-6 h-6 text-white" />
              </div>
            </div>

            {/* Background Decorations */}
            <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute -z-10 top-1/4 right-1/4 w-32 h-32 bg-accent/10 rounded-full blur-2xl animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
