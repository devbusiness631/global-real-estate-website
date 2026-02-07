import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Calculator, TrendingUp, DollarSign, Home, Calendar } from "lucide-react";
import { useState } from "react";

interface InvestmentCalculatorProps {
  propertyPrice?: number;
  monthlyRent?: number;
}

interface InvestmentMetrics {
  monthlyRentalIncome: number;
  annualRentalIncome: number;
  grossRentalYield: number;
  netRentalYield: number;
  monthlyExpenses: number;
  monthlyNetIncome: number;
  annualNetIncome: number;
  cashOnCashReturn: number;
  totalROI: number;
  breakEvenTime: number;
}

const InvestmentCalculator = ({ 
  propertyPrice = 50000000, 
  monthlyRent = 200000 
}: InvestmentCalculatorProps) => {
  const [open, setOpen] = useState(false);
  const [inputs, setInputs] = useState({
    propertyPrice,
    monthlyRent,
    downPayment: propertyPrice * 0.2,
    interestRate: 1.5,
    loanTerm: 30,
    propertyTax: 15000,
    insurance: 8000,
    maintenance: 10000,
    management: 15000,
    vacancy: 5, // percentage
    appreciation: 3, // percentage per year
    taxRate: 25, // percentage
  });

  const calculateInvestmentMetrics = (): InvestmentMetrics => {
    const {
      propertyPrice,
      monthlyRent,
      downPayment,
      interestRate,
      loanTerm,
      propertyTax,
      insurance,
      maintenance,
      management,
      vacancy,
      appreciation,
      taxRate,
    } = inputs;

    // Loan calculations
    const principal = propertyPrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;
    const monthlyMortgage = 
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    // Income calculations
    const vacancyAmount = (monthlyRent * vacancy) / 100;
    const monthlyRentalIncome = monthlyRent - vacancyAmount;
    const annualRentalIncome = monthlyRentalIncome * 12;

    // Expense calculations
    const monthlyExpenses = monthlyMortgage + propertyTax + insurance + maintenance + management;
    const monthlyNetIncome = monthlyRentalIncome - monthlyExpenses;
    const annualNetIncome = monthlyNetIncome * 12;

    // Yield calculations
    const grossRentalYield = (annualRentalIncome / propertyPrice) * 100;
    const netRentalYield = (annualNetIncome / propertyPrice) * 100;

    // ROI calculations
    const cashOnCashReturn = (annualNetIncome / downPayment) * 100;
    const annualAppreciation = (propertyPrice * appreciation) / 100;
    const totalAnnualReturn = annualNetIncome + annualAppreciation;
    const totalROI = (totalAnnualReturn / downPayment) * 100;

    // Break-even time (years to recover down payment)
    const breakEvenTime = downPayment / annualNetIncome;

    return {
      monthlyRentalIncome: Math.round(monthlyRentalIncome),
      annualRentalIncome: Math.round(annualRentalIncome),
      grossRentalYield: Math.round(grossRentalYield * 100) / 100,
      netRentalYield: Math.round(netRentalYield * 100) / 100,
      monthlyExpenses: Math.round(monthlyExpenses),
      monthlyNetIncome: Math.round(monthlyNetIncome),
      annualNetIncome: Math.round(annualNetIncome),
      cashOnCashReturn: Math.round(cashOnCashReturn * 100) / 100,
      totalROI: Math.round(totalROI * 100) / 100,
      breakEvenTime: Math.round(breakEvenTime * 100) / 100,
    };
  };

  const metrics = calculateInvestmentMetrics();

  const formatCurrency = (amount: number) => {
    return `$${amount.toLocaleString()}`;
  };

  const handleInputChange = (field: string, value: string | number) => {
    setInputs(prev => ({
      ...prev,
      [field]: typeof value === 'string' ? parseFloat(value) || 0 : value
    }));
  };

  const getYieldColor = (yieldValue: number) => {
    if (yieldValue >= 8) return "text-green-600";
    if (yieldValue >= 5) return "text-yellow-600";
    return "text-red-600";
  };

  const getROIColor = (roi: number) => {
    if (roi >= 15) return "text-green-600";
    if (roi >= 10) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="lg" className="w-full">
          <TrendingUp className="mr-2 h-4 w-4" />
          Investment Calculator
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Investment Analysis Calculator</DialogTitle>
          <DialogDescription>
            Analyze the investment potential and returns for this property
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="inputs" className="mt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="inputs">Input Parameters</TabsTrigger>
            <TabsTrigger value="results">Analysis Results</TabsTrigger>
          </TabsList>

          <TabsContent value="inputs" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Property Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Home className="h-5 w-5" />
                    Property Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="propertyPrice">Property Price</Label>
                    <Input
                      id="propertyPrice"
                      type="number"
                      value={inputs.propertyPrice}
                      onChange={(e) => handleInputChange('propertyPrice', e.target.value)}
                      min={0}
                    />
                  </div>
                  <div>
                    <Label htmlFor="monthlyRent">Monthly Rent</Label>
                    <Input
                      id="monthlyRent"
                      type="number"
                      value={inputs.monthlyRent}
                      onChange={(e) => handleInputChange('monthlyRent', e.target.value)}
                      min={0}
                    />
                  </div>
                  <div>
                    <Label htmlFor="downPayment">Down Payment</Label>
                    <Input
                      id="downPayment"
                      type="number"
                      value={inputs.downPayment}
                      onChange={(e) => handleInputChange('downPayment', e.target.value)}
                      min={0}
                      max={inputs.propertyPrice}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Financing */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Financing
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="interestRate">Interest Rate (%)</Label>
                    <Input
                      id="interestRate"
                      type="number"
                      value={inputs.interestRate}
                      onChange={(e) => handleInputChange('interestRate', e.target.value)}
                      step={0.1}
                      min={0}
                      max={20}
                    />
                  </div>
                  <div>
                    <Label htmlFor="loanTerm">Loan Term (years)</Label>
                    <Input
                      id="loanTerm"
                      type="number"
                      value={inputs.loanTerm}
                      onChange={(e) => handleInputChange('loanTerm', e.target.value)}
                      min={1}
                      max={50}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Expenses */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Monthly Expenses
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="propertyTax">Property Tax</Label>
                    <Input
                      id="propertyTax"
                      type="number"
                      value={inputs.propertyTax}
                      onChange={(e) => handleInputChange('propertyTax', e.target.value)}
                      min={0}
                    />
                  </div>
                  <div>
                    <Label htmlFor="insurance">Insurance</Label>
                    <Input
                      id="insurance"
                      type="number"
                      value={inputs.insurance}
                      onChange={(e) => handleInputChange('insurance', e.target.value)}
                      min={0}
                    />
                  </div>
                  <div>
                    <Label htmlFor="maintenance">Maintenance</Label>
                    <Input
                      id="maintenance"
                      type="number"
                      value={inputs.maintenance}
                      onChange={(e) => handleInputChange('maintenance', e.target.value)}
                      min={0}
                    />
                  </div>
                  <div>
                    <Label htmlFor="management">Property Management</Label>
                    <Input
                      id="management"
                      type="number"
                      value={inputs.management}
                      onChange={(e) => handleInputChange('management', e.target.value)}
                      min={0}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Market Assumptions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Market Assumptions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="vacancy">Vacancy Rate (%)</Label>
                    <Input
                      id="vacancy"
                      type="number"
                      value={inputs.vacancy}
                      onChange={(e) => handleInputChange('vacancy', e.target.value)}
                      min={0}
                      max={100}
                    />
                  </div>
                  <div>
                    <Label htmlFor="appreciation">Annual Appreciation (%)</Label>
                    <Input
                      id="appreciation"
                      type="number"
                      value={inputs.appreciation}
                      onChange={(e) => handleInputChange('appreciation', e.target.value)}
                      step={0.1}
                      min={-10}
                      max={20}
                    />
                  </div>
                  <div>
                    <Label htmlFor="taxRate">Tax Rate (%)</Label>
                    <Input
                      id="taxRate"
                      type="number"
                      value={inputs.taxRate}
                      onChange={(e) => handleInputChange('taxRate', e.target.value)}
                      min={0}
                      max={100}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="results" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary">
                    {metrics.grossRentalYield}%
                  </div>
                  <div className="text-sm text-muted-foreground">Gross Yield</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className={`text-2xl font-bold ${getYieldColor(metrics.netRentalYield)}`}>
                    {metrics.netRentalYield}%
                  </div>
                  <div className="text-sm text-muted-foreground">Net Yield</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className={`text-2xl font-bold ${getROIColor(metrics.cashOnCashReturn)}`}>
                    {metrics.cashOnCashReturn}%
                  </div>
                  <div className="text-sm text-muted-foreground">Cash on Cash</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className={`text-2xl font-bold ${getROIColor(metrics.totalROI)}`}>
                    {metrics.totalROI}%
                  </div>
                  <div className="text-sm text-muted-foreground">Total ROI</div>
                </CardContent>
              </Card>
            </div>

            {/* Income & Expenses */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Cash Flow</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Rental Income</span>
                    <span className="font-semibold text-green-600">
                      {formatCurrency(metrics.monthlyRentalIncome)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Expenses</span>
                    <span className="font-semibold text-red-600">
                      -{formatCurrency(metrics.monthlyExpenses)}
                    </span>
                  </div>
                  <div className="border-t pt-3 flex justify-between">
                    <span className="font-semibold">Net Cash Flow</span>
                    <span className={`font-bold ${metrics.monthlyNetIncome >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {metrics.monthlyNetIncome >= 0 ? '+' : ''}{formatCurrency(metrics.monthlyNetIncome)}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Annual Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Gross Income</span>
                    <span className="font-semibold">{formatCurrency(metrics.annualRentalIncome)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Net Income</span>
                    <span className={`font-semibold ${metrics.annualNetIncome >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {formatCurrency(metrics.annualNetIncome)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Break-even Time</span>
                    <span className="font-semibold">{metrics.breakEvenTime} years</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Investment Assessment */}
            <Card>
              <CardHeader>
                <CardTitle>Investment Assessment</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${
                      metrics.netRentalYield >= 6 ? 'bg-green-500' : 
                      metrics.netRentalYield >= 4 ? 'bg-yellow-500' : 'bg-red-500'
                    }`} />
                    <span className="font-medium">Rental Yield: </span>
                    <Badge variant={
                      metrics.netRentalYield >= 6 ? 'default' : 
                      metrics.netRentalYield >= 4 ? 'secondary' : 'destructive'
                    }>
                      {metrics.netRentalYield >= 6 ? 'Excellent' : 
                       metrics.netRentalYield >= 4 ? 'Good' : 'Below Average'}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${
                      metrics.cashOnCashReturn >= 12 ? 'bg-green-500' : 
                      metrics.cashOnCashReturn >= 8 ? 'bg-yellow-500' : 'bg-red-500'
                    }`} />
                    <span className="font-medium">Cash Flow: </span>
                    <Badge variant={
                      metrics.cashOnCashReturn >= 12 ? 'default' : 
                      metrics.cashOnCashReturn >= 8 ? 'secondary' : 'destructive'
                    }>
                      {metrics.cashOnCashReturn >= 12 ? 'Strong' : 
                       metrics.cashOnCashReturn >= 8 ? 'Moderate' : 'Weak'}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${
                      metrics.totalROI >= 15 ? 'bg-green-500' : 
                      metrics.totalROI >= 10 ? 'bg-yellow-500' : 'bg-red-500'
                    }`} />
                    <span className="font-medium">Overall ROI: </span>
                    <Badge variant={
                      metrics.totalROI >= 15 ? 'default' : 
                      metrics.totalROI >= 10 ? 'secondary' : 'destructive'
                    }>
                      {metrics.totalROI >= 15 ? 'Excellent Investment' : 
                       metrics.totalROI >= 10 ? 'Good Investment' : 'Consider Alternatives'}
                    </Badge>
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

export default InvestmentCalculator;
