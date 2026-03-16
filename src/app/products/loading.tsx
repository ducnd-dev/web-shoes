import { ProductGridSkeleton } from "@/components/product/ProductGridSkeleton";

export default function ProductsLoading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 h-9 w-48 animate-pulse rounded-md bg-muted" />
      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="h-[400px] w-56 shrink-0 rounded-lg bg-muted md:w-64" />
        <div className="min-w-0 flex-1">
          <ProductGridSkeleton />
        </div>
      </div>
    </div>
  );
}
