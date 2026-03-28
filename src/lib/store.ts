export type Category = "Todos" | "Tazas" | "Remeras" | "Almohadas" | "Otros";

export type OrderStatus = "Pendiente" | "Pagado" | "Enviado" | "Entregado" | "Cancelado";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Exclude<Category, "Todos">;
  stock: number;
  imageUrl: string;
  featured: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customer: string;
  email: string;
  phone?: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  date: string;
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Taza Personalizada Sublimada",
    description: "Taza de cerámica con diseño sublimado de alta calidad. Resistente al lavavajillas. Ideal para regalo.",
    price: 2500,
    category: "Tazas",
    stock: 15,
    imageUrl: "/images/headphone-premium.png",
    featured: true,
  },
  {
    id: 2,
    name: "Remera Estampada Premium",
    description: "Remera 100% algodón con estampado de alta definición. Colores vibrantes que no se decoloran con el lavado.",
    price: 4500,
    category: "Remeras",
    stock: 20,
    imageUrl: "/images/smartwatch-premium.png",
    featured: true,
  },
  {
    id: 3,
    name: "Almohada Sublimada",
    description: "Almohada decorativa con funda sublimada. Diseño personalizable, perfecta para decorar y regalar.",
    price: 3200,
    category: "Almohadas",
    stock: 10,
    imageUrl: "/images/hero-bg.png",
    featured: true,
  },
  {
    id: 4,
    name: "Set de Tazas x2",
    description: "Pack de dos tazas sublimadas con diseños complementarios. Ideales para parejas o amigas.",
    price: 4800,
    category: "Tazas",
    stock: 8,
    imageUrl: "/images/headphone-premium.png",
    featured: false,
  },
  {
    id: 5,
    name: "Remera Manga Larga",
    description: "Remera manga larga con estampado lateral. Perfecta para todas las estaciones.",
    price: 5200,
    category: "Remeras",
    stock: 12,
    imageUrl: "/images/smartwatch-premium.png",
    featured: false,
  },
  {
    id: 6,
    name: "Cojín Decorativo",
    description: "Cojín con funda intercambiable sublimada. Material suave y resistente.",
    price: 2800,
    category: "Almohadas",
    stock: 6,
    imageUrl: "/images/hero-bg.png",
    featured: false,
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: "ORD-001",
    customer: "María García",
    email: "maria@example.com",
    items: [{ product: INITIAL_PRODUCTS[0], quantity: 2 }],
    total: 5000,
    status: "Entregado",
    date: "2025-03-10",
  },
  {
    id: "ORD-002",
    customer: "Juan López",
    email: "juan@example.com",
    items: [{ product: INITIAL_PRODUCTS[1], quantity: 1 }, { product: INITIAL_PRODUCTS[2], quantity: 1 }],
    total: 7700,
    status: "Enviado",
    date: "2025-03-18",
  },
  {
    id: "ORD-003",
    customer: "Ana Martínez",
    email: "ana@example.com",
    items: [{ product: INITIAL_PRODUCTS[3], quantity: 1 }],
    total: 4800,
    status: "Pendiente",
    date: "2025-03-22",
  },
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(price);
}
