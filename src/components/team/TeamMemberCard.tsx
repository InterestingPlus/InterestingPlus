'use client';

import { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import type { TeamMember } from '../../types/data';

export function TeamMemberCard({ member }: { member: TeamMember }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showAvatar = Boolean(member.avatar) && !imgFailed;

  return (
    <article className="grid grid-cols-1 md:grid-cols-12 gap-7 rounded-[24px] border border-[#EDE4DE] bg-white p-6 sm:p-8 items-start shadow-[0_10px_30px_rgba(13,14,17,0.04)]">
      <div className="md:col-span-4 lg:col-span-3">
        <div className="aspect-square w-full max-w-[230px] overflow-hidden rounded-2xl border border-[#EDE4DE] bg-[#FDF6F2] flex items-center justify-center p-2">
          {showAvatar ? (
            <img
              src={member.avatar}
              alt={`${member.name} — ${member.role}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full rounded-xl object-cover"
            />
          ) : (
            <div className="h-full w-full rounded-xl flex flex-col items-center justify-center bg-[#0C1829] text-white p-6 text-center">
              <span className="font-display text-4xl font-extrabold tracking-tight brand-gradient-text">
                {member.initials}
              </span>
              <span className="mt-2 text-xs text-slate-300">{member.role}</span>
            </div>
          )}
        </div>
      </div>

      <div className="md:col-span-8 lg:col-span-9 space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.06em] brand-gradient-kicker">
            {member.department} · {member.role}
          </p>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0D0E11]">
            {member.name}
          </h3>
        </div>

        <p className="text-base leading-relaxed text-[#4B505A] max-w-2xl">{member.bio}</p>

        {member.experienceHighlights.length > 0 && (
          <ul className="space-y-1.5 text-sm text-[#3F444E] pt-1">
            {member.experienceHighlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2.5">
                <span className="text-[#EA7D6C] font-bold shrink-0" aria-hidden="true">→</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        <p className="text-sm text-slate-500 pt-2">
          <span className="font-semibold text-[#0D0E11]">Core focus:</span>{' '}
          {member.skills.join(' · ')}
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-100 pt-4 text-sm">
          <a
            href={`mailto:${member.email}`}
            className="inline-flex items-center gap-1.5 text-[#3F444E] hover:text-[#6D28D9] transition-colors"
          >
            <Mail className="h-4 w-4 text-slate-400" />
            {member.email}
          </a>
          <a
            href={`tel:${member.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 text-[#3F444E] hover:text-[#6D28D9] transition-colors tabular-nums"
          >
            <Phone className="h-4 w-4 text-slate-400" />
            {member.phone}
          </a>
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <MapPin className="h-4 w-4 text-slate-400" />
            {member.location}
          </span>
          {member.portfolioUrl && (
            <a
              href={member.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#0D0E11] hover:text-[#6D28D9] transition-colors"
            >
              Personal Portfolio
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
