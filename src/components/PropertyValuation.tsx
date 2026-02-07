import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Calculator, 
  TrendingUp, 
  MapPin, 
  Home, 
  Calendar,
  Building,
  Ruler,
  Star
} from "lucide-react";
import { useState } from "react";

interface ComparableProperty {
  id: string;
  address: string;
  price: number;
  size: number;
  bedrooms: number;
  bathrooms: number;
  age: number;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  soldDate: string;
  distance: number; // km from subject property
  pricePerSqm: number;
}

interface ValuationResult {
  estimatedValue: number;
  priceRange: {
    low: number;
    high: number;
  };
  pricePerSqm: number;
  confidence: 'high' | 'medium' | 'low';
  method: 'comparable' | 'replacement' | 'income';
  adjustments: Array<{
    factor: string;
    adjustment: number;
    reason: string;
  }>;
}

interface PropertyValuationProps {
  propertyId?: string;
  initialData?: {
    address: string;
    propertyType: string;
    size: number;
    bedrooms: number;
    bathrooms: number;
    age: number;
    condition: string;
  };
}

const PropertyValuation = ({ 
  propertyId,
  initialData = {
    address: "",
    propertyType: "apartment",
    size: 80,
    bedrooms: 2,
    bathrooms: 1,
    age: 10,
    condition: "good"
  }
}: PropertyValuationProps) => {
  const [open, setOpen] = useState(false);
  const [propertyData, setPropertyData] = useState(initialData);
  const [selectedMethod, setSelectedMethod] = useState<'comparable' | 'replacement' | 'income'>('comparable');

  // Mock comparable sales data
  const comparableSales: ComparableProperty[] = [
    {
      id: '1',
      address: '350 W 50th St, New York, USA',
      price: 7500000,
      size: 85,
      bedrooms: 2,
      bathrooms: 1,
      age: 8,
      condition: 'excellent',
      soldDate: '2024-11-15',
      distance: 0.2,
      pricePerSqm: 88235
    },
    {
      id: '2',
      address: 'Kensington High Street, London, UK',
      price: 6800000,
      size: 78,
      bedrooms: 2,
      bathrooms: 1,
      age: 12,
      condition: 'good',
      soldDate: '2024-10-22',
      distance: 0.5,
      pricePerSqm: 87179
    },
    {
      id: '3',
      address: 'Marina Boulevard, Singapore',
      price: 5800000,
      size: 82,
      bedrooms: 2,
      bathrooms: 2,
      age: 5,
      condition: 'excellent',
      soldDate: '2024-09-30',
      distance: 1.2,
      pricePerSqm: 70731
    },
    {
      id: '4',
      address: 'Rose Bay, Sydney, Australia',
      price: 6200000,
      size: 88,
      bedrooms: 3,
      bathrooms: 1,
      age: 15,
      condition: 'fair',
      soldDate: '2024-08-18',
      distance: 2.1,
      pricePerSqm: 70454
    },
    {
      id: '5',
      address: 'Le Marais, Paris, France',
      price: 9500000,
      size: 90,
      bedrooms: 2,
      bathrooms: 2,
      age: 3,
      condition: 'excellent',
      soldDate: '2024-07-05',
      distance: 3.5,
      pricePerSqm: 105555
    }
  ];

  const calculateComparableValuation = (): ValuationResult => {
    const relevantComparables = comparableSales.filter(comp => 
      comp.bedrooms === propertyData.bedrooms &&
      comp.size >= propertyData.size * 0.8 &&
      comp.size <= propertyData.size * 1.2 &&
      comp.distance <= 2.0 // Within 2km
    );

    if (relevantComparables.length === 0) {
      return {
        estimatedValue: 0,
        priceRange: { low: 0, high: 0 },
        pricePerSqm: 0,
        confidence: 'low',
        method: 'comparable',
        adjustments: []
      };
    }

    let totalAdjustedPrice = 0;
    const adjustments: Array<{factor: string, adjustment: number, reason: string}> = [];

    relevantComparables.forEach(comp => {
      let adjustedPrice = comp.price;
      
      // Size adjustment
      const sizeDifference = propertyData.size - comp.size;
      const sizeAdjustment = sizeDifference * comp.pricePerSqm * 0.8; // 80% of price per sqm
      adjustedPrice += sizeAdjustment;
      adjustments.push({
        factor: 'Size',
        adjustment: sizeAdjustment,
        reason: `${sizeDifference > 0 ? '+' : ''}${sizeDifference}㎡ adjustment`
      });

      // Age adjustment
      const ageDifference = propertyData.age - comp.age;
      const ageAdjustment = (ageDifference * comp.price * 0.01); // 1% per year
      adjustedPrice -= ageAdjustment;
      adjustments.push({
        factor: 'Age',
        adjustment: -ageAdjustment,
        reason: `${ageDifference} years age difference`
      });

      // Condition adjustment
      const conditionMultipliers = {
        excellent: 1.1,
        good: 1.0,
        fair: 0.9,
        poor: 0.8
      };
      const conditionAdjustment = comp.price * (conditionMultipliers[propertyData.condition as keyof typeof conditionMultipliers] - conditionMultipliers[comp.condition]);
      adjustedPrice += conditionAdjustment;
      adjustments.push({
        factor: 'Condition',
        adjustment: conditionAdjustment,
        reason: `Condition adjustment: ${propertyData.condition} vs ${comp.condition}`
      });

      totalAdjustedPrice += adjustedPrice;
    });

    const averageAdjustedPrice = totalAdjustedPrice / relevantComparables.length;
    const pricePerSqm = averageAdjustedPrice / propertyData.size;
    const confidence = relevantComparables.length >= 3 ? 'high' : relevantComparables.length >= 2 ? 'medium' : 'low';

    return {
      estimatedValue: Math.round(averageAdjustedPrice),
      priceRange: {
        low: Math.round(averageAdjustedPrice * 0.92),
        high: Math.round(averageAdjustedPrice * 1.08)
      },
      pricePerSqm: Math.round(pricePerSqm),
      confidence,
      method: 'comparable',
      adjustments
    };
  };

  const calculateReplacementValuation = (): ValuationResult => {
    // Simplified replacement cost calculation
    const costPerSqm = 2500; // Base construction cost per sqm
    const landValuePerSqm = 8000; // Estimated land value per sqm
    
    const replacementCost = propertyData.size * costPerSqm;
    const landValue = propertyData.size * landValuePerSqm;
    const totalValue = replacementCost + landValue;

    // Depreciation based on age and condition
    const depreciationRates = {
      excellent: 0.02,
      good: 0.03,
      fair: 0.05,
      poor: 0.08
    };
    
    const depreciation = totalValue * depreciationRates[propertyData.condition as keyof typeof depreciationRates] * propertyData.age;
    const estimatedValue = totalValue - depreciation;

    return {
      estimatedValue: Math.round(estimatedValue),
      priceRange: {
        low: Math.round(estimatedValue * 0.95),
        high: Math.round(estimatedValue * 1.05)
      },
      pricePerSqm: Math.round(estimatedValue / propertyData.size),
      confidence: 'medium',
      method: 'replacement',
      adjustments: [{
        factor: 'Depreciation',
        adjustment: -depreciation,
        reason: `${propertyData.age} years depreciation at ${depreciationRates[propertyData.condition as keyof typeof depreciationRates] * 100}% per year`
      }]
    };
  };

  const calculateIncomeValuation = (): ValuationResult => {
    // Simplified income approach
    const estimatedRent = propertyData.size * 25; // Rent per sqm per month
    const annualRent = estimatedRent * 12;
    const capRate = 0.045; // 4.5% capitalization rate
    const estimatedValue = annualRent / capRate;

    return {
      estimatedValue: Math.round(estimatedValue),
      priceRange: {
        low: Math.round(estimatedValue * 0.90),
        high: Math.round(estimatedValue * 1.10)
      },
      pricePerSqm: Math.round(estimatedValue / propertyData.size),
      confidence: 'low',
      method: 'income',
      adjustments: [{
        factor: 'Capitalization Rate',
        adjustment: 0,
        reason: `4.5% cap rate applied to estimated annual rent of $${annualRent.toLocaleString()}`
      }]
    };
  };

  const getValuationResult = (): ValuationResult => {
    switch (selectedMethod) {
      case 'comparable':
        return calculateComparableValuation();
      case 'replacement':
        return calculateReplacementValuation();
      case 'income':
        return calculateIncomeValuation();
      default:
        return calculateComparableValuation();
    }
  };

  const valuation = getValuationResult();

  const formatCurrency = (amount: number) => {
    return `$${(amount / 1000000).toFixed(1)}M`;
  };

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case 'high': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'excellent': return 'bg-green-100 text-green-800';
      case 'good': return 'bg-blue-100 text-blue-800';
      case 'fair': return 'bg-yellow-100 text-yellow-800';
      case 'poor': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="lg" className="w-full">
          <Calculator className="mr-2 h-4 w-4" />
          Property Valuation
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Property Valuation Calculator</DialogTitle>
          <DialogDescription>
            Get an estimated value for your property using multiple valuation methods
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="property" className="mt-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="property">Property Details</TabsTrigger>
            <TabsTrigger value="comparables">Comparable Sales</TabsTrigger>
            <TabsTrigger value="valuation">Valuation Results</TabsTrigger>
          </TabsList>

          <TabsContent value="property" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Home className="h-5 w-5" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="address">Property Address</Label>
                    <Input
                      id="address"
                      value={propertyData.address}
                      onChange={(e) => setPropertyData(prev => ({...prev, address: e.target.value}))}
                      placeholder="Enter property address"
                    />
                  </div>
                  <div>
                    <Label htmlFor="propertyType">Property Type</Label>
                    <Select 
                      value={propertyData.propertyType} 
                      onValueChange={(value) => setPropertyData(prev => ({...prev, propertyType: value}))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="apartment">Apartment</SelectItem>
                        <SelectItem value="house">House</SelectItem>
                        <SelectItem value="commercial">Commercial</SelectItem>
                        <SelectItem value="land">Land</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="size">Size (㎡)</Label>
                    <Input
                      id="size"
                      type="number"
                      value={propertyData.size}
                      onChange={(e) => setPropertyData(prev => ({...prev, size: Number(e.target.value)}))}
                      min={0}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Building className="h-5 w-5" />
                    Property Features
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="bedrooms">Bedrooms</Label>
                    <Input
                      id="bedrooms"
                      type="number"
                      value={propertyData.bedrooms}
                      onChange={(e) => setPropertyData(prev => ({...prev, bedrooms: Number(e.target.value)}))}
                      min={0}
                    />
                  </div>
                  <div>
                    <Label htmlFor="bathrooms">Bathrooms</Label>
                    <Input
                      id="bathrooms"
                      type="number"
                      value={propertyData.bathrooms}
                      onChange={(e) => setPropertyData(prev => ({...prev, bathrooms: Number(e.target.value)}))}
                      min={0}
                      step={0.5}
                    />
                  </div>
                  <div>
                    <Label htmlFor="age">Age (years)</Label>
                    <Input
                      id="age"
                      type="number"
                      value={propertyData.age}
                      onChange={(e) => setPropertyData(prev => ({...prev, age: Number(e.target.value)}))}
                      min={0}
                    />
                  </div>
                  <div>
                    <Label htmlFor="condition">Condition</Label>
                    <Select 
                      value={propertyData.condition} 
                      onValueChange={(value) => setPropertyData(prev => ({...prev, condition: value}))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="excellent">Excellent</SelectItem>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="fair">Fair</SelectItem>
                        <SelectItem value="poor">Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="comparables" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Comparable Sales Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {comparableSales.map((comp) => (
                    <div key={comp.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold">{comp.address}</h4>
                          <p className="text-sm text-muted-foreground">
                            Sold on {new Date(comp.soldDate).toLocaleDateString()} • {comp.distance}km away
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-lg">{formatCurrency(comp.price)}</div>
                          <div className="text-sm text-muted-foreground">${comp.pricePerSqm.toLocaleString()}/㎡</div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Ruler className="h-4 w-4 text-muted-foreground" />
                          <span>{comp.size}㎡</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Home className="h-4 w-4 text-muted-foreground" />
                          <span>{comp.bedrooms}BR/{comp.bathrooms}BA</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>{comp.age} years</span>
                        </div>
                        <div>
                          <Badge className={getConditionColor(comp.condition)}>
                            {comp.condition}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="valuation" className="space-y-6">
            <div className="flex gap-4 mb-6">
              <Select value={selectedMethod} onValueChange={(value: any) => setSelectedMethod(value)}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="comparable">Comparable Sales</SelectItem>
                  <SelectItem value="replacement">Replacement Cost</SelectItem>
                  <SelectItem value="income">Income Approach</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Valuation Results */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Estimated Value</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-4">
                    <div className="text-4xl font-bold text-primary">
                      {formatCurrency(valuation.estimatedValue)}
                    </div>
                    <div className="text-lg text-muted-foreground">
                      {formatCurrency(valuation.priceRange.low)} - {formatCurrency(valuation.priceRange.high)}
                    </div>
                    <Badge variant="outline" className={getConfidenceColor(valuation.confidence)}>
                      {valuation.confidence.toUpperCase()} CONFIDENCE
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Key Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Price per ㎡</span>
                    <span className="font-semibold">${valuation.pricePerSqm.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Valuation Method</span>
                    <Badge variant="outline">{valuation.method}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Confidence Level</span>
                    <Badge className={getConfidenceColor(valuation.confidence)}>
                      {valuation.confidence}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Adjustments */}
            {valuation.adjustments.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Adjustments Applied</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {valuation.adjustments.map((adj, index) => (
                      <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                        <div>
                          <span className="font-medium">{adj.factor}</span>
                          <p className="text-sm text-muted-foreground">{adj.reason}</p>
                        </div>
                        <span className={`font-semibold ${adj.adjustment >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {adj.adjustment >= 0 ? '+' : ''}{formatCurrency(adj.adjustment)}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Disclaimer */}
            <Card className="bg-yellow-50 border-yellow-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Star className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div className="text-sm text-yellow-800">
                    <strong>Disclaimer:</strong> This valuation is an estimate based on available data and should not be considered as a professional appraisal. 
                    For accurate valuation, consult with a certified real estate appraiser or local real estate professional.
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default PropertyValuation;
