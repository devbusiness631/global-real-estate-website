import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Bell,
  Search,
  Plus,
  Edit,
  Trash2,
  MapPin,
  Home,
  DollarSign,
  Filter,
  Mail,
  Phone,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SavedSearch {
  id: string;
  name: string;
  filters: {
    searchQuery: string;
    propertyType: string;
    prefecture: string;
    city: string;
    minPrice: number;
    maxPrice: number;
    minBedrooms: number;
    minBathrooms: number;
    minSize: number;
    maxSize: number;
  };
  notifications: {
    email: boolean;
    sms: boolean;
    frequency: 'instant' | 'daily' | 'weekly';
  };
  isActive: boolean;
  createdAt: string;
  lastNotification: string | null;
  matchCount: number;
}

const SavedSearches = () => {
  const [open, setOpen] = useState(false);
  const [editingSearch, setEditingSearch] = useState<SavedSearch | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [searchToDelete, setSearchToDelete] = useState<string | null>(null);
  const { toast } = useToast();

  // Mock saved searches data
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([
    {
      id: '1',
      name: 'New York Luxury Apartments',
      filters: {
        searchQuery: 'luxury apartment',
        propertyType: 'apartment',
        prefecture: 'North America',
        city: 'New York',
        minPrice: 3000000,
        maxPrice: 8000000,
        minBedrooms: 2,
        minBathrooms: 1,
        minSize: 80,
        maxSize: 150
      },
      notifications: {
        email: true,
        sms: false,
        frequency: 'daily'
      },
      isActive: true,
      createdAt: '2024-01-15',
      lastNotification: '2024-01-20',
      matchCount: 12
    },
    {
      id: '2',
      name: 'Dubai Investment Properties',
      filters: {
        searchQuery: '',
        propertyType: 'apartment',
        prefecture: 'Middle East',
        city: 'Dubai',
        minPrice: 2000000,
        maxPrice: 6000000,
        minBedrooms: 1,
        minBathrooms: 1,
        minSize: 50,
        maxSize: 100
      },
      notifications: {
        email: true,
        sms: true,
        frequency: 'instant'
      },
      isActive: true,
      createdAt: '2024-01-10',
      lastNotification: '2024-01-19',
      matchCount: 8
    },
    {
      id: '3',
      name: 'Family Homes in Sydney',
      filters: {
        searchQuery: 'family house',
        propertyType: 'house',
        prefecture: 'Asia-Pacific',
        city: 'Sydney',
        minPrice: 2500000,
        maxPrice: 7000000,
        minBedrooms: 3,
        minBathrooms: 2,
        minSize: 120,
        maxSize: 200
      },
      notifications: {
        email: true,
        sms: false,
        frequency: 'weekly'
      },
      isActive: false,
      createdAt: '2024-01-05',
      lastNotification: null,
      matchCount: 5
    }
  ]);

  const [newSearch, setNewSearch] = useState<Partial<SavedSearch>>({
    name: '',
    filters: {
      searchQuery: '',
      propertyType: 'all',
      prefecture: 'All',
      city: '',
      minPrice: 0,
      maxPrice: 0,
      minBedrooms: 0,
      minBathrooms: 0,
      minSize: 0,
      maxSize: 0
    },
    notifications: {
      email: true,
      sms: false,
      frequency: 'daily'
    },
    isActive: true
  });

  const formatCurrency = (amount: number) => {
    if (amount === 0) return 'Any';
    return `$${(amount / 1000000).toFixed(1)}M`;
  };

  const handleCreateSearch = () => {
    if (!newSearch.name) {
      toast({
        title: "Error",
        description: "Please enter a search name",
        variant: "destructive"
      });
      return;
    }

    const search: SavedSearch = {
      id: Date.now().toString(),
      name: newSearch.name!,
      filters: newSearch.filters!,
      notifications: newSearch.notifications!,
      isActive: newSearch.isActive!,
      createdAt: new Date().toISOString().split('T')[0],
      lastNotification: null,
      matchCount: 0
    };

    setSavedSearches(prev => [search, ...prev]);
    setNewSearch({
      name: '',
      filters: {
        searchQuery: '',
        propertyType: 'all',
        prefecture: 'All',
        city: '',
        minPrice: 0,
        maxPrice: 0,
        minBedrooms: 0,
        minBathrooms: 0,
        minSize: 0,
        maxSize: 0
      },
      notifications: {
        email: true,
        sms: false,
        frequency: 'daily'
      },
      isActive: true
    });
    setOpen(false);
    
    toast({
      title: "Success",
      description: "Saved search created successfully",
    });
  };

  const handleUpdateSearch = () => {
    if (!editingSearch) return;

    setSavedSearches(prev => prev.map(search => 
      search.id === editingSearch.id ? editingSearch : search
    ));
    setEditingSearch(null);
    
    toast({
      title: "Success",
      description: "Saved search updated successfully",
    });
  };

  const handleDeleteSearch = (id: string) => {
    setSavedSearches(prev => prev.filter(search => search.id !== id));
    setDeleteDialogOpen(false);
    setSearchToDelete(null);
    
    toast({
      title: "Success",
      description: "Saved search deleted successfully",
    });
  };

  const toggleSearchActive = (id: string) => {
    setSavedSearches(prev => prev.map(search => 
      search.id === id ? { ...search, isActive: !search.isActive } : search
    ));
  };

  const getFrequencyColor = (frequency: string) => {
    switch (frequency) {
      case 'instant': return 'bg-red-100 text-red-800';
      case 'daily': return 'bg-yellow-100 text-yellow-800';
      case 'weekly': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Saved Searches</h2>
          <p className="text-muted-foreground">
            Manage your property search alerts and notifications
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Search
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create Saved Search</DialogTitle>
              <DialogDescription>
                Set up alerts for properties that match your criteria
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6 mt-4">
              <div>
                <Label htmlFor="searchName">Search Name</Label>
                <Input
                  id="searchName"
                  value={newSearch.name || ''}
                  onChange={(e) => setNewSearch(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., New York Luxury Apartments"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="propertyType">Property Type</Label>
                  <Select 
                    value={newSearch.filters?.propertyType || 'all'} 
                    onValueChange={(value) => setNewSearch(prev => ({ 
                      ...prev, 
                      filters: { ...prev.filters!, propertyType: value }
                    }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="house">House</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                      <SelectItem value="land">Land</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="prefecture">Region</Label>
                  <Select 
                    value={newSearch.filters?.prefecture || 'All'} 
                    onValueChange={(value) => setNewSearch(prev => ({ 
                      ...prev, 
                      filters: { ...prev.filters!, prefecture: value }
                    }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Regions</SelectItem>
                      <SelectItem value="North America">North America</SelectItem>
                      <SelectItem value="Europe">Europe</SelectItem>
                      <SelectItem value="Middle East">Middle East</SelectItem>
                      <SelectItem value="Asia-Pacific">Asia-Pacific</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="minPrice">Min Price</Label>
                  <Input
                    id="minPrice"
                    type="number"
                    value={newSearch.filters?.minPrice || ''}
                    onChange={(e) => setNewSearch(prev => ({ 
                      ...prev, 
                      filters: { ...prev.filters!, minPrice: Number(e.target.value) || 0 }
                    }))}
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="maxPrice">Max Price</Label>
                  <Input
                    id="maxPrice"
                    type="number"
                    value={newSearch.filters?.maxPrice || ''}
                    onChange={(e) => setNewSearch(prev => ({ 
                      ...prev, 
                      filters: { ...prev.filters!, maxPrice: Number(e.target.value) || 0 }
                    }))}
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="minBedrooms">Min Bedrooms</Label>
                  <Select 
                    value={newSearch.filters?.minBedrooms?.toString() || '0'} 
                    onValueChange={(value) => setNewSearch(prev => ({ 
                      ...prev, 
                      filters: { ...prev.filters!, minBedrooms: Number(value) }
                    }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Any</SelectItem>
                      <SelectItem value="1">1+</SelectItem>
                      <SelectItem value="2">2+</SelectItem>
                      <SelectItem value="3">3+</SelectItem>
                      <SelectItem value="4">4+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="minBathrooms">Min Bathrooms</Label>
                  <Select 
                    value={newSearch.filters?.minBathrooms?.toString() || '0'} 
                    onValueChange={(value) => setNewSearch(prev => ({ 
                      ...prev, 
                      filters: { ...prev.filters!, minBathrooms: Number(value) }
                    }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Any</SelectItem>
                      <SelectItem value="1">1+</SelectItem>
                      <SelectItem value="2">2+</SelectItem>
                      <SelectItem value="3">3+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <Label>Notification Settings</Label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span>Email Notifications</span>
                    </div>
                    <Switch
                      checked={newSearch.notifications?.email || false}
                      onCheckedChange={(checked) => setNewSearch(prev => ({ 
                        ...prev, 
                        notifications: { ...prev.notifications!, email: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>SMS Notifications</span>
                    </div>
                    <Switch
                      checked={newSearch.notifications?.sms || false}
                      onCheckedChange={(checked) => setNewSearch(prev => ({ 
                        ...prev, 
                        notifications: { ...prev.notifications!, sms: checked }
                      }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="frequency">Notification Frequency</Label>
                    <Select 
                      value={newSearch.notifications?.frequency || 'daily'} 
                      onValueChange={(value: any) => setNewSearch(prev => ({ 
                        ...prev, 
                        notifications: { ...prev.notifications!, frequency: value }
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="instant">Instant</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateSearch}>
                  Create Search
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Saved Searches List */}
      <div className="space-y-4">
        {savedSearches.map((search) => (
          <Card key={search.id}>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    <h3 className="font-semibold">{search.name}</h3>
                  </div>
                  <Badge variant={search.isActive ? 'default' : 'secondary'}>
                    {search.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                  <Badge className={getFrequencyColor(search.notifications.frequency)}>
                    {search.notifications.frequency}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditingSearch(search)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSearchToDelete(search.id);
                      setDeleteDialogOpen(true);
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Home className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{search.filters.propertyType}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{search.filters.prefecture}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    {formatCurrency(search.filters.minPrice)} - {formatCurrency(search.filters.maxPrice)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{search.matchCount} matches</span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div className="text-sm text-muted-foreground">
                  Created {new Date(search.createdAt).toLocaleDateString()}
                  {search.lastNotification && (
                    <span> • Last notification {new Date(search.lastNotification).toLocaleDateString()}</span>
                  )}
                </div>
                <Switch
                  checked={search.isActive}
                  onCheckedChange={() => toggleSearchActive(search.id)}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Saved Search</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this saved search? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => searchToDelete && handleDeleteSearch(searchToDelete)}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default SavedSearches;
