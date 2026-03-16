import { Suspense } from "react";
import { mockProducts } from "@/lib/mock-data";
import { ProductGrid } from "@/components/product/ProductGrid";
import { FilterSidebar } from "@/components/product/FilterSidebar";

type Props = {
  searchParams: Promise<{ category?: string; brand?: string }>;
};

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const category = params.category ?? "";
  const brand = params.brand ?? "";

  const filtered = mockProducts.filter((p) => {
    if (category && p.category !== category) return false;
    if (brand && p.brand !== brand) return false;
    return true;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground">
        All Products
      </h1>
      <div className="flex flex-col gap-8 lg:flex-row">
        <FilterSidebar />
        <div className="min-w-0 flex-1">
          <Suspense fallback={<div className="text-muted-foreground">Loading…</div>}>
            <ProductGrid products={filtered} priorityFirst={4} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
