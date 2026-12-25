import type { ReactNode } from 'react';

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  action?: ReactNode;
}

export function SectionHeader({
  kicker,
  title,
  description,
  align = 'left',
  tone = 'light',
  action,
}: SectionHeaderProps) {
  const isDark = tone === 'dark';
  const alignment = align === 'center' ? 'text-center items-center mx-auto max-w-2xl' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-10 ${align === 'center' ? 'sm:flex-col sm:items-center' : ''}`}>
      <div className={`flex flex-col gap-2.5 max-w-2xl ${alignment}`}>
        {kicker && (
          <p className={`text-sm font-medium ${isDark ? 'text-sky-400' : 'text-[#0284C7]'}`}>
            {kicker}
          </p>
        )}
        <h2
          className={`font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight ${
            isDark ? 'text-white' : 'text-[#0B1120]'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p className={`text-base leading-relaxed max-w-[65ch] ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
