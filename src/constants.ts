import { Property } from "./types";

export const PROPERTIES: Property[] = [
  {
    id: "1",
    title: "Modern Glass Villa",
    price: 2450000,
    location: "Beverly Hills, CA",
    type: "Buy",
    category: "Villa",
    beds: 5,
    baths: 6,
    sqft: 5200,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1920",
    description: "Experience luxury living in this stunning modern glass villa. Featuring floor-to-ceiling windows, an infinity pool, and breathtaking city views.",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?auto=format&fit=crop&q=80&w=1920"
    ],
    features: ["Infinity Pool", "Home Cinema", "Smart Home System", "Wine Cellar", "Gym"],
    agent: {
      name: "Sarah Jenkins",
      phone: "+1 (555) 123-4567",
      email: "sarah@primeestate.com",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    }
  },
  {
    id: "2",
    title: "Skyline Penthouse",
    price: 12500,
    location: "Manhattan, NY",
    type: "Rent",
    category: "Penthouse",
    beds: 3,
    baths: 3,
    sqft: 2800,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1920",
    description: "Live at the top of the world in this exquisite Manhattan penthouse. Features a private terrace and panoramic views of Central Park.",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1920"
    ],
    features: ["Private Terrace", "Concierge Service", "Floor-to-ceiling Windows", "Chef's Kitchen"],
    agent: {
      name: "Michael Chen",
      phone: "+1 (555) 987-6543",
      email: "michael@primeestate.com",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
    }
  },
  {
    id: "3",
    title: "Coastal Retreat",
    price: 3800000,
    location: "Malibu, CA",
    type: "Buy",
    category: "House",
    beds: 4,
    baths: 4,
    sqft: 4100,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1920",
    description: "A serene coastal retreat with direct beach access. Modern organic design that blends seamlessly with the natural surroundings.",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1920"
    ],
    features: ["Beachfront", "Outdoor Kitchen", "Solar Panels", "Guest House"],
    agent: {
      name: "Sarah Jenkins",
      phone: "+1 (555) 123-4567",
      email: "sarah@primeestate.com",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    }
  },
  {
    id: "4",
    title: "Urban Loft Apartment",
    price: 4500,
    location: "Brooklyn, NY",
    type: "Rent",
    category: "Apartment",
    beds: 2,
    baths: 2,
    sqft: 1400,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1920",
    description: "A stylish urban loft in the heart of Brooklyn. High ceilings, exposed brick, and modern industrial finishes.",
    gallery: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1920"
    ],
    features: ["Exposed Brick", "Industrial Style", "High Ceilings", "Rooftop Access"],
    agent: {
      name: "Michael Chen",
      phone: "+1 (555) 987-6543",
      email: "michael@primeestate.com",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
    }
  },
  {
    id: "5",
    title: "Luxury Studio Apartment",
    price: 3200,
    location: "Downtown Chicago, IL",
    type: "Rent",
    category: "Apartment",
    beds: 1,
    baths: 1,
    sqft: 850,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1920",
    description: "Modern studio apartment with premium finishes and access to world-class building amenities.",
    gallery: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=1920"
    ],
    features: ["Gym Access", "24/7 Security", "Smart Locks", "City Views"],
    agent: {
      name: "Sarah Jenkins",
      phone: "+1 (555) 123-4567",
      email: "sarah@primeestate.com",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    }
  },
  {
    id: "6",
    title: "Riverside Apartment",
    price: 5200,
    location: "Austin, TX",
    type: "Rent",
    category: "Apartment",
    beds: 3,
    baths: 2,
    sqft: 1800,
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=1920",
    description: "Spacious riverside apartment with a private balcony and stunning views of the Colorado River.",
    gallery: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1920"
    ],
    features: ["Private Balcony", "River View", "Walk-in Closet", "Hardwood Floors"],
    agent: {
      name: "Michael Chen",
      phone: "+1 (555) 987-6543",
      email: "michael@primeestate.com",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
    }
  },
  {
    id: "7",
    title: "Mediterranean Villa",
    price: 3200000,
    location: "Santa Barbara, CA",
    type: "Buy",
    category: "Villa",
    beds: 6,
    baths: 7,
    sqft: 6500,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1920",
    description: "A breathtaking Mediterranean villa with lush gardens, a private vineyard, and expansive ocean views.",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1920"
    ],
    features: ["Private Vineyard", "Ocean View", "Guest House", "Wine Cellar"],
    agent: {
      name: "Sarah Jenkins",
      phone: "+1 (555) 123-4567",
      email: "sarah@primeestate.com",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    }
  },
  {
    id: "8",
    title: "Ultra-Modern Estate",
    price: 5900000,
    location: "Bel Air, CA",
    type: "Buy",
    category: "Villa",
    beds: 7,
    baths: 9,
    sqft: 12000,
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1920",
    description: "An architectural masterpiece in Bel Air. This ultra-modern estate offers unparalleled luxury and privacy.",
    gallery: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?auto=format&fit=crop&q=80&w=1920"
    ],
    features: ["Infinity Pool", "Helipad", "Automated Security", "Tennis Court"],
    agent: {
      name: "Michael Chen",
      phone: "+1 (555) 987-6543",
      email: "michael@primeestate.com",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
    }
  },
  {
    id: "9",
    title: "Royal Penthouse",
    price: 18000,
    location: "London, UK",
    type: "Rent",
    category: "Penthouse",
    beds: 4,
    baths: 4,
    sqft: 3500,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1920",
    description: "Experience royal living in this London penthouse. Features classic design with modern luxury amenities.",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=1920"
    ],
    features: ["24/7 Concierge", "Private Elevator", "Library", "Spa Access"],
    agent: {
      name: "Sarah Jenkins",
      phone: "+1 (555) 123-4567",
      email: "sarah@primeestate.com",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    }
  },
  {
    id: "10",
    title: "Urban Sky Suite",
    price: 9500,
    location: "Tokyo, Japan",
    type: "Rent",
    category: "Penthouse",
    beds: 2,
    baths: 2,
    sqft: 2200,
    image: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&q=80&w=1920",
    description: "A sleek, minimalist penthouse in the heart of Tokyo. Offers stunning views of the city skyline and Mount Fuji.",
    gallery: [
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1920"
    ],
    features: ["Smart Home", "Floor Heating", "City Views", "Zen Garden"],
    agent: {
      name: "Michael Chen",
      phone: "+1 (555) 987-6543",
      email: "michael@primeestate.com",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
    }
  },
  {
    id: "11",
    title: "Modern Family Home",
    price: 1250000,
    location: "Seattle, WA",
    type: "Buy",
    category: "House",
    beds: 4,
    baths: 3,
    sqft: 3200,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1920",
    description: "A beautiful modern family home with an open floor plan, large backyard, and high-end finishes.",
    gallery: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1920"
    ],
    features: ["Large Backyard", "Open Floor Plan", "Gourmet Kitchen", "Home Office"],
    agent: {
      name: "Sarah Jenkins",
      phone: "+1 (555) 123-4567",
      email: "sarah@primeestate.com",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    }
  },
  {
    id: "12",
    title: "Suburban Oasis",
    price: 950000,
    location: "Plano, TX",
    type: "Buy",
    category: "House",
    beds: 5,
    baths: 4,
    sqft: 3800,
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1920",
    description: "A spacious suburban home perfect for families. Features a private pool, media room, and a three-car garage.",
    gallery: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1920"
    ],
    features: ["Private Pool", "Media Room", "3-Car Garage", "Outdoor Patio"],
    agent: {
      name: "Michael Chen",
      phone: "+1 (555) 987-6543",
      email: "michael@primeestate.com",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
    }
  }
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Properties", href: "/properties" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
];
