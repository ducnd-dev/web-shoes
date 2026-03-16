"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Product } from "@/types/product";
import { useCart } from "@/components/cart/CartContext";
import { useState } from "react";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem, openCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const size = selectedSize ?? product.sizes[0];
    addItem(product, size, 1);
    openCart();
  };

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <motion.article
        className="relative overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.imageUrls[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={priority}
          />
          <div className="absolute inset-x-0 bottom-0 flex translate-y-full flex-col gap-2 bg-gradient-to-t from-black/80 to-transparent p-3 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
            {product.sizes.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {product.sizes.slice(0, 5).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedSize(size);
                    }}
                    className={`rounded border px-2 py-1 text-xs font-medium transition-colors ${
                      selectedSize === size
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-white/40 bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            )}
            <Button
              size="sm"
              className="w-full gap-2 bg-white text-black hover:bg-white/90"
              onClick={handleQuickAdd}
            >
              <ShoppingBag className="h-4 w-4" />
              Add to cart
            </Button>
          </div>
        </div>
        <div className="p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {product.brand}
          </p>
          <h3 className="mt-1 font-semibold text-foreground line-clamp-2">
            {product.name}
          </h3>
          <div className="mt-2 flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-medium">{product.rating}</span>
            </div>
            <span className="text-sm text-muted-foreground">
              ({product.reviewCount})
            </span>
          </div>
          <p className="mt-2 text-lg font-semibold text-foreground">
            ${product.price.toFixed(2)}
          </p>
        </div>
      </motion.article>
    </Link>
  );
}
