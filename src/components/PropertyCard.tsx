import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bed, Bath, Maximize, MapPin, Heart, GitCompare, Bot, Sparkles } from "lucide-react";
import { Property } from "@/data/properties";
import { Link } from "react-router-dom";
import { useFavorites } from "@/hooks/use-favorites";
import { useState } from "react";

interface PropertyCardProps {
  property: Property;
  onCompare?: (property: Property) => void;
  isInComparison?: boolean;
}

const PropertyCard = ({ property, onCompare, isInComparison }: PropertyCardProps) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isFav = isFavorite(property.id);
  const [showAIAnalysis, setShowAIAnalysis] = useState(false);

  // AI Analysis data (simulated)
  const getAIAnalysis = () => {
    const baseScore = 75;
    const locationMultiplier = 1.0;
    const typeMultiplier = property.propertyType === 'apartment' ? 1.1 : 0.9;
    const priceMultiplier = property.price > 50000000 ? 1.05 : 0.95;
    
    const score = Math.min(100, Math.round(baseScore * locationMultiplier * typeMultiplier * priceMultiplier));
    
    const riskLevel = score > 80 ? 'Low' : score > 60 ? 'Medium' : 'High';
    const riskColor = score > 80 ? 'bg-green-100 text-green-800' : score > 60 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800';
    
    const explanations = {
      high: `${property.title} presents an excellent investment opportunity with strong fundamentals in its local market. The property's location, size, and market positioning indicate high potential for capital appreciation and rental income.`,
      medium: `${property.title} shows solid investment potential in its local market. While not exceptional, the property offers reasonable returns with moderate risk. Consider market conditions and your investment timeline.`,
      low: `${property.title} may present challenges as an investment in its local market. The current market conditions and property characteristics suggest higher risk with uncertain returns.`
    };
    
    const explanation = score > 80 ? explanations.high : score > 60 ? explanations.medium : explanations.low;
    
    return { score, riskLevel, riskColor, explanation };
  };

  const aiAnalysis = getAIAnalysis();

  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(1)}M`;
    }
    return `$${price.toLocaleString()}`;
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleFavorite(property.id);
  };

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onCompare?.(property);
  };

  return (
    <div className="relative">
      <Link to={`/property/${property.id}`}>
        <Card className="overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 cursor-pointer group">
        <div className="relative h-64 overflow-hidden">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex gap-2 z-10">
            <Button
              variant="secondary"
              size="icon"
              className="rounded-full shadow-lg"
              onClick={handleFavoriteClick}
            >
              <Heart className={`h-4 w-4 ${isFav ? "fill-current text-red-500" : ""}`} />
            </Button>
            {onCompare && (
              <Button
                variant="secondary"
                size="icon"
                className={`rounded-full shadow-lg ${isInComparison ? "bg-accent text-accent-foreground" : ""}`}
                onClick={handleCompareClick}
              >
                <GitCompare className="h-4 w-4" />
              </Button>
            )}
          </div>

          <div className="absolute top-4 left-4 flex gap-2">
            <Badge className="bg-secondary text-secondary-foreground font-semibold">
              {property.priceType === 'sale' ? 'For Sale' : 'For Rent'}
            </Badge>
            <Badge variant="outline" className="bg-background/90 backdrop-blur">
              {property.propertyType}
            </Badge>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/90 to-transparent p-4">
            <p className="text-2xl font-bold text-primary-foreground">
              {formatPrice(property.price)}
              {property.priceType === 'rent' && <span className="text-base">/month</span>}
            </p>
          </div>
        </div>

        <CardContent className="p-4">
          <h3 className="text-xl font-bold mb-2 line-clamp-1 group-hover:text-accent transition-colors">
            {property.title}
          </h3>
          
          <div className="flex items-center text-muted-foreground mb-3">
            <MapPin className="h-4 w-4 mr-1" />
            <span className="text-sm">{property.city}, {property.prefecture}</span>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            {property.bedrooms > 0 && (
              <div className="flex items-center gap-1">
                <Bed className="h-4 w-4" />
                <span>{property.bedrooms}</span>
              </div>
            )}
            {property.bathrooms > 0 && (
              <div className="flex items-center gap-1">
                <Bath className="h-4 w-4" />
                <span>{property.bathrooms}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Maximize className="h-4 w-4" />
              <span>{property.size}㎡</span>
            </div>
          </div>

          {/* AI Analysis Button */}
          <div className="space-y-3">
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={(e) => {
                e.preventDefault();
                setShowAIAnalysis(!showAIAnalysis);
              }}
            >
              <Sparkles className="mr-2 h-4 w-4" />
              AI ANALYSIS
            </Button>

            {/* AI Analysis Results */}
            {showAIAnalysis && (
              <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bot className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">AI Deal Score:</span>
                  </div>
                  <Badge className="bg-primary text-primary-foreground">
                    {aiAnalysis.score}/100
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Risk Level:</span>
                  <Badge className={aiAnalysis.riskColor}>
                    {aiAnalysis.riskLevel}
                  </Badge>
                </div>
                
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {aiAnalysis.explanation}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
    </div>
  );
};

export default PropertyCard;
