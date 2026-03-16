import Link from "next/link";
import { Truck } from "lucide-react";

export function HomePromo() {
  return (
    <section className="border-b border-border bg-primary py-10 text-primary-foreground">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 md:flex-row">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
            <Truck className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Free shipping on orders over $100</h3>
            <p className="text-sm text-primary-foreground/90">
              No code needed. Applied at checkout.
            </p>
          </div>
        </div>
        <Link
          href="/products"
          className="inline-flex h-9 items-center justify-center rounded-lg bg-white px-4 text-sm font-medium text-primary hover:bg-white/90"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
