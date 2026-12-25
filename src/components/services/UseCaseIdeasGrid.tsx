import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { UseCaseIdea } from '../../types/data';
import { buildQuoteUrl } from '../../utils/dataHelpers';

interface UseCaseIdeasGridProps {
  serviceSlug: string;
  ideas: UseCaseIdea[];
}

export function UseCaseIdeasGrid({ serviceSlug, ideas }: UseCaseIdeasGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {ideas.map((idea) => (
        <Link
          key={idea.label}
          to={buildQuoteUrl(serviceSlug, idea.label)}
          className="group flex flex-col justify-between rounded-2xl border border-[#EDE4DE] bg-white p-5 transition-all duration-200 hover:border-[#7C5CFA]/50 hover:shadow-[0_10px_28px_rgba(13,14,17,0.05)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFA]"
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-base font-bold text-[#0D0E11] group-hover:text-[#6D28D9] transition-colors">
                {idea.label}
              </h3>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#6D28D9] transition-colors mt-0.5" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#4B505A]">{idea.summary}</p>
          </div>
          <span className="mt-4 text-xs font-semibold text-[#C2410C] group-hover:text-[#0D0E11] transition-colors">
            → Request quote for this
          </span>
        </Link>
      ))}
    </div>
  );
}
