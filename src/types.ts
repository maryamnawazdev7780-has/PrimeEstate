export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  type: 'Buy' | 'Rent';
  category: 'House' | 'Apartment' | 'Villa' | 'Penthouse';
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  description: string;
  gallery: string[];
  features: string[];
  agent: {
    name: string;
    phone: string;
    email: string;
    image: string;
  };
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  propertyId?: string;
  createdAt: string;
}
