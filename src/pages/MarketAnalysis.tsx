import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Home,
  DollarSign,
  MapPin,
  Calendar,
  Building,
  Users,
} from "lucide-react";
import { useState } from "react";

// Mock data for market analysis
const priceData = [
  { month: "Jan", average: 65000000, median: 58000000, sales: 45 },
  { month: "Feb", average: 68000000, median: 61000000, sales: 52 },
  { month: "Mar", average: 72000000, median: 65000000, sales: 48 },
  { month: "Apr", average: 75000000, median: 68000000, sales: 61 },
  { month: "May", average: 78000000, median: 71000000, sales: 58 },
  { month: "Jun", average: 82000000, median: 74000000, sales: 67 },
];

const propertyTypeData = [
  { name: "Apartments", value: 45, count: 234 },
  { name: "Houses", value: 30, count: 156 },
  { name: "Commercial", value: 15, count: 78 },
  { name: "Land", value: 10, count: 52 },
];

const prefectureData = [
  { name: "New York", price: 9500000, change: 12.5, listings: 342 },
  { name: "London", price: 8500000, change: 9.2, listings: 278 },
  { name: "Singapore", price: 7200000, change: 7.3, listings: 187 },
  { name: "Dubai", price: 6800000, change: 6.8, listings: 156 },
  { name: "Sydney", price: 6200000, change: 4.1, listings: 123 },
  { name: "Paris", price: 5800000, change: 3.2, listings: 89 },
];

const marketInsights = [
  {
    title: "Global City Market Surge",
    description: "Average prices in major global cities have increased by 8–12% this quarter",
    impact: "positive",
    icon: TrendingUp,
  },
  {
    title: "Interest Rate Stability",
    description: "Mortgage rates remain stable at 1.5% for qualified buyers",
    impact: "neutral",
    icon: DollarSign,
  },
  {
    title: "New Construction Boom",
    description: "15% increase in new apartment listings in central districts",
    impact: "positive",
    icon: Building,
  },
];

const MarketAnalysis = () => {
  const [selectedPrefecture, setSelectedPrefecture] = useState("All");
  const [selectedTimeframe, setSelectedTimeframe] = useState("6months");

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  const formatCurrency = (amount: number) => {
    return `$${(amount / 1000000).toFixed(1)}M`;
  };

  const formatChange = (change: number) => {
    const isPositive = change > 0;
    return (
      <span className={`flex items-center ${isPositive ? "text-green-600" : "text-red-600"}`}>
        {isPositive ? <TrendingUp className="h-4 w-4 mr-1" /> : <TrendingDown className="h-4 w-4 mr-1" />}
        {Math.abs(change)}%
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Market Analysis</h1>
          <p className="text-muted-foreground">
            Comprehensive insights into global real estate market trends and opportunities
          </p>
        </div>

        {/* Market Insights Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {marketInsights.map((insight, index) => {
            const Icon = insight.icon;
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-lg ${
                      insight.impact === "positive" ? "bg-green-100 text-green-600" :
                      insight.impact === "negative" ? "bg-red-100 text-red-600" :
                      "bg-blue-100 text-blue-600"
                    }`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{insight.title}</h3>
                      <p className="text-sm text-muted-foreground">{insight.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-8">
          <Select value={selectedPrefecture} onValueChange={setSelectedPrefecture}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select Prefecture" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Cities</SelectItem>
              <SelectItem value="New York">New York</SelectItem>
              <SelectItem value="London">London</SelectItem>
              <SelectItem value="Singapore">Singapore</SelectItem>
              <SelectItem value="Dubai">Dubai</SelectItem>
              <SelectItem value="Sydney">Sydney</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select Timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
              <SelectItem value="2years">Last 2 Years</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="trends" className="space-y-6">
          <TabsList>
            <TabsTrigger value="trends">Price Trends</TabsTrigger>
            <TabsTrigger value="distribution">Property Distribution</TabsTrigger>
            <TabsTrigger value="regional">Regional Analysis</TabsTrigger>
            <TabsTrigger value="forecast">Market Forecast</TabsTrigger>
          </TabsList>

          <TabsContent value="trends" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Average Price Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={priceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis tickFormatter={(value) => `$${(value / 1000000).toFixed(0)}M`} />
                      <Tooltip formatter={(value) => [formatCurrency(value), "Price"]} />
                      <Line type="monotone" dataKey="average" stroke="#8884d8" strokeWidth={2} />
                      <Line type="monotone" dataKey="median" stroke="#82ca9d" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sales Volume</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={priceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="sales" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="distribution" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Property Type Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={propertyTypeData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {propertyTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Property Types Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {propertyTypeData.map((type, index) => (
                    <div key={type.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span className="font-medium">{type.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">{type.count} listings</div>
                        <div className="text-sm text-muted-foreground">{type.value}%</div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="regional" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Regional Market Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {prefectureData.map((region, index) => (
                    <div key={region.name} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="font-semibold">{region.name}</span>
                        </div>
                        <Badge variant="outline">{region.listings} listings</Badge>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <div className="font-semibold">{formatCurrency(region.price)}</div>
                          <div className="text-sm text-muted-foreground">avg. price</div>
                        </div>
                        <div className="text-right">
                          {formatChange(region.change)}
                          <div className="text-sm text-muted-foreground">change</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="forecast" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Market Forecast</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">Next Quarter Outlook</h4>
                      <p className="text-sm text-blue-800">
                        Continued growth expected in major global cities with 5–8% price increases anticipated in prime districts.
                      </p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-semibold text-green-900 mb-2">Investment Opportunities</h4>
                      <p className="text-sm text-green-800">
                        Emerging neighborhoods in secondary cities and lifestyle destinations are showing strong rental yield potential.
                      </p>
                    </div>
                    <div className="p-4 bg-yellow-50 rounded-lg">
                      <h4 className="font-semibold text-yellow-900 mb-2">Market Risks</h4>
                      <p className="text-sm text-yellow-800">
                        Interest rate changes and economic policy shifts may impact affordability.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Key Market Indicators</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Inventory Levels</span>
                      <Badge variant="outline">Normal</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Days on Market</span>
                      <Badge variant="outline">45 days</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Price to List Ratio</span>
                      <Badge variant="outline">98.5%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">New Listings</span>
                      <Badge variant="outline">+12%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Market Sentiment</span>
                      <Badge className="bg-green-100 text-green-800">Positive</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MarketAnalysis;
