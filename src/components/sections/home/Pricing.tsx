'use client';

import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  limitations?: string[];
  popular?: boolean;
  ctaText: string;
  ctaHref: string;
}

interface PricingConfig {
  title: string;
  subtitle: string;
  billingToggle: {
    monthly: string;
    yearly: string;
    yearlyDiscount: string;
  };
  tiers: PricingTier[];
}

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  const config: PricingConfig = {
    title: 'Simple, transparent pricing',
    subtitle: 'Choose the perfect plan for your testing needs. Start free, scale as you grow.',
    billingToggle: {
      monthly: 'Monthly',
      yearly: 'Yearly',
      yearlyDiscount: 'Save 20%',
    },
    tiers: [
      {
        name: 'Free',
        price: '$0',
        period: 'forever',
        description: 'Perfect for getting started with basic testing',
        features: [
          'Up to 100 tests per month',
          'Basic test analytics',
          'Email support',
          'Standard test templates',
          'Community access',
        ],
        ctaText: 'Get Started Free',
        ctaHref: '#signup',
      },
      {
        name: 'Pro',
        price: isYearly ? '$19' : '$24',
        period: 'per month',
        description: 'Advanced features for growing teams',
        features: [
          'Unlimited tests',
          'Advanced analytics & reporting',
          'Priority support',
          'Custom test templates',
          'Team collaboration',
          'API access',
          'Custom integrations',
        ],
        popular: true,
        ctaText: 'Start Pro Trial',
        ctaHref: '#pro-signup',
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: 'pricing',
        description: 'Tailored solutions for large organizations',
        features: [
          'Everything in Pro',
          'Dedicated account manager',
          'Custom SLA',
          'Advanced security features',
          'On-premise deployment',
          'Custom training',
          '24/7 phone support',
        ],
        ctaText: 'Contact Sales',
        ctaHref: '#contact',
      },
    ],
  };

  const handleCtaClick = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.open(href, '_blank');
    }
  };

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-muted p-1 rounded-lg inline-flex items-center">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                !isYearly
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span data-editable="monthlyLabel">{config.billingToggle.monthly}</span>
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 relative ${
                isYearly
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span data-editable="yearlyLabel">{config.billingToggle.yearly}</span>
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                <span data-editable="yearlyDiscount">{config.billingToggle.yearlyDiscount}</span>
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {config.tiers.map((tier, index) => (
            <div
              key={tier.name}
              className={`relative bg-card rounded-2xl border transition-all duration-300 hover:shadow-lg ${
                tier.popular
                  ? 'border-primary shadow-lg scale-105'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8">
                {/* Plan Name */}
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  <span data-editable={`tier${index}Name`}>{tier.name}</span>
                </h3>

                {/* Price */}
                <div className="mb-4">
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold text-foreground">
                      <span data-editable={`tier${index}Price`}>{tier.price}</span>
                    </span>
                    <span className="text-muted-foreground ml-2">
                      <span data-editable={`tier${index}Period`}>/{tier.period}</span>
                    </span>
                  </div>
                  {isYearly && tier.name === 'Pro' && (
                    <div className="text-sm text-muted-foreground mt-1">
                      <span className="line-through">$24</span> per month
                    </div>
                  )}
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-6">
                  <span data-editable={`tier${index}Description`}>{tier.description}</span>
                </p>

                {/* CTA Button */}
                <button
                  onClick={() => handleCtaClick(tier.ctaHref)}
                  data-editable-href={`tier${index}CtaHref`}
                  data-href={tier.ctaHref}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 mb-8 ${
                    tier.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border'
                  }`}
                >
                  <span data-editable={`tier${index}CtaText`}>{tier.ctaText}</span>
                </button>

                {/* Features */}
                <div className="space-y-3">
                  {tier.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground ml-3 text-sm">
                        <span data-editable={`tier${index}Feature${featureIndex}`}>{feature}</span>
                      </span>
                    </div>
                  ))}

                  {tier.limitations?.map((limitation, limitIndex) => (
                    <div key={`limit-${limitIndex}`} className="flex items-start">
                      <X className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground ml-3 text-sm">
                        <span data-editable={`tier${index}Limitation${limitIndex}`}>
                          {limitation}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">Need a custom solution? We're here to help.</p>
          <button
            onClick={() => handleCtaClick('#contact')}
            className="text-primary hover:text-primary/80 font-medium transition-colors duration-200"
          >
            Contact our sales team →
          </button>
        </div>
      </div>
    </section>
  );
}
