import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import MortgageCalculator from "@/components/MortgageCalculator";
import InvestmentCalculator from "@/components/InvestmentCalculator";
import PropertyValuation from "@/components/PropertyValuation";
import NeighborhoodInsights from "@/components/NeighborhoodInsights";
import VirtualTour from "@/components/VirtualTour";
import AIInvestmentAnalysis from "@/components/AIInvestmentAnalysis";
import ShareProperty from "@/components/ShareProperty";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { properties } from "@/data/properties";
import { useParams, Link } from "react-router-dom";
import { useFavorites } from "@/hooks/use-favorites";
import {
  Bed,
  Bath,
  Maximize,
  MapPin,
  Calendar,
  Home,
  ArrowLeft,
  Phone,
  Heart,
  Check,
} from "lucide-react";

const PropertyDetail = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id === id);
  const { isFavorite, toggleFavorite } = useFavorites();
  const isFav = property ? isFavorite(property.id) : false;

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Property Not Found</h1>
          <Link to="/properties">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Properties
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return `$${(price / 1000000).toFixed(1)}M`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button & Actions */}
        <div className="flex justify-between items-center mb-6">
          <Link to="/properties">
            <Button variant="ghost">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Properties
            </Button>
          </Link>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => toggleFavorite(property.id)}
            >
              <Heart className={`h-4 w-4 ${isFav ? "fill-current text-red-500" : ""}`} />
            </Button>
            <ShareProperty propertyTitle={property.title} propertyId={property.id} />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="relative h-96 rounded-xl overflow-hidden">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge className="bg-secondary text-secondary-foreground font-semibold">
                  {property.priceType === "sale" ? "For Sale" : "For Rent"}
                </Badge>
                <Badge variant="outline" className="bg-background/90 backdrop-blur">
                  {property.propertyType}
                </Badge>
              </div>
            </div>

            {/* Property Info */}
            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
                    <div className="flex items-center text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>
                        {property.address}, {property.city}, {property.prefecture}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-primary">
                      {formatPrice(property.price)}
                    </p>
                    {property.priceType === "rent" && (
                      <p className="text-sm text-muted-foreground">per month</p>
                    )}
                  </div>
                </div>

                {/* Key Details */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y">
                  {property.bedrooms > 0 && (
                    <div className="flex items-center gap-2">
                      <Bed className="h-5 w-5 text-accent" />
                      <div>
                        <p className="text-sm text-muted-foreground">Bedrooms</p>
                        <p className="font-semibold">{property.bedrooms}</p>
                      </div>
                    </div>
                  )}
                  {property.bathrooms > 0 && (
                    <div className="flex items-center gap-2">
                      <Bath className="h-5 w-5 text-accent" />
                      <div>
                        <p className="text-sm text-muted-foreground">Bathrooms</p>
                        <p className="font-semibold">{property.bathrooms}</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Maximize className="h-5 w-5 text-accent" />
                    <div>
                      <p className="text-sm text-muted-foreground">Size</p>
                      <p className="font-semibold">{property.size}㎡</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-accent" />
                    <div>
                      <p className="text-sm text-muted-foreground">Age</p>
                      <p className="font-semibold">{property.age} years</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mt-6">
                  <h2 className="text-xl font-bold mb-3">Description</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {property.description}
                  </p>
                </div>

                {/* Features */}
                <div className="mt-6">
                  <h2 className="text-xl font-bold mb-3">Features</h2>
                  <div className="grid md:grid-cols-2 gap-3">
                    {property.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-accent flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Map Placeholder */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Location</h2>
                <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <MapPin className="h-12 w-12 mx-auto mb-2" />
                    <p>Map Integration Available</p>
                    <p className="text-sm">Lat: {property.lat}, Lng: {property.lng}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Get in Touch</h3>

                <div className="space-y-3">
                  <ContactForm 
                    propertyTitle={property.title}
                    propertyId={property.id}
                  />

                  <MortgageCalculator propertyPrice={property.price} />
                  
                  <InvestmentCalculator 
                    propertyPrice={property.price}
                    monthlyRent={property.priceType === 'rent' ? property.price : property.price * 0.003}
                  />
                  
                  <PropertyValuation 
                    propertyId={property.id}
                    initialData={{
                      address: property.address,
                      propertyType: property.propertyType,
                      size: property.size,
                      bedrooms: property.bedrooms,
                      bathrooms: property.bathrooms,
                      age: property.age,
                      condition: 'good'
                    }}
                  />
                  
                  <NeighborhoodInsights 
                    address={property.address}
                    prefecture={property.prefecture}
                    city={property.city}
                  />
                  
                  <VirtualTour 
                    propertyId={property.id}
                    propertyTitle={property.title}
                    tourImages={property.images}
                    hasVirtualTour={true}
                  />
                  
                  <AIInvestmentAnalysis 
                    propertyId={property.id}
                    propertyData={{
                      price: property.price,
                      location: `${property.city}, ${property.prefecture}`,
                      propertyType: property.propertyType,
                      size: property.size,
                      age: property.age
                    }}
                  />

                  <Button variant="outline" className="w-full" size="lg">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Agent
                  </Button>

                  <div className="pt-4 border-t">
                    <h4 className="font-semibold mb-2">Property ID</h4>
                    <p className="text-sm text-muted-foreground">{property.id}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Listed Date</h4>
                    <p className="text-sm text-muted-foreground">January 2025</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Property Type</h4>
                    <p className="text-sm text-muted-foreground capitalize">
                      {property.propertyType}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 bg-primary text-primary-foreground mt-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">© 2025 Global Estate. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default PropertyDetail;
