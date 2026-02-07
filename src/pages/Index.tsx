import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PropertyCard from "@/components/PropertyCard";
import Testimonials from "@/components/Testimonials";
import NewsletterSignup from "@/components/NewsletterSignup";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { properties } from "@/data/properties";
import { 
  ArrowRight, 
  Home, 
  Shield, 
  TrendingUp, 
  MapPin, 
  Calculator, 
  Users, 
  Eye, 
  Bell, 
  BarChart3,
  Target,
  Award,
  Clock,
  CheckCircle,
  Globe,
  Building,
  Heart,
  Star,
  Zap,
  Brain
} from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const featuredProperties = properties.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />

      {/* Introduction Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Welcome to Global Estate</h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Global Estate is your premier destination for discovering exceptional properties around the world. 
              Whether you're looking for a luxury apartment in New York, a waterfront villa in Dubai, 
              or an investment property in Singapore, we provide comprehensive tools and expert guidance 
              to help you make informed real estate decisions in any market.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">Properties Listed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">15+</div>
                <div className="text-muted-foreground">Cities Covered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">98%</div>
                <div className="text-muted-foreground">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful Real Estate Tools</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our comprehensive suite of tools helps you analyze, compare, and make informed decisions 
              about your next property investment or home purchase.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Calculator className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold">Investment Calculator</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Calculate rental yields, ROI, and cash flow projections with our advanced investment analysis tools.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">ROI Analysis</Badge>
                  <Badge variant="outline">Cash Flow</Badge>
                  <Badge variant="outline">Yield Calculator</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold">Market Analysis</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Access real-time market trends, price analytics, and regional comparisons across global real estate markets.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Price Trends</Badge>
                  <Badge variant="outline">Market Insights</Badge>
                  <Badge variant="outline">Forecasts</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold">Neighborhood Insights</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Discover local amenities, demographics, and lifestyle factors that matter to your decision.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Amenities</Badge>
                  <Badge variant="outline">Demographics</Badge>
                  <Badge variant="outline">Lifestyle</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Eye className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-semibold">Virtual Tours</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Experience properties through immersive virtual tours and 360-degree views.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">360° Views</Badge>
                  <Badge variant="outline">Room Navigation</Badge>
                  <Badge variant="outline">Interactive</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <Bell className="h-6 w-6 text-red-600" />
                  </div>
                  <h3 className="text-lg font-semibold">Smart Alerts</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Get notified instantly when properties matching your criteria become available.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Instant Alerts</Badge>
                  <Badge variant="outline">Custom Filters</Badge>
                  <Badge variant="outline">Email & SMS</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                    <Users className="h-6 w-6 text-teal-600" />
                  </div>
                  <h3 className="text-lg font-semibold">Expert Agents</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Connect with verified real estate professionals specializing in your target area.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Verified Agents</Badge>
                  <Badge variant="outline">Local Experts</Badge>
                  <Badge variant="outline">Reviews</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <Brain className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-semibold">AI Investment Analysis</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Get intelligent insights and recommendations powered by advanced AI algorithms.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Smart Analysis</Badge>
                  <Badge variant="outline">Risk Assessment</Badge>
                  <Badge variant="outline">Price Predictions</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
              </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Why Choose Global Estate?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                We're not just another property listing site. We're your comprehensive real estate 
                platform designed to empower your property decisions with data, insights, and expert guidance.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Data-Driven Decisions</h3>
                    <p className="text-muted-foreground">
                      Make informed choices with comprehensive market data, property valuations, and investment analysis.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Globe className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Global Coverage</h3>
                    <p className="text-muted-foreground">
                      From New York and London to Dubai and Singapore, we cover major real estate hubs across the globe.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Zap className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Advanced Technology</h3>
                    <p className="text-muted-foreground">
                      Experience cutting-edge features like virtual tours, AI-powered valuations, and smart property matching.
                    </p>
                  </div>
            </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Award className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Trusted by Thousands</h3>
                    <p className="text-muted-foreground">
                      Join thousands of satisfied clients who have found their perfect property through our platform.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Card className="text-center p-6">
                <Building className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-2xl font-bold mb-1">500+</div>
                <div className="text-sm text-muted-foreground">Properties</div>
              </Card>
              <Card className="text-center p-6">
                <Users className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-2xl font-bold mb-1">2,500+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </Card>
              <Card className="text-center p-6">
                <MapPin className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-2xl font-bold mb-1">15+</div>
                <div className="text-sm text-muted-foreground">Cities</div>
              </Card>
              <Card className="text-center p-6">
                <Star className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-2xl font-bold mb-1">4.9</div>
                <div className="text-sm text-muted-foreground">Rating</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access to Tools Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Get Started Today</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our powerful tools and start your property journey with confidence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link to="/market-analysis">
              <Card className="hover:shadow-lg transition-all cursor-pointer group">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <BarChart3 className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Market Analysis</h3>
                  <p className="text-muted-foreground text-sm">
                    View trends and insights
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link to="/saved-searches">
              <Card className="hover:shadow-lg transition-all cursor-pointer group">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Bell className="h-8 w-8 text-red-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Saved Searches</h3>
                  <p className="text-muted-foreground text-sm">
                    Set up property alerts
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link to="/agents">
              <Card className="hover:shadow-lg transition-all cursor-pointer group">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Users className="h-8 w-8 text-teal-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Find Agents</h3>
                  <p className="text-muted-foreground text-sm">
                    Connect with experts
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link to="/properties">
              <Card className="hover:shadow-lg transition-all cursor-pointer group">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Home className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Browse Properties</h3>
                  <p className="text-muted-foreground text-sm">
                    Explore all listings
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2">Featured Properties</h2>
              <p className="text-muted-foreground">Handpicked premium listings</p>
            </div>
            <Link to="/properties">
              <Button size="lg" variant="outline">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Platform Benefits Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Your Complete Real Estate Solution</h2>
            <p className="text-xl text-muted-foreground mb-12">
              From initial research to final purchase, Global Estate provides everything you need 
              for a successful property transaction in any major market.
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Research</h3>
                <p className="text-muted-foreground text-sm">
                  Market analysis and neighborhood insights
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calculator className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Analyze</h3>
                <p className="text-muted-foreground text-sm">
                  Investment calculations and valuations
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Explore</h3>
                <p className="text-muted-foreground text-sm">
                  Virtual tours and property inspections
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Purchase</h3>
                <p className="text-muted-foreground text-sm">
                  Expert guidance and support
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-luxury-gradient text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Find Your Dream Home?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Start exploring our curated collection of properties across global markets with our advanced tools
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/properties">
            <Button size="lg" variant="secondary" className="text-lg h-14 px-8">
              Browse All Properties
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
            <Link to="/market-analysis">
              <Button size="lg" variant="outline" className="text-lg h-14 px-8 bg-transparent border-white text-white hover:bg-white hover:text-primary">
                View Market Analysis
                <BarChart3 className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Newsletter */}
      <NewsletterSignup />

      {/* Footer */}
      <footer className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-foreground">
                  <Home className="h-5 w-5 text-primary" />
                </div>
                <span className="text-xl font-bold">Global Estate</span>
              </div>
              <p className="text-primary-foreground/80 text-sm mb-4">
                Your premier destination for discovering exceptional properties around the world.
              </p>
              <div className="flex gap-2">
                <Badge variant="secondary" className="text-xs">Verified Properties</Badge>
                <Badge variant="secondary" className="text-xs">Expert Agents</Badge>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li><Link to="/properties" className="hover:text-primary-foreground">Browse Properties</Link></li>
                <li><Link to="/market-analysis" className="hover:text-primary-foreground">Market Analysis</Link></li>
                <li><Link to="/saved-searches" className="hover:text-primary-foreground">Saved Searches</Link></li>
                <li><Link to="/agents" className="hover:text-primary-foreground">Find Agents</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Tools</h3>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>Investment Calculator</li>
                <li>Property Valuation</li>
                <li>Virtual Tours</li>
                <li>Neighborhood Insights</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>Contact Us</li>
                <li>Help Center</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-primary-foreground/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-primary-foreground/80">
                © 2025 Global Estate. All rights reserved.
              </p>
              <div className="flex items-center gap-4 text-sm text-primary-foreground/80">
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  4.9/5 Rating
                </span>
                <span>•</span>
                <span>Trusted by 2,500+ clients</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
