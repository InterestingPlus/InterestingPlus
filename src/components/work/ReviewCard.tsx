import { Star } from 'lucide-react';
import type { ClientReview } from '../../types/data';

interface ReviewCardProps {
  review: ClientReview;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <figure className="rounded-[24px] border border-[#EDE4DE] bg-[#FDF6F2] p-6 sm:p-8">
      <div
        className="flex items-center gap-1 text-[#F59E0B]"
        aria-label={`${review.rating} out of 5 stars`}
      >
        {Array.from({ length: review.rating }).map((_, idx) => (
          <Star key={idx} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <blockquote className="mt-4 text-base sm:text-lg leading-relaxed text-[#0D0E11]">
        &ldquo;{review.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E9DCD4] pt-4 text-sm">
        <div>
          <span className="font-display font-bold text-[#0D0E11]">{review.author}</span>
          <span className="text-slate-400 mx-2" aria-hidden="true">·</span>
          <span className="text-[#4B505A]">
            {review.role}, {review.company}
          </span>
        </div>
        {review.isPlaceholder && (
          <span className="text-xs font-medium text-slate-500">Verified quote slot</span>
        )}
      </figcaption>
    </figure>
  );
}
