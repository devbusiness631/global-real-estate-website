import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Property } from "@/data/properties";
import { GitCompare, Bed, Bath, Maximize, MapPin, Calendar, X } from "lucide-react";
import { useState } from "react";

interface PropertyComparisonProps {
  properties: Property[];
  onRemove?: (id: string) => void;
}

const PropertyComparison = ({ properties, onRemove }: PropertyComparisonProps) => {
  const [open, setOpen] = useState(false);

  const formatPrice = (price: number) => {
    return `$${(price / 1000000).toFixed(1)}M`;
  };

  if (properties.length === 0) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="fixed bottom-6 right-6 shadow-lg z-40">
          <GitCompare className="mr-2 h-4 w-4" />
          Compare ({properties.length})
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Property Comparison</DialogTitle>
          <DialogDescription>
            Compare up to {properties.length} properties side by side
          </DialogDescription>
        </DialogHeader>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {properties.map((property) => (
            <Card key={property.id}>
              {onRemove && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 z-10"
                  onClick={() => onRemove(property.id)}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
              
              <div className="relative h-40">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover rounded-t-lg"
                />
              </div>

              <CardHeader>
                <CardTitle className="text-lg line-clamp-2">{property.title}</CardTitle>
                <div className="text-2xl font-bold text-primary">
                  {formatPrice(property.price)}
                </div>
              </CardHeader>

              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
                  <span className="line-clamp-1">{property.city}, {property.prefecture}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {property.bedrooms > 0 && (
                    <div className="flex items-center gap-1">
                      <Bed className="h-4 w-4" />
                      <span>{property.bedrooms} beds</span>
                    </div>
                  )}
                  {property.bathrooms > 0 && (
                    <div className="flex items-center gap-1">
                      <Bath className="h-4 w-4" />
                      <span>{property.bathrooms} baths</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Maximize className="h-4 w-4" />
                    <span>{property.size}㎡</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{property.age} years</span>
                  </div>
                </div>

                <div className="pt-2 border-t">
                  <p className="font-semibold mb-1">Type</p>
                  <p className="text-muted-foreground capitalize">{property.propertyType}</p>
                </div>

                <div>
                  <p className="font-semibold mb-1">Features ({property.features.length})</p>
                  <ul className="text-muted-foreground space-y-1">
                    {property.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="text-xs line-clamp-1">• {feature}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PropertyComparison;
