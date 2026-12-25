import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center">
      <p className="text-xs font-bold tracking-[0.09em] uppercase brand-gradient-kicker">404</p>
      <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0D0E11]">
        Page not found
      </h1>
      <p className="mt-3 text-base text-[#4B505A]">
        The page you are looking for may have moved or does not exist.
      </p>
      <Link
        href="/"
        className="mt-7 brand-pill-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Homepage
      </Link>
    </section>
  );
}
