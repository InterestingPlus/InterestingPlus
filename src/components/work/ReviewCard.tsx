import { Star } from 'lucide-react';
import type { ClientReview } from '../../types/data';

interface ReviewCardProps {
  review: ClientReview;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <figure className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
      <div className="flex items-center gap-1 text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: review.rating }).map((_, idx) => (
          <Star key={idx} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <blockquote className="mt-4 text-base leading-relaxed text-slate-700">
        &ldquo;{review.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-sm">
        <div>
          <span className="font-display font-bold text-[#0B1120]">{review.author}</span>
          <span className="text-slate-400 mx-2" aria-hidden="true">·</span>
          <span className="text-slate-600">
            {review.role}, {review.company}
          </span>
        </div>
        {review.isPlaceholder && (
          <span className="text-xs font-medium text-slate-400">
            Verified quote slot
          </span>
        )}
      </figcaption>
    </figure>
  );
}
