
import type { Product } from "../data/products";
import type { Category } from "../data/categories";

// Language
export type Language = "en" | "hi";

// Product Category
export type ProductCategory = "Men" | "Women" | "Kids";

// Shopping Cart Item
export interface CartItem {
   product: Product;
   quantity: number;
   selectedSize: string;
   selectedColor: string;
}

// User Interface
export interface User {
   id: string;
   name: string;
   email: string;
   phone?: string;
}

// Navigation Link
export interface NavLink {
   label: string;
   hindiLabel: string;
   path: string;
}

// Banner
export interface Banner {
   id: number;
   title: string;
   hindiTitle: string;
   subtitle: string;
   hindiSubtitle: string;
   image: string;
   buttonText: string;
   hindiButtonText: string;
   link: string;
}

// Order
export interface Order {
   id: string;
   items: CartItem[];
   subtotal: number;
   shipping: number;
   total: number;
   customerName: string;
   phone: string;
   address: string;
   paymentMethod: "COD" | "ONLINE";
   status: "Pending" | "Confirmed" | "Delivered";
}

// Shared Data
export type StoreProduct = Product;
export type StoreCategory = Category;

// Sort Options
export type SortOption =
   | "featured"
   | "price-low"
   | "price-high"
   | "newest"
   | "rating";

// Filter Options
export interface ProductFilters {
   category: ProductCategory | "All";
   minPrice: number;
   maxPrice: number;
   sizes: string[];
   colors: string[];
   sortBy: SortOption;
}


