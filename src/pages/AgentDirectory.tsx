import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Star,
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Award,
  TrendingUp,
  Users,
  Home,
  Search,
  Filter,
  Calendar,
  Clock,
} from "lucide-react";
import { useState } from "react";

interface Agent {
  id: string;
  name: string;
  title: string;
  company: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  experience: number; // years
  specializations: string[];
  languages: string[];
  location: string;
  propertiesSold: number;
  averageDaysOnMarket: number;
  clientSatisfaction: number;
  bio: string;
  achievements: string[];
  contact: {
    phone: string;
    email: string;
    website?: string;
  };
  availability: {
    status: 'available' | 'busy' | 'offline';
    nextAvailable: string;
  };
  stats: {
    totalSales: number;
    thisYearSales: number;
    averageSalePrice: number;
    topSellingArea: string;
  };
}

const AgentDirectory = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  // Mock agent data
  const agents: Agent[] = [
    {
      id: '1',
      name: 'Alex Johnson',
      title: 'Senior Global Real Estate Consultant',
      company: 'Manhattan Luxury Realty',
      avatar: '/api/placeholder/100/100',
      rating: 4.9,
      reviewCount: 127,
      experience: 12,
      specializations: ['Luxury Apartments', 'Investment Properties', 'International Clients'],
      languages: ['English', 'Spanish'],
      location: 'New York, USA',
      propertiesSold: 156,
      averageDaysOnMarket: 28,
      clientSatisfaction: 98,
      bio: 'Alex specializes in luxury properties in New York and other major global cities. With over 12 years of experience, Alex has helped hundreds of clients find their dream homes and investment properties.',
      achievements: [
        'Top 1% Agent in New York',
        'International Property Specialist',
        'Luxury Home Expert',
        '5-Star Customer Service Award'
      ],
      contact: {
        phone: '+1-212-555-0182',
        email: 'alex@manhattanluxury.com',
        website: 'alexjohnson.global'
      },
      availability: {
        status: 'available',
        nextAvailable: 'Available now'
      },
      stats: {
        totalSales: 245000000,
        thisYearSales: 18000000,
        averageSalePrice: 8500000,
        topSellingArea: 'Upper East Side'
      }
    },
    {
      id: '2',
      name: 'Priya Sharma',
      title: 'Real Estate Investment Advisor',
      company: 'Global Capital Properties',
      avatar: '/api/placeholder/100/100',
      rating: 4.8,
      reviewCount: 89,
      experience: 8,
      specializations: ['Investment Properties', 'Commercial Real Estate', 'Rental Properties'],
      languages: ['English', 'Hindi'],
      location: 'Dubai, UAE',
      propertiesSold: 98,
      averageDaysOnMarket: 35,
      clientSatisfaction: 95,
      bio: 'Priya is an expert in real estate investments with a focus on maximizing returns in fast-growing international markets such as Dubai and Singapore.',
      achievements: [
        'Investment Property Specialist',
        'Commercial Real Estate Expert',
        'Rental Yield Optimizer',
        'Client ROI Champion'
      ],
      contact: {
        phone: '+971-4-555-0123',
        email: 'priya@globalcapital.com'
      },
      availability: {
        status: 'busy',
        nextAvailable: 'Tomorrow 2:00 PM'
      },
      stats: {
        totalSales: 180000000,
        thisYearSales: 32000000,
        averageSalePrice: 6500000,
        topSellingArea: 'Dubai Marina'
      }
    },
    {
      id: '3',
      name: 'Emily Chen',
      title: 'Family Home Specialist',
      company: 'Pacific Heritage Homes',
      avatar: '/api/placeholder/100/100',
      rating: 4.9,
      reviewCount: 156,
      experience: 15,
      specializations: ['Family Homes', 'School Districts', 'Relocation'],
      languages: ['English', 'Mandarin'],
      location: 'Singapore',
      propertiesSold: 203,
      averageDaysOnMarket: 42,
      clientSatisfaction: 97,
      bio: 'Emily has been helping families find their perfect homes across Asia-Pacific for over 15 years. She understands the unique needs of relocating families and local school districts.',
      achievements: [
        'Family Home Expert',
        'Relocation Specialist',
        'School District Advisor',
        'Community Leader'
      ],
      contact: {
        phone: '+65-6123-4567',
        email: 'emily@pacificheritage.com'
      },
      availability: {
        status: 'available',
        nextAvailable: 'Available now'
      },
      stats: {
        totalSales: 165000000,
        thisYearSales: 12000000,
        averageSalePrice: 7200000,
        topSellingArea: 'Orchard Road'
      }
    },
    {
      id: '4',
      name: 'James Parker',
      title: 'Luxury Property Consultant',
      company: 'Harbour Elite Realty',
      avatar: '/api/placeholder/100/100',
      rating: 4.7,
      reviewCount: 73,
      experience: 6,
      specializations: ['Luxury Houses', 'Waterfront Properties', 'New Construction'],
      languages: ['English'],
      location: 'Sydney, Australia',
      propertiesSold: 67,
      averageDaysOnMarket: 38,
      clientSatisfaction: 96,
      bio: 'James specializes in luxury waterfront properties in Sydney and other coastal markets. His attention to detail and market knowledge make him a trusted advisor for high-end clients.',
      achievements: [
        'Luxury Property Expert',
        'Waterfront Specialist',
        'New Construction Advisor',
        'High-End Client Consultant'
      ],
      contact: {
        phone: '+61-2-5550-1234',
        email: 'james@harboureelite.com'
      },
      availability: {
        status: 'offline',
        nextAvailable: 'Monday 9:00 AM'
      },
      stats: {
        totalSales: 120000000,
        thisYearSales: 28000000,
        averageSalePrice: 9500000,
        topSellingArea: 'Harbourfront'
      }
    }
  ];

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         agent.specializations.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase())) ||
                         agent.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSpecialization = selectedSpecialization === "all" || 
                                 agent.specializations.some(spec => spec.toLowerCase().includes(selectedSpecialization.toLowerCase()));
    
    const matchesLocation = selectedLocation === "all" || agent.location.toLowerCase() === selectedLocation.toLowerCase();

    return matchesSearch && matchesSpecialization && matchesLocation;
  });

  const formatCurrency = (amount: number) => {
    return `$${(amount / 1000000).toFixed(1)}M`;
  };

  const getAvailabilityColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'busy': return 'bg-yellow-100 text-yellow-800';
      case 'offline': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Real Estate Agents</h1>
          <p className="text-muted-foreground">
            Connect with our expert real estate professionals
          </p>
        </div>

        {/* Search and Filters */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search agents by name, specialization, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
            <SelectTrigger>
              <SelectValue placeholder="Specialization" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Specializations</SelectItem>
              <SelectItem value="luxury">Luxury Properties</SelectItem>
              <SelectItem value="investment">Investment Properties</SelectItem>
              <SelectItem value="family">Family Homes</SelectItem>
              <SelectItem value="commercial">Commercial Real Estate</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedLocation} onValueChange={setSelectedLocation}>
            <SelectTrigger>
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              <SelectItem value="new york">New York</SelectItem>
              <SelectItem value="dubai">Dubai</SelectItem>
              <SelectItem value="singapore">Singapore</SelectItem>
              <SelectItem value="sydney">Sydney</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Agents Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAgents.map((agent) => (
            <Card key={agent.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={agent.avatar} alt={agent.name} />
                    <AvatarFallback>{agent.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{agent.name}</h3>
                    <p className="text-sm text-muted-foreground">{agent.title}</p>
                    <p className="text-sm text-muted-foreground">{agent.company}</p>
                  </div>
                </div>

                {/* Rating and Reviews */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    {renderStars(agent.rating)}
                  </div>
                  <span className="text-sm font-medium">{agent.rating}</span>
                  <span className="text-sm text-muted-foreground">({agent.reviewCount} reviews)</span>
                </div>

                {/* Specializations */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {agent.specializations.slice(0, 2).map((spec, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {spec}
                    </Badge>
                  ))}
                  {agent.specializations.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{agent.specializations.length - 2} more
                    </Badge>
                  )}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Experience</p>
                    <p className="font-semibold">{agent.experience} years</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Properties Sold</p>
                    <p className="font-semibold">{agent.propertiesSold}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Avg. Days on Market</p>
                    <p className="font-semibold">{agent.averageDaysOnMarket} days</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Client Satisfaction</p>
                    <p className="font-semibold">{agent.clientSatisfaction}%</p>
                  </div>
                </div>

                {/* Availability */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      agent.availability.status === 'available' ? 'bg-green-500' :
                      agent.availability.status === 'busy' ? 'bg-yellow-500' : 'bg-gray-500'
                    }`} />
                    <span className="text-sm text-muted-foreground">
                      {agent.availability.nextAvailable}
                    </span>
                  </div>
                  <Badge className={getAvailabilityColor(agent.availability.status)}>
                    {agent.availability.status}
                  </Badge>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => setSelectedAgent(agent)}
                      >
                        <MessageCircle className="mr-2 h-4 w-4" />
                        View Profile
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-3">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={agent.avatar} alt={agent.name} />
                            <AvatarFallback>{agent.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h2 className="text-xl font-bold">{agent.name}</h2>
                            <p className="text-muted-foreground">{agent.title}</p>
                          </div>
                        </DialogTitle>
                      </DialogHeader>
                      
                      <div className="space-y-6">
                        {/* Bio */}
                        <div>
                          <h3 className="font-semibold mb-2">About</h3>
                          <p className="text-muted-foreground">{agent.bio}</p>
                        </div>

                        {/* Achievements */}
                        <div>
                          <h3 className="font-semibold mb-2">Achievements</h3>
                          <div className="grid md:grid-cols-2 gap-2">
                            {agent.achievements.map((achievement, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <Award className="h-4 w-4 text-yellow-500" />
                                <span className="text-sm">{achievement}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Specializations */}
                        <div>
                          <h3 className="font-semibold mb-2">Specializations</h3>
                          <div className="flex flex-wrap gap-2">
                            {agent.specializations.map((spec, index) => (
                              <Badge key={index} variant="outline">{spec}</Badge>
                            ))}
                          </div>
                        </div>

                        {/* Languages */}
                        <div>
                          <h3 className="font-semibold mb-2">Languages</h3>
                          <div className="flex flex-wrap gap-2">
                            {agent.languages.map((language, index) => (
                              <Badge key={index} variant="secondary">{language}</Badge>
                            ))}
                          </div>
                        </div>

                        {/* Stats */}
                        <div>
                          <h3 className="font-semibold mb-2">Performance Stats</h3>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 border rounded-lg">
                              <p className="text-sm text-muted-foreground">Total Sales</p>
                              <p className="font-bold">{formatCurrency(agent.stats.totalSales)}</p>
                            </div>
                            <div className="p-3 border rounded-lg">
                              <p className="text-sm text-muted-foreground">This Year</p>
                              <p className="font-bold">{formatCurrency(agent.stats.thisYearSales)}</p>
                            </div>
                            <div className="p-3 border rounded-lg">
                              <p className="text-sm text-muted-foreground">Avg. Sale Price</p>
                              <p className="font-bold">${(agent.stats.averageSalePrice / 1000000).toFixed(1)}M</p>
                            </div>
                            <div className="p-3 border rounded-lg">
                              <p className="text-sm text-muted-foreground">Top Area</p>
                              <p className="font-bold">{agent.stats.topSellingArea}</p>
                            </div>
                          </div>
                        </div>

                        {/* Contact */}
                        <div className="flex gap-2 pt-4 border-t">
                          <Button className="flex-1">
                            <Phone className="mr-2 h-4 w-4" />
                            Call Now
                          </Button>
                          <Button variant="outline" className="flex-1">
                            <Mail className="mr-2 h-4 w-4" />
                            Send Email
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button size="sm" className="flex-1">
                    <Phone className="mr-2 h-4 w-4" />
                    Contact
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAgents.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No agents found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or browse all agents
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgentDirectory;
