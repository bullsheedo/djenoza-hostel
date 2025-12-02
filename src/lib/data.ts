// Mock data for the hostel - in production, this would come from a database

export interface Room {
  id: number;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  capacity: number;
  beds: string;
  amenities: string[];
  images: string[];
}

export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
  price: number | null;
}

export const rooms: Room[] = [
  {
    id: 1,
    name: "Ocean View Suite",
    description: "Wake up to stunning ocean views in our premium suite",
    longDescription: "Our Ocean View Suite offers an unparalleled coastal experience. Floor-to-ceiling windows provide breathtaking panoramic views of the ocean, while the carefully curated interior creates a serene and luxurious atmosphere. Perfect for couples or solo travelers seeking a premium stay.",
    price: 150,
    capacity: 2,
    beds: "1 King Bed",
    amenities: ["Ocean View", "Private Bathroom", "Air Conditioning", "Mini Fridge", "Coffee Maker", "Free WiFi", "Smart TV", "Balcony"],
    images: ["/rooms/ocean-1.jpg", "/rooms/ocean-2.jpg", "/rooms/ocean-3.jpg"],
  },
  {
    id: 2,
    name: "Garden Retreat",
    description: "A peaceful escape surrounded by lush gardens",
    longDescription: "The Garden Retreat is a tranquil haven nestled among our lush tropical gardens. Wake up to the sound of birds and enjoy your morning coffee on the private patio. This room combines natural beauty with modern comfort for a truly restorative experience.",
    price: 120,
    capacity: 2,
    beds: "1 Queen Bed",
    amenities: ["Garden View", "Private Bathroom", "Air Conditioning", "Private Patio", "Free WiFi", "Reading Nook"],
    images: ["/rooms/garden-1.jpg", "/rooms/garden-2.jpg", "/rooms/garden-3.jpg"],
  },
  {
    id: 3,
    name: "Cozy Private Room",
    description: "Comfortable and intimate space for solo travelers",
    longDescription: "Our Cozy Private Room is perfect for solo travelers or those seeking an affordable yet comfortable private space. Thoughtfully designed to maximize comfort in a compact layout, this room offers everything you need for a great stay.",
    price: 80,
    capacity: 1,
    beds: "1 Double Bed",
    amenities: ["Shared Bathroom", "Air Conditioning", "Free WiFi", "Locker", "Reading Light"],
    images: ["/rooms/private-1.jpg", "/rooms/private-2.jpg"],
  },
  {
    id: 4,
    name: "Shared Dorm (6 Beds)",
    description: "Social atmosphere with modern shared facilities",
    longDescription: "Our 6-bed mixed dorm is perfect for backpackers and social travelers. Each bed comes with a personal locker, reading light, and USB charging port. Meet fellow travelers in our comfortable common areas and make memories that last a lifetime.",
    price: 35,
    capacity: 1,
    beds: "1 Bunk Bed",
    amenities: ["Shared Bathroom", "Locker", "Reading Light", "USB Charging", "Free WiFi", "Common Area Access"],
    images: ["/rooms/dorm-1.jpg", "/rooms/dorm-2.jpg"],
  },
  {
    id: 5,
    name: "Family Suite",
    description: "Spacious accommodation for families or groups",
    longDescription: "Our Family Suite is designed with families and groups in mind. With ample space, multiple beds, and a private bathroom, everyone can enjoy their stay together. The suite features a comfortable seating area and views of our beautiful gardens.",
    price: 200,
    capacity: 4,
    beds: "1 King Bed + 2 Single Beds",
    amenities: ["Garden View", "Private Bathroom", "Air Conditioning", "Mini Fridge", "Free WiFi", "Smart TV", "Seating Area"],
    images: ["/rooms/family-1.jpg", "/rooms/family-2.jpg", "/rooms/family-3.jpg"],
  },
  {
    id: 6,
    name: "Beachfront Bungalow",
    description: "Steps from the sand in our exclusive bungalow",
    longDescription: "Experience the ultimate coastal getaway in our Beachfront Bungalow. Just steps from the sand, this standalone accommodation offers complete privacy and unobstructed ocean views. Fall asleep to the sound of waves and wake up to spectacular sunrises.",
    price: 250,
    capacity: 2,
    beds: "1 King Bed",
    amenities: ["Beachfront", "Private Bathroom", "Air Conditioning", "Outdoor Shower", "Private Deck", "Coffee Maker", "Free WiFi", "Mini Bar"],
    images: ["/rooms/bungalow-1.jpg", "/rooms/bungalow-2.jpg", "/rooms/bungalow-3.jpg"],
  },
];

export const services: Service[] = [
  { id: 1, icon: "🏄", title: "Surf Lessons", description: "Learn to ride the waves with our experienced instructors. All levels welcome.", price: 50 },
  { id: 2, icon: "🍳", title: "Breakfast", description: "Start your day with our delicious fresh local breakfast. Included with select rooms.", price: null },
  { id: 3, icon: "🚲", title: "Bike Rental", description: "Explore the coastline and local town on two wheels. Helmets included.", price: 15 },
  { id: 4, icon: "🧘", title: "Yoga Classes", description: "Morning beach yoga sessions to start your day centered and peaceful.", price: 20 },
  { id: 5, icon: "🎸", title: "Live Music", description: "Weekly performances by local artists in our common area. Free for guests.", price: null },
  { id: 6, icon: "🌅", title: "Sunset Tours", description: "Guided coastal walks to the best sunset viewing spots.", price: 25 },
  { id: 7, icon: "🛶", title: "Kayak Tours", description: "Explore hidden coves and marine life on a guided kayak adventure.", price: 45 },
  { id: 8, icon: "🍹", title: "Beach Bar", description: "Refreshing drinks and snacks served at our beachside bar.", price: null },
];

export function getRoomById(id: number): Room | undefined {
  return rooms.find((room) => room.id === id);
}

export function getAllRooms(): Room[] {
  return rooms;
}

export function getAllServices(): Service[] {
  return services;
}

