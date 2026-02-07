import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";

// Additional property images using global real estate photography
const luxuryApartment =
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&h=600&fit=crop&crop=center";
const modernLoft =
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop&crop=center";
const familyHome =
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&auto=format&fit=crop&crop=center";
const investmentLand =
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop&crop=center";
const traditionalMachiya =
  "https://images.unsplash.com/photo-1448630360428-65456885c650?w=800&h=600&fit=crop&crop=center"; // historic European townhouse
const japaneseGarden =
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop&crop=center"; // generic landscaped park
const tokyoSkyline =
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&h=600&fit=crop&crop=center"; // global city skyline
const modernKitchen =
  "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&h=600&fit=crop&crop=center";
const luxuryBathroom =
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&h=600&fit=crop&crop=center";

export interface Property {
  id: string;
  title: string;
  price: number;
  priceType: 'sale' | 'rent';
  address: string;
  city: string;
  prefecture: string;
  propertyType: 'apartment' | 'house' | 'land' | 'commercial';
  bedrooms: number;
  bathrooms: number;
  size: number;
  age: number;
  description: string;
  features: string[];
  image: string;
  images: string[];
  lat: number;
  lng: number;
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'Luxury Manhattan Skyline Apartment',
    price: 8500000,
    priceType: 'sale',
    address: '350 W 50th St',
    city: 'New York',
    prefecture: 'USA',
    propertyType: 'apartment',
    bedrooms: 3,
    bathrooms: 2,
    size: 95,
    age: 2,
    description: 'Experience unparalleled luxury in this stunning 3-bedroom apartment featuring floor-to-ceiling windows with breathtaking Manhattan skyline views. Located in the heart of Midtown, this modern residence offers premium finishes, an open-concept living space, and access to world-class amenities.',
    features: ['Floor-to-ceiling windows', 'City skyline views', 'Modern kitchen', 'Parking included', 'Gym access', '24/7 security'],
    image: luxuryApartment,
    images: [luxuryApartment, tokyoSkyline, modernKitchen],
    lat: 40.7624,
    lng: -73.9881
  },
  {
    id: '2',
    title: 'Classic London Townhouse with Garden',
    price: 5200000,
    priceType: 'sale',
    address: 'Kensington High Street',
    city: 'London',
    prefecture: 'UK',
    propertyType: 'house',
    bedrooms: 4,
    bathrooms: 3,
    size: 180,
    age: 15,
    description: 'Beautifully maintained townhouse in one of London’s most desirable neighborhoods. This 4-bedroom home blends classic architecture with modern conveniences and features a serene private garden, perfect for families and entertaining.',
    features: ['Private garden', 'Classic architecture', 'Renovated interior', 'Parking for 2 cars', 'Near top schools', 'Storage room'],
    image: japaneseGarden,
    images: [japaneseGarden, property2, luxuryBathroom],
    lat: 51.4991,
    lng: -0.1935
  },
  {
    id: '3',
    title: 'Modern Singapore Marina Bay Loft',
    price: 6100000,
    priceType: 'sale',
    address: 'Marina Boulevard',
    city: 'Singapore',
    prefecture: 'Singapore',
    propertyType: 'apartment',
    bedrooms: 2,
    bathrooms: 2,
    size: 82,
    age: 1,
    description: 'Brand new luxury loft in Singapore’s vibrant Marina Bay district. This contemporary 2-bedroom apartment features an open-concept design, premium appliances, and sophisticated finishes throughout. Perfect for professionals and couples seeking modern urban living.',
    features: ['Open-concept design', 'Premium appliances', 'Balcony', 'Smart home system', 'Concierge service', 'Rooftop terrace access'],
    image: modernLoft,
    images: [modernLoft, property3, luxuryBathroom],
    lat: 1.2801,
    lng: 103.8545
  },
  {
    id: '4',
    title: 'Spacious Family Home in Sydney',
    price: 4200000,
    priceType: 'sale',
    address: 'Rose Bay',
    city: 'Sydney',
    prefecture: 'Australia',
    propertyType: 'house',
    bedrooms: 5,
    bathrooms: 3,
    size: 200,
    age: 8,
    description: 'Perfect family residence in a sought-after Sydney neighborhood. This spacious 5-bedroom house offers generous living spaces, a modern kitchen, and a large backyard. Close to international schools, beaches, and shopping centers.',
    features: ['Large backyard', '5 bedrooms', 'Modern kitchen', 'Garage', 'Near schools', 'Quiet neighborhood'],
    image: familyHome,
    images: [familyHome, property1, modernKitchen],
    lat: -33.8715,
    lng: 151.2681
  },
  {
    id: '5',
    title: 'Prime Development Land in Dubai Marina',
    price: 12000000,
    priceType: 'sale',
    address: 'Dubai Marina',
    city: 'Dubai',
    prefecture: 'UAE',
    propertyType: 'land',
    bedrooms: 0,
    bathrooms: 0,
    size: 320,
    age: 0,
    description: 'Prime development land in the rapidly growing Dubai Marina area. This plot offers excellent investment potential with mixed-use zoning approval. Ideal for developers and institutional investors.',
    features: ['Mixed-use zoning', 'Prime location', 'Development ready', 'Marina views', 'High growth area', 'Utilities ready'],
    image: investmentLand,
    images: [investmentLand, tokyoSkyline, japaneseGarden],
    lat: 25.0800,
    lng: 55.1400
  },
  {
    id: '6',
    title: 'Historic Townhouse in Paris',
    price: 7300000,
    priceType: 'sale',
    address: 'Le Marais',
    city: 'Paris',
    prefecture: 'France',
    propertyType: 'house',
    bedrooms: 3,
    bathrooms: 2,
    size: 140,
    age: 80,
    description: 'Rare opportunity to own a beautifully restored historic townhouse in the heart of Le Marais. This charming 3-bedroom property preserves authentic architectural elements while offering modern comforts.',
    features: ['Historic property', 'Restored interior', 'Courtyard', 'Near galleries', 'Central location', 'Cultural district'],
    image: traditionalMachiya,
    images: [traditionalMachiya, japaneseGarden, property3],
    lat: 48.8589,
    lng: 2.3625
  }
];

export const propertyTypes = ['apartment', 'house', 'land', 'commercial'] as const;
export const prefectures = ['All Regions', 'North America', 'Europe', 'Middle East', 'Asia-Pacific'] as const;
export const priceRanges = [
  { label: 'Any', min: 0, max: Infinity },
  { label: '~$3M', min: 0, max: 3000000 },
  { label: '$3M~$6M', min: 3000000, max: 6000000 },
  { label: '$6M~$10M', min: 6000000, max: 10000000 },
  { label: '$10M+', min: 10000000, max: Infinity },
] as const;
