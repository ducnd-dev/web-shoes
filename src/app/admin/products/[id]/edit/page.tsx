import { notFound } from "next/navigation";
import { mockProducts } from "@/lib/mock-data";
import { ProductEditorForm } from "@/components/admin/ProductEditorForm";
import Link from "next/link";

type Props = { params: Promise<{ id: string }> };

export default async function AdminProductEditPage({ params }: Props) {
  const { id } = await params;
  const product = mockProducts.find((p) => p.id === id);
  if (!product) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/admin/products"
          className="inline-flex h-8 items-center rounded-md px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          ← Back
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Edit product
        </h1>
      </div>
      <ProductEditorForm product={product} />
    </div>
  );
}
