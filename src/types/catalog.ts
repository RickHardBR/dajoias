export interface Subcategory {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
  subcategories: Subcategory[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  subcategoryId: string;
  imageUrl: string;
  price: number | null;
  active: boolean;
  featured: boolean;
  createdAt: string;
}

export interface StoreSettings {
  storeName: string;
  whatsappNumber: string;
  adminPin: string;
  homeLimit: number;
}
