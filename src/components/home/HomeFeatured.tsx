import { getFeaturedProducts } from "@/lib/mock-data";
import { ProductGrid } from "@/components/product/ProductGrid";

export function HomeFeatured() {
  const products = getFeaturedProducts();
  return (
    <section className="border-b border-border bg-muted/30 py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Featured Products
        </h2>
        <ProductGrid products={products} priorityFirst={4} />
      </div>
    </section>
  );
}
