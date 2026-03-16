import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getRelatedProducts,
  getReviewsForProduct,
} from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductImageGallery } from "@/components/product/ProductImageGallery";
import { ReviewCard } from "@/components/product/ReviewCard";
import { ProductDetailClient } from "./ProductDetailClient";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const reviews = getReviewsForProduct(product.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <ProductImageGallery
          images={product.imageUrls}
          alt={product.name}
        />
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            {product.brand}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {product.name}
          </h1>
          <div className="mt-4 flex items-center gap-4">
            <span className="text-lg font-semibold text-foreground">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-sm text-muted-foreground">
              {product.rating} · {product.reviewCount} reviews
            </span>
          </div>
          <p className="mt-6 text-muted-foreground">{product.description}</p>
          <ProductDetailClient product={product} />
        </div>
      </div>

      {reviews.length > 0 && (
        <section className="mt-16 border-t border-border pt-12">
          <h2 className="text-xl font-semibold text-foreground">Reviews</h2>
          <div className="mt-6 space-y-4">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
          <Button variant="outline" className="mt-4" disabled>
            Write a review
          </Button>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-16 border-t border-border pt-12">
          <h2 className="text-xl font-semibold text-foreground">
            Related Products
          </h2>
          <div className="mt-6">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </div>
  );
}

export async function generateStaticParams() {
  const { mockProducts } = await import("@/lib/mock-data");
  return mockProducts.map((p) => ({ slug: p.slug }));
}
