import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Bot,
  TrendingUp,
  Brain,
  Target,
  AlertTriangle,
  CheckCircle,
  DollarSign,
  Calendar,
  MapPin,
  BarChart3,
  Lightbulb,
  Zap,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AIAnalysisResult {
  investmentScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  recommendation: 'strong_buy' | 'buy' | 'hold' | 'sell' | 'strong_sell';
  keyInsights: string[];
  marketOutlook: string;
  riskFactors: string[];
  opportunities: string[];
  pricePrediction: {
    shortTerm: number; // 6 months
    mediumTerm: number; // 2 years
    longTerm: number; // 5 years
  };
  comparableAnalysis: {
    similarProperties: number;
    averagePrice: number;
    marketPosition: string;
  };
  investmentStrategy: string[];
}

interface AIInvestmentAnalysisProps {
  propertyId?: string;
  propertyData?: {
    price: number;
    location: string;
    propertyType: string;
    size: number;
    age: number;
  };
}

const AIInvestmentAnalysis = ({ propertyId, propertyData }: AIInvestmentAnalysisProps) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    propertyPrice: propertyData?.price || 0,
    location: propertyData?.location || '',
    propertyType: propertyData?.propertyType || 'apartment',
    size: propertyData?.size || 0,
    age: propertyData?.age || 0,
    investmentGoal: 'rental_income',
    investmentHorizon: '5_years',
    riskTolerance: 'moderate',
    budget: 0,
    additionalInfo: ''
  });

  const simulateAIAnalysis = async (): Promise<AIAnalysisResult> => {
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 3000));

    const { propertyPrice, location, propertyType, investmentGoal, investmentHorizon } = formData;
    
    // AI Analysis Logic (simulated)
    const baseScore = 75;
    const locationMultiplier = location ? 1.0 : 0.9;
    const typeMultiplier = propertyType === 'apartment' ? 1.1 : 0.9;
    const priceMultiplier = propertyPrice > 50000000 ? 1.05 : 0.95;
    
    const investmentScore = Math.min(100, Math.round(baseScore * locationMultiplier * typeMultiplier * priceMultiplier));
    
    const riskLevel = investmentScore > 80 ? 'low' : investmentScore > 60 ? 'medium' : 'high';
    
    let recommendation: 'strong_buy' | 'buy' | 'hold' | 'sell' | 'strong_sell';
    if (investmentScore >= 85) recommendation = 'strong_buy';
    else if (investmentScore >= 70) recommendation = 'buy';
    else if (investmentScore >= 50) recommendation = 'hold';
    else if (investmentScore >= 30) recommendation = 'sell';
    else recommendation = 'strong_sell';

    return {
      investmentScore,
      riskLevel,
      recommendation,
      keyInsights: [
        `${location} shows strong market fundamentals with consistent price appreciation`,
        `${propertyType} properties in this area have high rental demand`,
        'Proximity to major transportation hubs increases investment value',
        'Local development projects are expected to boost property values',
        'Strong economic indicators support long-term growth potential'
      ],
      marketOutlook: `The ${location} real estate market is showing positive momentum with strong fundamentals. Based on current economic indicators, demographic trends, and infrastructure development, this area is positioned for continued growth over the next 5 years.`,
      riskFactors: [
        'Interest rate fluctuations may affect affordability',
        'Economic downturns could impact rental demand',
        'Regulatory changes in property taxation',
        'Market saturation in luxury segment'
      ],
      opportunities: [
        'Growing tech sector driving demand for modern properties',
        'Infrastructure improvements enhancing connectivity',
        'International investment interest increasing',
        'Short-term rental market expansion opportunities'
      ],
      pricePrediction: {
        shortTerm: Math.round(propertyPrice * 1.05), // 5% increase in 6 months
        mediumTerm: Math.round(propertyPrice * 1.15), // 15% increase in 2 years
        longTerm: Math.round(propertyPrice * 1.35) // 35% increase in 5 years
      },
      comparableAnalysis: {
        similarProperties: 47,
        averagePrice: Math.round(propertyPrice * 0.95),
        marketPosition: 'Above average'
      },
      investmentStrategy: [
        'Consider purchasing for long-term capital appreciation',
        'Implement value-add improvements to increase rental yield',
        'Monitor market conditions for optimal entry/exit timing',
        'Diversify portfolio with complementary property types',
        'Maintain cash reserves for market opportunities'
      ]
    };
  };

  const handleAnalyze = async () => {
    if (!formData.propertyPrice || !formData.location) {
      toast({
        title: "Missing Information",
        description: "Please fill in property price and location",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const result = await simulateAIAnalysis();
      setAnalysisResult(result);
      toast({
        title: "Analysis Complete",
        description: "AI investment analysis has been generated",
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Please try again later",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case 'strong_buy': return 'bg-green-100 text-green-800';
      case 'buy': return 'bg-blue-100 text-blue-800';
      case 'hold': return 'bg-yellow-100 text-yellow-800';
      case 'sell': return 'bg-orange-100 text-orange-800';
      case 'strong_sell': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'high': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const formatCurrency = (amount: number) => {
    return `$${(amount / 1000000).toFixed(1)}M`;
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="lg" className="w-full">
          <Bot className="mr-2 h-4 w-4" />
          AI Investment Analysis
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            AI-Powered Investment Analysis
          </DialogTitle>
          <DialogDescription>
            Get intelligent insights and recommendations for your real estate investment
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="input" className="mt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="input">Investment Parameters</TabsTrigger>
            <TabsTrigger value="analysis" disabled={!analysisResult}>AI Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="input" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Property Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="propertyPrice">Property Price</Label>
                    <Input
                      id="propertyPrice"
                      type="number"
                      value={formData.propertyPrice}
                      onChange={(e) => setFormData(prev => ({...prev, propertyPrice: Number(e.target.value)}))}
                      placeholder="85000000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Location (city, country)</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData(prev => ({...prev, location: e.target.value}))}
                      placeholder="New York, USA"
                    />
                  </div>
                  <div>
                    <Label htmlFor="propertyType">Property Type</Label>
                    <Select 
                      value={formData.propertyType} 
                      onValueChange={(value) => setFormData(prev => ({...prev, propertyType: value}))}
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
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="size">Size (㎡)</Label>
                      <Input
                        id="size"
                        type="number"
                        value={formData.size}
                        onChange={(e) => setFormData(prev => ({...prev, size: Number(e.target.value)}))}
                        placeholder="95"
                      />
                    </div>
                    <div>
                      <Label htmlFor="age">Age (years)</Label>
                      <Input
                        id="age"
                        type="number"
                        value={formData.age}
                        onChange={(e) => setFormData(prev => ({...prev, age: Number(e.target.value)}))}
                        placeholder="2"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Investment Profile
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="investmentGoal">Investment Goal</Label>
                    <Select 
                      value={formData.investmentGoal} 
                      onValueChange={(value) => setFormData(prev => ({...prev, investmentGoal: value}))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rental_income">Rental Income</SelectItem>
                        <SelectItem value="capital_appreciation">Capital Appreciation</SelectItem>
                        <SelectItem value="portfolio_diversification">Portfolio Diversification</SelectItem>
                        <SelectItem value="primary_residence">Primary Residence</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="investmentHorizon">Investment Horizon</Label>
                    <Select 
                      value={formData.investmentHorizon} 
                      onValueChange={(value) => setFormData(prev => ({...prev, investmentHorizon: value}))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1_year">1 Year</SelectItem>
                        <SelectItem value="3_years">3 Years</SelectItem>
                        <SelectItem value="5_years">5 Years</SelectItem>
                        <SelectItem value="10_years">10+ Years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="riskTolerance">Risk Tolerance</Label>
                    <Select 
                      value={formData.riskTolerance} 
                      onValueChange={(value) => setFormData(prev => ({...prev, riskTolerance: value}))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="conservative">Conservative</SelectItem>
                        <SelectItem value="moderate">Moderate</SelectItem>
                        <SelectItem value="aggressive">Aggressive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="budget">Available Budget</Label>
                    <Input
                      id="budget"
                      type="number"
                      value={formData.budget}
                      onChange={(e) => setFormData(prev => ({...prev, budget: Number(e.target.value)}))}
                      placeholder="100000000"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Label htmlFor="additionalInfo">Additional Information</Label>
              <Textarea
                id="additionalInfo"
                value={formData.additionalInfo}
                onChange={(e) => setFormData(prev => ({...prev, additionalInfo: e.target.value}))}
                placeholder="Any specific requirements, concerns, or additional context..."
                rows={3}
              />
            </div>

            <div className="flex justify-center">
              <Button 
                onClick={handleAnalyze} 
                disabled={loading}
                size="lg"
                className="px-8"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Brain className="mr-2 h-4 w-4" />
                    Run AI Analysis
                  </>
                )}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-6">
            {analysisResult && (
              <>
                {/* Investment Score & Recommendation */}
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl font-bold text-primary mb-2">
                        {analysisResult.investmentScore}/100
                      </div>
                      <div className="text-lg font-semibold mb-2">Investment Score</div>
                      <Badge className={getRecommendationColor(analysisResult.recommendation)}>
                        {analysisResult.recommendation.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <AlertTriangle className="h-6 w-6" />
                        <h3 className="text-lg font-semibold">Risk Assessment</h3>
                      </div>
                      <div className={`text-2xl font-bold ${getRiskColor(analysisResult.riskLevel)} mb-2`}>
                        {analysisResult.riskLevel.toUpperCase()}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Based on market volatility, location factors, and property characteristics
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Key Insights */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5" />
                      Key Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {analysisResult.keyInsights.map((insight, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <p className="text-sm">{insight}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Market Outlook */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Market Outlook
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{analysisResult.marketOutlook}</p>
                  </CardContent>
                </Card>

                {/* Price Predictions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Price Predictions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center p-4 border rounded-lg">
                        <div className="text-lg font-semibold mb-1">6 Months</div>
                        <div className="text-2xl font-bold text-primary">
                          {formatCurrency(analysisResult.pricePrediction.shortTerm)}
                        </div>
                        <div className="text-sm text-green-600">+5%</div>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <div className="text-lg font-semibold mb-1">2 Years</div>
                        <div className="text-2xl font-bold text-primary">
                          {formatCurrency(analysisResult.pricePrediction.mediumTerm)}
                        </div>
                        <div className="text-sm text-green-600">+15%</div>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <div className="text-lg font-semibold mb-1">5 Years</div>
                        <div className="text-2xl font-bold text-primary">
                          {formatCurrency(analysisResult.pricePrediction.longTerm)}
                        </div>
                        <div className="text-sm text-green-600">+35%</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Risk Factors & Opportunities */}
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-orange-500" />
                        Risk Factors
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {analysisResult.riskFactors.map((risk, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                            <p className="text-sm">{risk}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Zap className="h-5 w-5 text-green-500" />
                        Opportunities
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {analysisResult.opportunities.map((opportunity, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                            <p className="text-sm">{opportunity}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Investment Strategy */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Recommended Investment Strategy
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {analysisResult.investmentStrategy.map((strategy, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                            {index + 1}
                          </div>
                          <p className="text-sm">{strategy}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Comparable Analysis */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Comparable Market Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center p-4 border rounded-lg">
                        <div className="text-2xl font-bold text-primary mb-1">
                          {analysisResult.comparableAnalysis.similarProperties}
                        </div>
                        <div className="text-sm text-muted-foreground">Similar Properties</div>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <div className="text-2xl font-bold text-primary mb-1">
                          {formatCurrency(analysisResult.comparableAnalysis.averagePrice)}
                        </div>
                        <div className="text-sm text-muted-foreground">Average Price</div>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <div className="text-2xl font-bold text-primary mb-1">
                          {analysisResult.comparableAnalysis.marketPosition}
                        </div>
                        <div className="text-sm text-muted-foreground">Market Position</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default AIInvestmentAnalysis;
