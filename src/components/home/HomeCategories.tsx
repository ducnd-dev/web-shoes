import Image from "next/image";
import Link from "next/link";
import { mockCategories } from "@/lib/mock-data";

export function HomeCategories() {
  return (
    <section className="border-b border-border bg-background py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {mockCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-muted"
            >
              {cat.imageUrl && (
                <Image
                  src={cat.imageUrl}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
              )}
              <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/50" />
              <span className="absolute inset-0 flex items-center justify-center text-lg font-semibold text-white">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
