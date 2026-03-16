"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { mockCategories } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const brands = ["Nike", "Adidas", "Reebok", "Converse", "ASICS", "New Balance", "Hoka"];
const priceRanges = [
  { label: "Under $100", min: 0, max: 100 },
  { label: "$100 - $150", min: 100, max: 150 },
  { label: "$150 - $200", min: 150, max: 200 },
  { label: "Over $200", min: 200, max: 9999 },
];

export function FilterSidebar() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") ?? "";
  const brand = searchParams.get("brand") ?? "";

  return (
    <aside className="w-full shrink-0 md:w-56 lg:w-64">
      <div className="space-y-6">
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
            Category
          </h3>
          <ul className="space-y-1">
            <li>
              <Link
                href="/products"
                className={cn(
                  "block rounded-md px-3 py-2 text-sm transition-colors",
                  !category
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                All
              </Link>
            </li>
            {mockCategories.map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/products?category=${cat.slug}`}
                  className={cn(
                    "block rounded-md px-3 py-2 text-sm transition-colors",
                    category === cat.slug
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Separator />
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
            Brand
          </h3>
          <ul className="space-y-1">
            <li>
              <Link
                href={category ? `/products?category=${category}` : "/products"}
                className={cn(
                  "block rounded-md px-3 py-2 text-sm transition-colors",
                  !brand
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                All
              </Link>
            </li>
            {brands.map((b) => (
              <li key={b}>
                <Link
                  href={
                    category
                      ? `/products?category=${category}&brand=${encodeURIComponent(b)}`
                      : `/products?brand=${encodeURIComponent(b)}`
                  }
                  className={cn(
                    "block rounded-md px-3 py-2 text-sm transition-colors",
                    brand === b
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {b}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Separator />
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
            Price
          </h3>
          <div className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="min-price" className="sr-only">
                Min price
              </Label>
              <Input
                id="min-price"
                type="number"
                placeholder="Min"
                className="h-9"
              />
            </div>
            <div className="flex-1">
              <Label htmlFor="max-price" className="sr-only">
                Max price
              </Label>
              <Input
                id="max-price"
                type="number"
                placeholder="Max"
                className="h-9"
              />
            </div>
          </div>
          <Button variant="outline" size="sm" className="mt-2 w-full">
            Apply
          </Button>
        </div>
      </div>
    </aside>
  );
}
