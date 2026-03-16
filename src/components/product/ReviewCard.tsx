import { Star } from "lucide-react";
import type { Review } from "@/types/review";

type ReviewCardProps = { review: Review };

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <span className="font-medium text-foreground">{review.authorName}</span>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < review.rating ? "fill-amber-400 text-amber-400" : "text-muted"
              }`}
            />
          ))}
        </div>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{review.content}</p>
      <p className="mt-2 text-xs text-muted-foreground">{review.createdAt}</p>
    </div>
  );
}
