export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: string;
  description: string;
  tags: string[];
  image: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "aurora-headphones",
    name: "Aurora Wireless Headphones",
    price: 89,
    category: "Electronics",
    description: "Comfortable wireless headphones with clear mids and deep bass.",
    tags: ["wireless", "audio", "headphones", "bluetooth"],
    image: "headphones.jpg"
  },
  {
    id: "p2",
    slug: "lumen-laptop-stand",
    name: "Lumen Laptop Stand",
    price: 29,
    category: "Accessories",
    description: "Adjustable aluminum laptop stand for better posture.",
    tags: ["laptop", "stand", "ergonomic"],
    image: "laptop stand.jpeg"
  },
  {
    id: "p3",
    slug: "nova-mechanical-keyboard",
    name: "Nova Mechanical Keyboard",
    price: 129,
    category: "Electronics",
    description: "Tactile mechanical keyboard with hot-swappable switches.",
    tags: ["keyboard", "mechanical", "gaming"],
    image: "keyboard.webp"
  },
  {
    id: "p4",
    slug: "terra-water-bottle",
    name: "Terra Insulated Bottle",
    price: 25,
    category: "Home",
    description: "Double-walled insulated bottle keeps drinks cold or hot for hours.",
    tags: ["bottle", "insulated", "travel"],
    image: "tera bottle.webp"
  },
  {
    id: "p5",
    slug: "zen-smart-lamp",
    name: "Zen Smart Lamp",
    price: 59,
    category: "Home",
    description: "Smart lamp with warm-to-cool color temperature and app control.",
    tags: ["smart", "lamp", "lighting"],
    image: "lamp.webp"
  },
  {
    id: "p6",
    slug: "orbit-wireless-mouse",
    name: "Orbit Wireless Mouse",
    price: 39,
    category: "Accessories",
    description: "Ergonomic wireless mouse designed for long working sessions.",
    tags: ["mouse", "wireless", "ergonomic"],
    image: "mouse.jpeg"
  }
];
