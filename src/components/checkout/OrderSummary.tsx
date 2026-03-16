"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartContext";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function OrderSummary() {
  const { items, subtotal } = useCart();

  return (
    <Card className="h-fit">
      <CardHeader>
        <h2 className="text-lg font-semibold text-foreground">Order summary</h2>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.length === 0 ? (
          <p className="text-muted-foreground">Your cart is empty.</p>
        ) : (
          <ul className="space-y-3">
            {items.map((item) => (
              <li
                key={`${item.product.id}-${item.size}`}
                className="flex gap-3"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-muted">
                  <Image
                    src={item.product.imageUrls[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-foreground truncate">
                    {item.product.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Size {item.size} × {item.quantity}
                  </p>
                </div>
                <p className="font-medium text-foreground">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
              </li>
            ))}
          </ul>
        )}
        <div className="border-t border-border pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Shipping</span>
            <span className="font-medium">Calculated at next step</span>
          </div>
          <div className="flex justify-between text-base font-semibold pt-2">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
        </div>
        {items.length === 0 && (
          <Link
            href="/products"
            className="inline-flex h-9 w-full items-center justify-center rounded-lg border border-border bg-background text-sm font-medium hover:bg-muted"
          >
            View products
          </Link>
        )}
      </CardContent>
    </Card>
  );
}
