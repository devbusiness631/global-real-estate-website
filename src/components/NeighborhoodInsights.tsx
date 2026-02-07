import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MapPin,
  School,
  ShoppingBag,
  Train,
  Hospital,
  TreePine,
  Users,
  Car,
  Clock,
  Star,
  TrendingUp,
  Coffee,
  Utensils,
  Building,
} from "lucide-react";
import { useState } from "react";

interface NeighborhoodData {
  demographics: {
    population: number;
    averageAge: number;
    householdIncome: number;
    educationLevel: string;
  };
  amenities: {
    schools: Array<{
      name: string;
      type: 'elementary' | 'middle' | 'high' | 'university';
      rating: number;
      distance: number;
    }>;
    shopping: Array<{
      name: string;
      type: 'mall' | 'supermarket' | 'convenience' | 'restaurant';
      distance: number;
    }>;
    transportation: Array<{
      name: string;
      type: 'train' | 'bus' | 'subway';
      distance: number;
      frequency: string;
    }>;
    healthcare: Array<{
      name: string;
      type: 'hospital' | 'clinic' | 'pharmacy';
      distance: number;
    }>;
  };
  lifestyle: {
    walkability: number; // 0-100
    safety: number; // 0-100
    greenSpace: number; // 0-100
    noiseLevel: 'low' | 'medium' | 'high';
    familyFriendly: boolean;
  };
  market: {
    averagePrice: number;
    pricePerSqm: number;
    appreciation: number;
    rentalYield: number;
    daysOnMarket: number;
  };
}

interface NeighborhoodInsightsProps {
  address: string;
  prefecture: string;
  city: string;
}

const NeighborhoodInsights = ({ address, prefecture, city }: NeighborhoodInsightsProps) => {
  const [open, setOpen] = useState(false);

  // Mock neighborhood data
  const neighborhoodData: NeighborhoodData = {
    demographics: {
      population: 45000,
      averageAge: 38,
      householdIncome: 180000,
      educationLevel: 'High'
    },
    amenities: {
      schools: [
        { name: 'International Academy', type: 'elementary', rating: 4.5, distance: 0.3 },
        { name: 'Central Junior High', type: 'middle', rating: 4.2, distance: 0.8 },
        { name: 'Metropolitan High School', type: 'high', rating: 4.3, distance: 1.2 },
        { name: 'Global University', type: 'university', rating: 4.8, distance: 2.1 }
      ],
      shopping: [
        { name: 'Central City Mall', type: 'mall', distance: 0.5 },
        { name: 'Gourmet Market', type: 'supermarket', distance: 0.4 },
        { name: '24/7 Convenience', type: 'convenience', distance: 0.2 },
        { name: 'Harborfront Dining District', type: 'restaurant', distance: 1.8 }
      ],
      transportation: [
        { name: 'Central Station', type: 'train', distance: 0.6, frequency: 'Every 2-3 min' },
        { name: 'City Metro Hub', type: 'train', distance: 0.9, frequency: 'Every 5 min' },
        { name: 'Bus Stop 42', type: 'bus', distance: 0.3, frequency: 'Every 10 min' }
      ],
      healthcare: [
        { name: 'Metropolitan Medical Center', type: 'hospital', distance: 1.2 },
        { name: 'City Family Clinic', type: 'clinic', distance: 0.7 },
        { name: 'Main Street Pharmacy', type: 'pharmacy', distance: 0.4 }
      ]
    },
    lifestyle: {
      walkability: 85,
      safety: 92,
      greenSpace: 35,
      noiseLevel: 'medium',
      familyFriendly: true
    },
    market: {
      averagePrice: 4500000,
      pricePerSqm: 12000,
      appreciation: 12.5,
      rentalYield: 3.2,
      daysOnMarket: 42
    }
  };

  const getIconForType = (type: string) => {
    const iconMap: { [key: string]: any } = {
      elementary: School,
      middle: School,
      high: School,
      university: School,
      mall: ShoppingBag,
      supermarket: ShoppingBag,
      convenience: ShoppingBag,
      restaurant: Utensils,
      train: Train,
      bus: Car,
      subway: Train,
      hospital: Hospital,
      clinic: Hospital,
      pharmacy: Hospital,
    };
    return iconMap[type] || MapPin;
  };

  const getTypeColor = (type: string) => {
    const colorMap: { [key: string]: string } = {
      elementary: 'bg-blue-100 text-blue-800',
      middle: 'bg-green-100 text-green-800',
      high: 'bg-purple-100 text-purple-800',
      university: 'bg-yellow-100 text-yellow-800',
      mall: 'bg-pink-100 text-pink-800',
      supermarket: 'bg-green-100 text-green-800',
      convenience: 'bg-orange-100 text-orange-800',
      restaurant: 'bg-red-100 text-red-800',
      train: 'bg-blue-100 text-blue-800',
      bus: 'bg-green-100 text-green-800',
      subway: 'bg-purple-100 text-purple-800',
      hospital: 'bg-red-100 text-red-800',
      clinic: 'bg-blue-100 text-blue-800',
      pharmacy: 'bg-green-100 text-green-800',
    };
    return colorMap[type] || 'bg-gray-100 text-gray-800';
  };

  const formatCurrency = (amount: number) => {
    return `$${(amount / 1000000).toFixed(1)}M`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getNoiseLevelColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="lg" className="w-full">
          <MapPin className="mr-2 h-4 w-4" />
          Neighborhood Insights
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Neighborhood Analysis</DialogTitle>
          <DialogDescription>
            Comprehensive insights about {city}, {prefecture}
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="overview" className="mt-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="amenities">Amenities</TabsTrigger>
            <TabsTrigger value="lifestyle">Lifestyle</TabsTrigger>
            <TabsTrigger value="market">Market Data</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Demographics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Demographics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-primary">
                      {neighborhoodData.demographics.population.toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">Population</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-primary">
                      {neighborhoodData.demographics.averageAge}
                    </div>
                    <div className="text-sm text-muted-foreground">Average Age</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-primary">
                      {formatCurrency(neighborhoodData.demographics.householdIncome)}
                    </div>
                    <div className="text-sm text-muted-foreground">Household Income</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-primary">
                      {neighborhoodData.demographics.educationLevel}
                    </div>
                    <div className="text-sm text-muted-foreground">Education Level</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className={`text-3xl font-bold ${getScoreColor(neighborhoodData.lifestyle.walkability)}`}>
                    {neighborhoodData.lifestyle.walkability}
                  </div>
                  <div className="text-sm text-muted-foreground">Walkability Score</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className={`text-3xl font-bold ${getScoreColor(neighborhoodData.lifestyle.safety)}`}>
                    {neighborhoodData.lifestyle.safety}
                  </div>
                  <div className="text-sm text-muted-foreground">Safety Score</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className={`text-3xl font-bold ${getScoreColor(neighborhoodData.lifestyle.greenSpace)}`}>
                    {neighborhoodData.lifestyle.greenSpace}
                  </div>
                  <div className="text-sm text-muted-foreground">Green Space Score</div>
                </CardContent>
              </Card>
            </div>

            {/* Lifestyle Indicators */}
            <Card>
              <CardHeader>
                <CardTitle>Lifestyle Indicators</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Noise Level</span>
                    <Badge className={getNoiseLevelColor(neighborhoodData.lifestyle.noiseLevel)}>
                      {neighborhoodData.lifestyle.noiseLevel}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Family Friendly</span>
                    <Badge variant={neighborhoodData.lifestyle.familyFriendly ? 'default' : 'secondary'}>
                      {neighborhoodData.lifestyle.familyFriendly ? 'Yes' : 'No'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="amenities" className="space-y-6">
            {/* Schools */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <School className="h-5 w-5" />
                  Schools & Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {neighborhoodData.amenities.schools.map((school, index) => {
                    const Icon = getIconForType(school.type);
                    return (
                      <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <Icon className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <div className="font-medium">{school.name}</div>
                            <div className="text-sm text-muted-foreground">{school.distance}km away</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getTypeColor(school.type)}>
                            {school.type}
                          </Badge>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium">{school.rating}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Shopping & Dining */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5" />
                  Shopping & Dining
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {neighborhoodData.amenities.shopping.map((shop, index) => {
                    const Icon = getIconForType(shop.type);
                    return (
                      <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <Icon className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <div className="font-medium">{shop.name}</div>
                            <div className="text-sm text-muted-foreground">{shop.distance}km away</div>
                          </div>
                        </div>
                        <Badge className={getTypeColor(shop.type)}>
                          {shop.type}
                        </Badge>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Transportation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Train className="h-5 w-5" />
                  Transportation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {neighborhoodData.amenities.transportation.map((transport, index) => {
                    const Icon = getIconForType(transport.type);
                    return (
                      <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <Icon className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <div className="font-medium">{transport.name}</div>
                            <div className="text-sm text-muted-foreground">{transport.distance}km away</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getTypeColor(transport.type)}>
                            {transport.type}
                          </Badge>
                          <div className="text-sm text-muted-foreground">{transport.frequency}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Healthcare */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hospital className="h-5 w-5" />
                  Healthcare
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {neighborhoodData.amenities.healthcare.map((healthcare, index) => {
                    const Icon = getIconForType(healthcare.type);
                    return (
                      <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <Icon className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <div className="font-medium">{healthcare.name}</div>
                            <div className="text-sm text-muted-foreground">{healthcare.distance}km away</div>
                          </div>
                        </div>
                        <Badge className={getTypeColor(healthcare.type)}>
                          {healthcare.type}
                        </Badge>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="lifestyle" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Lifestyle Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Walkability */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Walkability</span>
                    <span className={`font-bold ${getScoreColor(neighborhoodData.lifestyle.walkability)}`}>
                      {neighborhoodData.lifestyle.walkability}/100
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${neighborhoodData.lifestyle.walkability}%` }}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Excellent walkability with many amenities within walking distance
                  </p>
                </div>

                {/* Safety */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Safety</span>
                    <span className={`font-bold ${getScoreColor(neighborhoodData.lifestyle.safety)}`}>
                      {neighborhoodData.lifestyle.safety}/100
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full" 
                      style={{ width: `${neighborhoodData.lifestyle.safety}%` }}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Very safe neighborhood with low crime rates
                  </p>
                </div>

                {/* Green Space */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Green Space</span>
                    <span className={`font-bold ${getScoreColor(neighborhoodData.lifestyle.greenSpace)}`}>
                      {neighborhoodData.lifestyle.greenSpace}/100
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full" 
                      style={{ width: `${neighborhoodData.lifestyle.greenSpace}%` }}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Moderate green space with nearby parks and gardens
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="market" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Market Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Average Price</span>
                    <span className="font-semibold">{formatCurrency(neighborhoodData.market.averagePrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Price per ㎡</span>
                    <span className="font-semibold">${neighborhoodData.market.pricePerSqm.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Annual Appreciation</span>
                    <span className="font-semibold text-green-600">+{neighborhoodData.market.appreciation}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Rental Yield</span>
                    <span className="font-semibold">{neighborhoodData.market.rentalYield}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Days on Market</span>
                    <span className="font-semibold">{neighborhoodData.market.daysOnMarket} days</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Market Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 bg-green-50 rounded-lg">
                      <h4 className="font-semibold text-green-900 mb-1">Strong Growth</h4>
                      <p className="text-sm text-green-800">
                        Property values have increased by {neighborhoodData.market.appreciation}% over the past year
                      </p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-1">Active Market</h4>
                      <p className="text-sm text-blue-800">
                        Properties sell quickly with an average of {neighborhoodData.market.daysOnMarket} days on market
                      </p>
                    </div>
                    <div className="p-3 bg-yellow-50 rounded-lg">
                      <h4 className="font-semibold text-yellow-900 mb-1">Investment Potential</h4>
                      <p className="text-sm text-yellow-800">
                        Rental yield of {neighborhoodData.market.rentalYield}% offers good investment returns
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default NeighborhoodInsights;
