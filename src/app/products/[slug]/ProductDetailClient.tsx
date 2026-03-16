"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart/CartContext";
import type { Product } from "@/types/product";
import { cn } from "@/lib/utils";

type Props = { product: Product };

export function ProductDetailClient({ product }: Props) {
  const [size, setSize] = useState<string>(product.sizes[0] ?? "");
  const { addItem, openCart } = useCart();

  const handleAddToCart = () => {
    addItem(product, size, 1);
    openCart();
  };

  return (
    <div className="mt-8 space-y-4">
      <div>
        <p className="mb-2 text-sm font-medium text-foreground">Size</p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={cn(
                "rounded-md border px-4 py-2 text-sm font-medium transition-colors",
                size === s
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-background hover:bg-muted"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <Button
        size="lg"
        className="w-full gap-2 sm:w-auto"
        onClick={handleAddToCart}
      >
        Add to cart
      </Button>
    </div>
  );
}
