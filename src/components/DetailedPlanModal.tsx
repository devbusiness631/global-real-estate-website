import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  BarChart3, 
  Bell, 
  Users, 
  Home, 
  CheckCircle, 
  ArrowRight, 
  Clock, 
  Target,
  TrendingUp,
  Shield,
  Globe,
  Calculator,
  Eye,
  MapPin,
  Brain,
  Coins,
  Wallet,
  Star,
  Award
} from 'lucide-react';

interface DetailedPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  planType: 'market-analysis' | 'saved-searches' | 'agents' | 'properties' | null;
}

const planData = {
  'market-analysis': {
    title: 'Market Analysis Platform',
    icon: BarChart3,
    description: 'Comprehensive market intelligence and analytics platform for global real estate',
    features: [
      {
        title: 'Real-Time Market Data',
        description: 'Access live property prices, trends, and market movements across major global cities',
        icon: TrendingUp,
        benefits: ['Live price tracking', 'Historical data analysis', 'Market trend predictions']
      },
      {
        title: 'Regional Comparisons',
        description: 'Compare property values, rental yields, and growth potential across different regions',
        icon: MapPin,
        benefits: ['City-to-city comparisons', 'Neighborhood analysis', 'Investment hotspot identification']
      },
      {
        title: 'Investment Insights',
        description: 'AI-powered recommendations and risk assessments for property investments',
        icon: Brain,
        benefits: ['ROI calculations', 'Risk assessment', 'Investment recommendations']
      }
    ],
    pricing: {
      basic: { price: 'Free', features: ['Basic market data', 'Limited comparisons', 'Standard reports'] },
      pro: { price: '$99/month', features: ['Advanced analytics', 'Unlimited comparisons', 'AI insights', 'Export data'] },
      enterprise: { price: 'Custom', features: ['API access', 'Custom reports', 'Dedicated support', 'White-label options'] }
    },
    timeline: '2-4 weeks implementation',
    nextSteps: [
      'Sign up for free account',
      'Complete market analysis setup',
      'Access real-time data dashboard',
      'Set up custom alerts and reports'
    ]
  },
  'saved-searches': {
    title: 'Smart Property Alerts',
    icon: Bell,
    description: 'Intelligent property matching and notification system',
    features: [
      {
        title: 'Custom Search Filters',
        description: 'Set detailed criteria for property searches including location, price, size, and amenities',
        icon: Target,
        benefits: ['Advanced filtering', 'Location preferences', 'Price range alerts', 'Property type selection']
      },
      {
        title: 'Instant Notifications',
        description: 'Get notified immediately when properties matching your criteria become available',
        icon: Bell,
        benefits: ['Email notifications', 'SMS alerts', 'Push notifications', 'WhatsApp integration']
      },
      {
        title: 'Market Intelligence',
        description: 'Receive insights about market changes that might affect your search criteria',
        icon: TrendingUp,
        benefits: ['Price trend alerts', 'Market condition updates', 'New listing predictions']
      }
    ],
    pricing: {
      basic: { price: 'Free', features: ['3 saved searches', 'Email notifications', 'Basic filters'] },
      pro: { price: '$49/month', features: ['Unlimited searches', 'SMS alerts', 'Advanced filters', 'Market insights'] },
      premium: { price: '$99/month', features: ['Priority notifications', 'WhatsApp alerts', 'Custom reports', 'Agent matching'] }
    },
    timeline: '1-2 weeks setup',
    nextSteps: [
      'Create your first saved search',
      'Set notification preferences',
      'Configure advanced filters',
      'Start receiving property alerts'
    ]
  },
  'agents': {
    title: 'Expert Agent Network',
    icon: Users,
    description: 'Connect with verified real estate professionals across global markets',
    features: [
      {
        title: 'Verified Professionals',
        description: 'All agents are thoroughly vetted with verified credentials and client reviews',
        icon: Shield,
        benefits: ['Background verification', 'License validation', 'Client testimonials', 'Performance ratings']
      },
      {
        title: 'Local Expertise',
        description: 'Agents specialize in specific areas with deep local market knowledge',
        icon: MapPin,
        benefits: ['Neighborhood expertise', 'Local market insights', 'Cultural understanding', 'Language support']
      },
      {
        title: 'Matching System',
        description: 'AI-powered matching based on your requirements and agent specialties',
        icon: Brain,
        benefits: ['Smart matching', 'Preference learning', 'Success rate tracking', 'Client feedback integration']
      }
    ],
    pricing: {
      basic: { price: 'Free', features: ['Agent directory access', 'Basic contact info', 'Review system'] },
      pro: { price: '$39/month', features: ['Priority matching', 'Direct messaging', 'Video consultations', 'Document assistance'] },
      premium: { price: '$79/month', features: ['Dedicated agent', 'Full transaction support', 'Legal assistance', 'Negotiation support'] }
    },
    timeline: '1-3 days matching',
    nextSteps: [
      'Complete your property requirements',
      'Get matched with suitable agents',
      'Schedule initial consultation',
      'Begin your property search journey'
    ]
  },
  'properties': {
    title: 'Comprehensive Property Database',
    icon: Home,
    description: 'Extensive collection of verified properties across global markets with advanced search capabilities',
    features: [
      {
        title: 'Verified Listings',
        description: 'All properties are verified for accuracy with detailed photos, floor plans, and virtual tours',
        icon: CheckCircle,
        benefits: ['Property verification', 'High-quality photos', 'Virtual tours', 'Accurate descriptions']
      },
      {
        title: 'Advanced Search',
        description: 'Powerful search tools with filters for location, price, size, amenities, and investment potential',
        icon: Calculator,
        benefits: ['Multi-criteria search', 'Map-based browsing', 'Investment calculators', 'Comparison tools']
      },
      {
        title: 'Investment Analysis',
        description: 'Built-in tools to analyze rental yields, ROI, and investment potential for each property',
        icon: TrendingUp,
        benefits: ['ROI calculations', 'Rental yield analysis', 'Market comparisons', 'Investment reports']
      }
    ],
    pricing: {
      basic: { price: 'Free', features: ['Browse all listings', 'Basic search filters', 'Property details'] },
      pro: { price: '$59/month', features: ['Advanced filters', 'Investment analysis', 'Saved properties', 'Market insights'] },
      premium: { price: '$109/month', features: ['Priority access', 'Custom reports', 'Agent consultation', 'Transaction support'] }
    },
    timeline: 'Immediate access',
    nextSteps: [
      'Create your account',
      'Set up search preferences',
      'Browse and save properties',
      'Connect with agents for viewings'
    ]
  }
};

export const DetailedPlanModal: React.FC<DetailedPlanModalProps> = ({ isOpen, onClose, planType }) => {
  if (!planType || !planData[planType]) return null;

  const plan = planData[planType];
  const IconComponent = plan.icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-2xl">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <IconComponent className="h-6 w-6 text-primary" />
            </div>
            {plan.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-8">
          {/* Description */}
          <div className="text-center">
            <p className="text-lg text-muted-foreground">{plan.description}</p>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Key Features</h3>
            <div className="grid md:grid-cols-1 gap-6">
              {plan.features.map((feature, index) => {
                const FeatureIcon = feature.icon;
                return (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <FeatureIcon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold mb-2">{feature.title}</h4>
                          <p className="text-muted-foreground mb-3">{feature.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {feature.benefits.map((benefit, benefitIndex) => (
                              <Badge key={benefitIndex} variant="outline" className="text-xs">
                                {benefit}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Pricing */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Pricing Plans</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {Object.entries(plan.pricing).map(([tier, details]) => (
                <Card key={tier} className={`${tier === 'pro' ? 'ring-2 ring-primary' : ''}`}>
                  <CardContent className="p-6 text-center">
                    <h4 className="font-semibold mb-2 capitalize">{tier}</h4>
                    <div className="text-2xl font-bold text-primary mb-4">{details.price}</div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {details.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Timeline & Next Steps */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Implementation Timeline</h3>
              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                <Clock className="h-5 w-5 text-primary" />
                <span className="font-medium">{plan.timeline}</span>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Next Steps</h3>
              <div className="space-y-2">
                {plan.nextSteps.map((step, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <span className="text-sm">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 border-t">
            <Button size="lg" className="w-full sm:w-auto">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              Learn More
            </Button>
            <Button size="lg" variant="ghost" onClick={onClose} className="w-full sm:w-auto">
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
