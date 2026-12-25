'use client';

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
      ? 'rounded-2xl border border-white/15 bg-[#0C1829]'
      : 'rounded-2xl border border-[#EDE4DE] bg-[#FDF6F2]';

  return (
    <div className={`relative w-full overflow-hidden ${frameClasses} ${aspectClass} ${className}`}>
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
