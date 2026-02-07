import Navbar from "@/components/Navbar";
import PropertyCard from "@/components/PropertyCard";
import SearchFilters, { FilterState } from "@/components/SearchFilters";
import PropertyComparison from "@/components/PropertyComparison";
import { properties, priceRanges, Property } from "@/data/properties";
import { useState, useMemo } from "react";
import { useToast } from "@/hooks/use-toast";

const Properties = () => {
  const { toast } = useToast();
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: "",
    propertyType: "all",
    prefecture: "All",
    priceRange: "any",
    minBedrooms: "any",
  });
  const [comparisonList, setComparisonList] = useState<Property[]>([]);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      // Search query
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesSearch =
          property.title.toLowerCase().includes(query) ||
          property.city.toLowerCase().includes(query) ||
          property.prefecture.toLowerCase().includes(query) ||
          property.address.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Property type
      if (filters.propertyType !== "all" && property.propertyType !== filters.propertyType) {
        return false;
      }

      // Prefecture
      if (filters.prefecture !== "All" && property.prefecture !== filters.prefecture) {
        return false;
      }

      // Price range
      if (filters.priceRange !== "any") {
        const range = priceRanges.find((r) => r.label === filters.priceRange);
        if (range) {
          if (property.price < range.min || property.price > range.max) {
            return false;
          }
        }
      }

      // Min bedrooms
      if (filters.minBedrooms !== "any") {
        const minBed = parseInt(filters.minBedrooms);
        if (property.bedrooms < minBed) {
          return false;
        }
      }

      return true;
    });
  }, [filters]);

  const handleCompare = (property: Property) => {
    const isAlreadyInList = comparisonList.some((p) => p.id === property.id);
    
    if (isAlreadyInList) {
      setComparisonList(comparisonList.filter((p) => p.id !== property.id));
      toast({
        title: "Removed from comparison",
        description: property.title,
      });
    } else {
      if (comparisonList.length >= 3) {
        toast({
          title: "Maximum reached",
          description: "You can compare up to 3 properties at once",
          variant: "destructive",
        });
        return;
      }
      setComparisonList([...comparisonList, property]);
      toast({
        title: "Added to comparison",
        description: property.title,
      });
    }
  };

  const removeFromComparison = (propertyId: string) => {
    setComparisonList(comparisonList.filter((p) => p.id !== propertyId));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">All Properties</h1>
          <p className="text-muted-foreground">
            Showing {filteredProperties.length} of {properties.length} properties
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <SearchFilters onFilterChange={setFilters} />
          </aside>

          {/* Properties Grid */}
          <div className="lg:col-span-3">
            {filteredProperties.length > 0 ? (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard 
                    key={property.id} 
                    property={property}
                    onCompare={handleCompare}
                    isInComparison={comparisonList.some((p) => p.id === property.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-xl text-muted-foreground">
                  No properties found matching your criteria.
                </p>
                <p className="text-muted-foreground mt-2">
                  Try adjusting your filters to see more results.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Property Comparison */}
      {comparisonList.length > 0 && (
        <PropertyComparison 
          properties={comparisonList}
          onRemove={removeFromComparison}
        />
      )}

      {/* Footer */}
      <footer className="py-12 bg-primary text-primary-foreground mt-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">© 2025 Global Estate. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Properties;
