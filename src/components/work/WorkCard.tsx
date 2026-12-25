import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ClientProofItem, WorkSampleItem } from '../../types/data';
import { ImageFrame } from '../common/ImageFrame';
import { buildQuoteUrl } from '../../utils/dataHelpers';

export function ClientProofCard({ proof }: { proof: ClientProofItem }) {
  return (
    <article className="group grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 transition-all duration-200 hover:border-[#0EA5E9]/50 hover:shadow-md items-stretch">
      <div className="lg:col-span-5 min-w-0 flex">
        <ImageFrame
          src={proof.coverImage}
          alt={proof.title}
          variant={proof.mockupVariant}
          title={proof.client}
          aspectClass="aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[260px]"
        />
      </div>
      <div className="lg:col-span-7 flex flex-col justify-between gap-5">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Client Case Study · {proof.client} ({proof.location})
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1120] leading-snug">
            <Link
              to={`/work/${proof.slug}`}
              className="hover:text-[#0284C7] transition-colors"
            >
              {proof.title}
            </Link>
          </h3>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
            {proof.summary}
          </p>

          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-slate-100 py-4">
            {proof.outcomes.map((outcome) => (
              <div key={outcome.label}>
                <div className="font-display text-xl font-bold text-[#0B1120] tabular-nums">
                  {outcome.metric}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">{outcome.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-medium text-[#0D9488]">
            {proof.timelineBadge} · {proof.partnershipBadge}
          </p>
          <Link
            to={`/work/${proof.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1120] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E293B] transition-colors whitespace-nowrap"
          >
            Read case study
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function WorkSampleCard({ sample }: { sample: WorkSampleItem }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all duration-200 hover:border-[#0EA5E9]/50 hover:shadow-md">
      <div className="p-3 pb-0">
        <ImageFrame
          src={sample.previewImage}
          alt={sample.title}
          variant={sample.mockupVariant}
          title={sample.title}
          aspectClass="aspect-[16/10]"
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <p className="text-xs font-medium text-slate-500">{sample.category}</p>
        <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-[#0B1120] leading-snug">
          {sample.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{sample.summary}</p>
        <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
          {sample.highlights.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 rounded-full bg-[#0EA5E9] shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-5 flex items-center justify-between border-t border-slate-100 mt-5 text-sm">
          <Link
            to={`/services/${sample.serviceSlug}`}
            className="font-medium text-slate-600 hover:text-[#0B1120] transition-colors"
          >
            Related service
          </Link>
          <Link
            to={buildQuoteUrl(sample.serviceSlug, sample.title)}
            className="inline-flex items-center gap-1 font-semibold text-[#0284C7] hover:text-[#0B1120] transition-colors"
          >
            Build similar
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
