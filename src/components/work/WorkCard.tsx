import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ClientProofItem, WorkSampleItem } from '../../types/data';
import { ImageFrame } from '../common/ImageFrame';
import { buildQuoteUrl } from '../../utils/dataHelpers';

export function ClientProofCard({ proof }: { proof: ClientProofItem }) {
  return (
    <article className="group grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-[24px] border border-[#EDE4DE] bg-white p-5 sm:p-7 transition-all duration-200 hover:border-[#7C5CFA]/40 hover:shadow-[0_14px_38px_rgba(13,14,17,0.06)] items-stretch">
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
          <p className="text-xs font-bold uppercase tracking-[0.06em] brand-gradient-kicker">
            Client Case Study · {proof.client} ({proof.location})
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#0D0E11] leading-snug">
            <Link to={`/work/${proof.slug}`} className="hover:text-[#6D28D9] transition-colors">
              {proof.title}
            </Link>
          </h3>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4B505A]">
            {proof.summary}
          </p>

          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-slate-100 py-4">
            {proof.outcomes.map((outcome) => (
              <div key={outcome.label}>
                <div className="font-display text-xl font-extrabold text-[#0D0E11] tabular-nums">
                  {outcome.metric}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">{outcome.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-semibold text-[#0D9488]">
            {proof.timelineBadge} · {proof.partnershipBadge}
          </p>
          <Link
            to={`/work/${proof.slug}`}
            className="brand-pill-primary inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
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
    <article className="group flex flex-col rounded-2xl border border-[#EDE4DE] bg-white overflow-hidden transition-all duration-200 hover:border-[#7C5CFA]/40 hover:shadow-[0_12px_32px_rgba(13,14,17,0.06)]">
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
        <p className="text-xs font-semibold text-[#7C5CFA]">{sample.category}</p>
        <h3 className="mt-1.5 font-display text-lg font-bold tracking-[-0.02em] text-[#0D0E11] leading-snug">
          {sample.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4B505A]">{sample.summary}</p>
        <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
          {sample.highlights.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="text-[#EA7D6C] font-bold shrink-0" aria-hidden="true">→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-5 flex items-center justify-between border-t border-slate-100 text-sm">
          <Link
            to={`/services/${sample.serviceSlug}`}
            className="font-medium text-slate-600 hover:text-[#0D0E11] transition-colors"
          >
            Related service
          </Link>
          <Link
            to={buildQuoteUrl(sample.serviceSlug, sample.title)}
            className="inline-flex items-center gap-1 font-semibold text-[#0D0E11] hover:text-[#6D28D9] transition-colors"
          >
            Build similar
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
