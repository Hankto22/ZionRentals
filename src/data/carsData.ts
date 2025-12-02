export type Car = {
  id: string;
  brand: string;
  name: string;
  category: string;
  images: {
    front: string;
    rear: string;
    interior: string;
    top: string;
  };
  pricePerDay: number;
  seats: number;
  transmission: "Automatic" | "Manual";
  drive: string;
  powerHP: number;
  acceleration: number;
  description: string;
  techSpec: Record<string, string>;
};

// IMAGE ENGINE
const imageService = {
  front: (query: string) =>
    `https://loremflickr.com/1600/900/${encodeURIComponent(query.replace(/\s+/g, ','))}/front`,
  rear: (query: string) =>
    `https://loremflickr.com/1600/900/${encodeURIComponent(query.replace(/\s+/g, ','))}/rear`,
  interior: (query: string) =>
    `https://loremflickr.com/1600/900/${encodeURIComponent(query.replace(/\s+/g, ','))}/interior`,
  top: (query: string) =>
    `https://loremflickr.com/1600/900/${encodeURIComponent(query.replace(/\s+/g, ','))}/aerial`,
};

const carImg = (make: string, model: string) => ({
  front: imageService.front(`${make} ${model}`),
  rear: imageService.rear(`${make} ${model}`),
  interior: imageService.interior(`${make} ${model}`),
  top: imageService.top(`${make} ${model}`),
});

//  FULL FLEET DATA

export const cars: Car[] = [
  /* ===================== LUXURY ===================== */
  {
    id: "lux-sclass-2021",
    brand: "Mercedes-Benz",
    name: "S-Class 2021",
    category: "Luxury",
    images: carImg("Mercedes-Benz", "S-Class"),
    pricePerDay: 35000,
    seats: 5,
    transmission: "Automatic",
    drive: "RWD",
    powerHP: 496,
    acceleration: 4.8,
    description:
      "The Mercedes-Benz S-Class 2021 offers supreme comfort, tech and luxury for executive travel.",
    techSpec: { Engine: "3.0L Turbo V6", Fuel: "Petrol" },
  },

  {
    id: "lux-bmw7-2020",
    brand: "BMW",
    name: "7 Series",
    category: "Luxury",
    images: carImg("BMW", "7 Series"),
    pricePerDay: 33000,
    seats: 5,
    transmission: "Automatic",
    drive: "RWD",
    powerHP: 445,
    acceleration: 5.1,
    description:
      "The 2020 BMW 7 Series blends performance with executive luxury and world-class engineering.",
    techSpec: { Engine: "4.4L V8", Fuel: "Petrol" },
  },

  {
    id: "lux-lexus-ls",
    brand: "Lexus",
    name: "LS 500h",
    category: "Luxury",
    images: carImg("Lexus", "LS 500h"),
    pricePerDay: 32000,
    seats: 5,
    transmission: "Automatic",
    drive: "RWD",
    powerHP: 354,
    acceleration: 5.4,
    description:
      "The Lexus LS 500h brings hybrid technology and Japanese luxury craftsmanship together.",
    techSpec: { Engine: "3.5L Hybrid V6", Fuel: "Hybrid" },
  },

  /* ===================== EXECUTIVE ===================== */
  {
    id: "exec-eclass-2020",
    brand: "Mercedes-Benz",
    name: "E-Class",
    category: "Executive",
    images: carImg("Mercedes-Benz", "E-Class"),
    pricePerDay: 22000,
    seats: 5,
    transmission: "Automatic",
    drive: "RWD",
    powerHP: 255,
    acceleration: 6.1,
    description:
      "The Mercedes-Benz E-Class 2020 is the perfect blend of business comfort and modern design.",
    techSpec: { Engine: "2.0L Turbo", Fuel: "Petrol" },
  },

  {
    id: "exec-audi-a6",
    brand: "Audi",
    name: "A6 Quattro",
    category: "Executive",
    images: carImg("Audi", "A6"),
    pricePerDay: 21000,
    seats: 5,
    transmission: "Automatic",
    drive: "AWD",
    powerHP: 335,
    acceleration: 5.2,
    description:
      "Audi A6 Quattro offers refined executive comfort paired with AWD performance.",
    techSpec: { Engine: "3.0L V6", Fuel: "Petrol" },
  },

  /* ===================== SUV ===================== */
  {
    id: "suv-landcruiser-v8",
    brand: "Toyota",
    name: "Land Cruiser V8",
    category: "SUV",
    images: carImg("Toyota", "Land Cruiser V8"),
    pricePerDay: 38000,
    seats: 7,
    transmission: "Automatic",
    drive: "4WD",
    powerHP: 362,
    acceleration: 7.2,
    description:
      "The Land Cruiser V8 is Kenya’s most trusted luxury adventure and safari SUV.",
    techSpec: { Engine: "5.7L V8", Fuel: "Petrol" },
  },

  {
    id: "suv-prado-txl",
    brand: "Toyota",
    name: "Prado TX-L",
    category: "SUV",
    images: carImg("Toyota", "Prado TX-L"),
    pricePerDay: 25000,
    seats: 7,
    transmission: "Automatic",
    drive: "4WD",
    powerHP: 271,
    acceleration: 8.5,
    description:
      "The Prado TX-L is a premium off-road SUV ideal for family or corporate travels.",
    techSpec: { Engine: "4.0L V6", Fuel: "Petrol" },
  },

  {
    id: "suv-rav4",
    brand: "Toyota",
    name: "RAV4",
    category: "SUV",
    images: carImg("Toyota", "RAV4"),
    pricePerDay: 13000,
    seats: 5,
    transmission: "Automatic",
    drive: "AWD",
    powerHP: 203,
    acceleration: 8.2,
    description: "A versatile compact SUV with excellent fuel efficiency.",
    techSpec: { Engine: "2.0L", Fuel: "Petrol" },
  },

  /* ===================== 7-SEATER ===================== */
  {
    id: "7s-noah-2021",
    brand: "Toyota",
    name: "Noah",
    category: "7-seater",
    images: carImg("Toyota", "Noah"),
    pricePerDay: 12000,
    seats: 7,
    transmission: "Automatic",
    drive: "FWD",
    powerHP: 158,
    acceleration: 10.5,
    description: "The Toyota Noah is perfect for family or group travel.",
    techSpec: { Engine: "2.0L", Fuel: "Petrol" },
  },

  {
    id: "7s-alphard-lounge",
    brand: "Toyota",
    name: "Alphard Executive Lounge",
    category: "7-seater",
    images: carImg("Toyota", "Alphard"),
    pricePerDay: 28000,
    seats: 7,
    transmission: "Automatic",
    drive: "FWD",
    powerHP: 296,
    acceleration: 7.8,
    description: "VIP luxury travel with premium captain seats.",
    techSpec: { Engine: "3.5L V6" },
  },

  /* ===================== SALON ===================== */
  {
    id: "salon-premio",
    brand: "Toyota",
    name: "Premio",
    category: "Salon",
    images: carImg("Toyota", "Premio"),
    pricePerDay: 6000,
    seats: 5,
    transmission: "Automatic",
    drive: "FWD",
    powerHP: 125,
    acceleration: 12.1,
    description: "Kenya’s most popular reliable salon car.",
    techSpec: { Engine: "1.5L" },
  },

  {
    id: "salon-axio",
    brand: "Toyota",
    name: "Axio Hybrid",
    category: "Salon",
    images: carImg("Toyota", "Axio Hybrid"),
    pricePerDay: 5500,
    seats: 5,
    transmission: "Automatic",
    drive: "FWD",
    powerHP: 109,
    acceleration: 13.0,
    description: "Fuel-efficient hybrid sedan perfect for city use.",
    techSpec: { Engine: "1.5L Hybrid" },
  },

  {
    id: "salon-mazda6",
    brand: "Mazda",
    name: "Mazda 6",
    category: "Salon",
    images: carImg("Mazda", "Mazda 6"),
    pricePerDay: 9000,
    seats: 5,
    transmission: "Automatic",
    drive: "FWD",
    powerHP: 187,
    acceleration: 8.5,
    description: "Sporty premium sedan with excellent comfort.",
    techSpec: { Engine: "2.0L" },
  },

  /* ===================== ELECTRIC ===================== */
  {
    id: "ev-tesla3",
    brand: "Tesla",
    name: "Model 3",
    category: "Electric",
    images: carImg("Tesla", "Model 3"),
    pricePerDay: 16000,
    seats: 5,
    transmission: "Automatic",
    drive: "RWD",
    powerHP: 450,
    acceleration: 3.1,
    description: "Fast, clean, futuristic — Kenya’s premium EV option.",
    techSpec: { Battery: "75 kWh" },
  },

  {
    id: "ev-nissan-leaf",
    brand: "Nissan",
    name: "Leaf",
    category: "Electric",
    images: carImg("Nissan", "Leaf"),
    pricePerDay: 8000,
    seats: 5,
    transmission: "Automatic",
    drive: "FWD",
    powerHP: 147,
    acceleration: 7.9,
    description:
      "Affordable electric hatchback with excellent urban range.",
    techSpec: { Battery: "40 kWh" },
  },

  /* ===================== SPORTS ===================== */
  {
    id: "sport-porsche-911",
    brand: "Porsche",
    name: "911 Carrera",
    category: "Sports",
    images: carImg("Porsche", "911 Carrera"),
    pricePerDay: 58000,
    seats: 4,
    transmission: "Automatic",
    drive: "RWD",
    powerHP: 443,
    acceleration: 3.4,
    description:
      "The legendary Porsche 911 — unmatched handling and performance.",
    techSpec: { Engine: "Twin Turbo Flat-6" },
  },

  {
    id: "sport-mustang-gt",
    brand: "Ford",
    name: "Mustang GT",
    category: "Sports",
    images: carImg("Ford", "Mustang GT"),
    pricePerDay: 34000,
    seats: 4,
    transmission: "Manual",
    drive: "RWD",
    powerHP: 460,
    acceleration: 4.2,
    description: "American muscle with raw V8 performance.",
    techSpec: { Engine: "5.0L V8" },
  },

  {
    id: "sport-bmw-m4",
    brand: "BMW",
    name: "M4 Competition",
    category: "Sports",
    images: carImg("BMW", "M4 Competition"),
    pricePerDay: 36000,
    seats: 4,
    transmission: "Automatic",
    drive: "RWD",
    powerHP: 503,
    acceleration: 3.8,
    description:
      "Track-ready performance with signature BMW M engineering.",
    techSpec: { Engine: "Twin Turbo I6" },
  },

  /* ===================== VANS ===================== */
  {
    id: "van-hiace-commuter",
    brand: "Toyota",
    name: "Hiace Commuter",
    category: "Van",
    images: carImg("Toyota", "Hiace"),
    pricePerDay: 15000,
    seats: 14,
    transmission: "Manual",
    drive: "RWD",
    powerHP: 160,
    acceleration: 12.8,
    description:
      "High capacity van ideal for shuttle services and crew transport.",
    techSpec: { Engine: "3.0L Diesel" },
  },

  /* ===================== PICKUP ===================== */
  {
    id: "pickup-hilux-doublecab",
    brand: "Toyota",
    name: "Hilux Double Cab",
    category: "Pickup",
    images: carImg("Toyota", "Hilux Double Cab"),
    pricePerDay: 13000,
    seats: 5,
    transmission: "Manual",
    drive: "4WD",
    powerHP: 201,
    acceleration: 11.0,
    description: "Kenya’s most reliable pickup — durable and powerful.",
    techSpec: { Engine: "2.8L Diesel" },
  },

  /* ===================== ECONOMY ===================== */
  {
    id: "eco-toyota-vitz",
    brand: "Toyota",
    name: "Vitz",
    category: "Economy",
    images: carImg("Toyota", "Vitz"),
    pricePerDay: 3500,
    seats: 5,
    transmission: "Automatic",
    drive: "FWD",
    powerHP: 86,
    acceleration: 13.7,
    description:
      "Compact, fuel-efficient, and perfect for city movement.",
    techSpec: { Engine: "1.3L" },
  },

  {
    id: "eco-honda-fit",
    brand: "Honda",
    name: "Fit Hybrid",
    category: "Economy",
    images: carImg("Honda", "Fit Hybrid"),
    pricePerDay: 3800,
    seats: 5,
    transmission: "Automatic",
    drive: "FWD",
    powerHP: 110,
    acceleration: 12.5,
    description:
      "Efficient hybrid hatchback with excellent fuel savings.",
    techSpec: { Engine: "1.5L Hybrid" },
  },
];
