export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  imageUrls: string[];
  category: string;
  brand: string;
  rating: number;
  reviewCount: number;
  description: string;
  sizes: string[];
  featured?: boolean;
  trending?: boolean;
};

export type ProductCategory = {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
};
