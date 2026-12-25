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
  const alignment =
    align === 'center' ? 'text-center items-center mx-auto max-w-2xl' : 'text-left items-start';

  return (
    <div
      className={`flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-12 ${
        align === 'center' ? 'sm:flex-col sm:items-center' : ''
      }`}
    >
      <div className={`flex flex-col gap-3 max-w-2xl ${alignment}`}>
        {kicker && (
          <p
            className={`text-xs font-bold tracking-[0.08em] uppercase ${
              isDark ? 'text-[#C4B5FD]' : 'brand-gradient-kicker'
            }`}
          >
            {kicker}
          </p>
        )}
        <h2
          className={`font-display text-3xl sm:text-[2.5rem] font-bold tracking-[-0.03em] leading-[1.1] ${
            isDark ? 'text-white' : 'text-[#0D0E11]'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`text-base sm:text-[17px] leading-relaxed max-w-[62ch] ${
              isDark ? 'text-slate-300' : 'text-[#4B505A]'
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
