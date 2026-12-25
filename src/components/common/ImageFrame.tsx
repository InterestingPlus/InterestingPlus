import { useState } from 'react';
import type { MockupVariant } from '../../types/data';
import { MockupCanvas } from './MockupCanvas';

interface ImageFrameProps {
  src?: string;
  alt: string;
  variant: MockupVariant;
  title?: string;
  aspectClass?: string;
  tone?: 'light' | 'dark';
  framed?: boolean;
  className?: string;
}

/**
 * Image-ready container that renders a real screenshot/photo when supplied in JSON
 * and gracefully falls back to a bespoke MockupCanvas preview when empty or unreachable.
 */
export function ImageFrame({
  src,
  alt,
  variant,
  title,
  aspectClass = 'aspect-[16/10]',
  tone = 'light',
  framed = true,
  className = '',
}: ImageFrameProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;
  const frameClasses = !framed
    ? 'rounded-none border-0'
    : tone === 'dark'
      ? 'rounded-xl border border-white/15 bg-[#111A2E]'
      : 'rounded-xl border border-slate-200 bg-slate-100';

  return (
    <div
      className={`relative w-full overflow-hidden ${frameClasses} ${aspectClass} ${className}`}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <MockupCanvas variant={variant} title={title} />
      )}
    </div>
  );
}
