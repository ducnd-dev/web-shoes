import type { Product, ProductCategory } from "@/types/product";
import type { Order } from "@/types/order";
import type { User } from "@/types/user";
import type { Review } from "@/types/review";

const UNSPLASH = (photoId: string, w = 800, h = 800) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const mockCategories: ProductCategory[] = [
  {
    id: "1",
    name: "Sneakers",
    slug: "sneakers",
    imageUrl: UNSPLASH("1715692280026-37b7ddc014d6", 800, 600),
  },
  {
    id: "2",
    name: "Running",
    slug: "running",
    imageUrl: UNSPLASH("1684918652908-8c5b4a154781", 800, 600),
  },
  {
    id: "3",
    name: "Lifestyle",
    slug: "lifestyle",
    imageUrl: UNSPLASH("1545934507-46aad1d43487", 800, 600),
  },
  {
    id: "4",
    name: "Basketball",
    slug: "basketball",
    imageUrl: UNSPLASH("1684918652908-8c5b4a154781", 800, 600),
  },
];

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Air Max 90",
    slug: "air-max-90",
    price: 139.99,
    imageUrls: [
      UNSPLASH("1715692280026-37b7ddc014d6"),
      UNSPLASH("1715692280026-37b7ddc014d6", 900, 900),
      UNSPLASH("1715692280026-37b7ddc014d6", 1000, 1000),
    ],
    category: "sneakers",
    brand: "Nike",
    rating: 4.8,
    reviewCount: 124,
    description: "Iconic design with visible Air cushioning. Premium materials and timeless style for everyday wear.",
    sizes: ["7", "8", "9", "10", "11", "12"],
    featured: true,
    trending: true,
  },
  {
    id: "2",
    name: "Ultraboost 24",
    slug: "ultraboost-24",
    price: 189.99,
    imageUrls: [
      UNSPLASH("1684918652908-8c5b4a154781"),
      UNSPLASH("1684918652908-8c5b4a154781", 1000, 1000),
    ],
    category: "running",
    brand: "Adidas",
    rating: 4.9,
    reviewCount: 89,
    description: "Boost cushioning for maximum energy return. Primeknit upper for a snug, adaptive fit.",
    sizes: ["7", "7.5", "8", "8.5", "9", "10", "11"],
    featured: true,
    trending: true,
  },
  {
    id: "3",
    name: "Classic Leather",
    slug: "classic-leather",
    price: 89.99,
    imageUrls: [UNSPLASH("1545934507-46aad1d43487")],
    category: "lifestyle",
    brand: "Reebok",
    rating: 4.6,
    reviewCount: 256,
    description: "Timeless leather upper. Soft cushioning and versatile look for all occasions.",
    sizes: ["6", "7", "8", "9", "10", "11", "12"],
    featured: true,
    trending: false,
  },
  {
    id: "4",
    name: "Chuck 70",
    slug: "chuck-70",
    price: 95.0,
    imageUrls: [
      UNSPLASH("1545934507-46aad1d43487"),
      UNSPLASH("1545934507-46aad1d43487", 1000, 1000),
    ],
    category: "lifestyle",
    brand: "Converse",
    rating: 4.7,
    reviewCount: 412,
    description: "Elevated take on the classic. Durable canvas and premium rubber outsole.",
    sizes: ["6", "7", "8", "9", "10", "11"],
    featured: false,
    trending: true,
  },
  {
    id: "5",
    name: "Dunk Low",
    slug: "dunk-low",
    price: 109.99,
    imageUrls: [UNSPLASH("1715692280026-37b7ddc014d6", 900, 900)],
    category: "sneakers",
    brand: "Nike",
    rating: 4.8,
    reviewCount: 203,
    description: "Skate-inspired design. Padded collar and durable construction.",
    sizes: ["7", "8", "9", "10", "11", "12"],
    featured: true,
    trending: true,
  },
  {
    id: "6",
    name: "Gel-Kayano 30",
    slug: "gel-kayano-30",
    price: 169.99,
    imageUrls: [UNSPLASH("1684918652908-8c5b4a154781", 900, 900)],
    category: "running",
    brand: "ASICS",
    rating: 4.9,
    reviewCount: 78,
    description: "Maximum stability and cushioning. Ideal for long runs and overpronators.",
    sizes: ["7", "8", "9", "10", "11", "12"],
    featured: false,
    trending: true,
  },
  {
    id: "7",
    name: "Retropy E5",
    slug: "retropy-e5",
    price: 119.99,
    imageUrls: [UNSPLASH("1715692280026-37b7ddc014d6")],
    category: "lifestyle",
    brand: "Adidas",
    rating: 4.5,
    reviewCount: 67,
    description: "Retro running style with modern comfort. Bold colors and soft midsole.",
    sizes: ["7", "8", "9", "10", "11"],
    featured: false,
    trending: false,
  },
  {
    id: "8",
    name: "LeBron XXI",
    slug: "lebron-xxi",
    price: 219.99,
    imageUrls: [
      UNSPLASH("1684918652908-8c5b4a154781", 900, 900),
      UNSPLASH("1684918652908-8c5b4a154781", 1000, 1000),
    ],
    category: "basketball",
    brand: "Nike",
    rating: 4.9,
    reviewCount: 45,
    description: "Elite basketball performance. Max Air cushioning and lockdown fit.",
    sizes: ["8", "9", "10", "11", "12", "13"],
    featured: true,
    trending: true,
  },
  {
    id: "9",
    name: "990v6",
    slug: "990v6",
    price: 199.99,
    imageUrls: [UNSPLASH("1545934507-46aad1d43487", 900, 900)],
    category: "lifestyle",
    brand: "New Balance",
    rating: 4.8,
    reviewCount: 134,
    description: "Made in USA. Premium materials and ENCAP midsole for all-day comfort.",
    sizes: ["7", "8", "9", "10", "11", "12"],
    featured: true,
    trending: false,
  },
  {
    id: "10",
    name: "Hoka Clifton 10",
    slug: "hoka-clifton-10",
    price: 149.99,
    imageUrls: [UNSPLASH("1715692280026-37b7ddc014d6", 900, 900)],
    category: "running",
    brand: "Hoka",
    rating: 4.7,
    reviewCount: 92,
    description: "Lightweight and plush. Meta-Rocker for a smooth ride.",
    sizes: ["7", "8", "9", "10", "11"],
    featured: false,
    trending: true,
  },
];

export const mockReviews: Review[] = [
  { id: "r1", authorName: "Alex M.", rating: 5, content: "Best sneakers I've owned. Comfort and style in one.", createdAt: "2024-01-15", productId: "1" },
  { id: "r2", authorName: "Jordan K.", rating: 4, content: "Great quality. Slightly narrow, consider half size up.", createdAt: "2024-02-01", productId: "1" },
  { id: "r3", authorName: "Sam P.", rating: 5, content: "Perfect for daily runs. Cushioning is incredible.", createdAt: "2024-01-20", productId: "2" },
];

export const mockUser: User = {
  id: "u1",
  name: "Jordan Smith",
  email: "jordan@example.com",
  avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=user1`,
};

export const mockOrders: Order[] = [
  {
    id: "ord-1",
    items: [
      { product: mockProducts[0], quantity: 1, size: "10", price: mockProducts[0].price },
      { product: mockProducts[1], quantity: 2, size: "9", price: mockProducts[1].price },
    ],
    subtotal: 519.97,
    shipping: 0,
    total: 519.97,
    status: "delivered",
    createdAt: "2024-02-10T14:30:00Z",
    shippingAddress: {
      name: "Jordan Smith",
      line1: "123 Main St",
      city: "San Francisco",
      postalCode: "94102",
      country: "United States",
    },
  },
  {
    id: "ord-2",
    items: [{ product: mockProducts[2], quantity: 1, size: "8", price: mockProducts[2].price }],
    subtotal: 89.99,
    shipping: 9.99,
    total: 99.98,
    status: "shipped",
    createdAt: "2024-03-01T09:15:00Z",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return mockProducts.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return mockProducts.filter((p) => p.featured);
}

export function getTrendingProducts(): Product[] {
  return mockProducts.filter((p) => p.trending);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return mockProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}

export function getReviewsForProduct(productId: string): Review[] {
  return mockReviews.filter((r) => r.productId === productId);
}
