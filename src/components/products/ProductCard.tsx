import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ProductItem } from '../../types/data';
import { ImageFrame } from '../common/ImageFrame';

export function ProductCard({ product }: { product: ProductItem }) {
  return (
    <article className="group flex flex-col rounded-[24px] border border-[#EDE4DE] bg-white overflow-hidden transition-all duration-200 hover:border-[#7C5CFA]/40 hover:shadow-[0_14px_38px_rgba(13,14,17,0.06)]">
      <div className="p-4 pb-0">
        <ImageFrame
          src={product.coverImage}
          alt={product.name}
          variant={product.mockupVariant}
          title={product.name}
          aspectClass="aspect-[16/10]"
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs font-bold uppercase tracking-[0.06em] brand-gradient-kicker">
          {product.category} · {product.status}
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#0D0E11]">
          <Link to={`/products/${product.slug}`} className="hover:text-[#6D28D9] transition-colors">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#4B505A]">
          {product.tagline}
        </p>

        <div className="mt-auto pt-6 flex items-center justify-between gap-4 border-t border-slate-100">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D0E11] hover:text-[#6D28D9] transition-colors"
          >
            Explore product
            <ArrowRight className="h-4 w-4" />
          </Link>
          {product.demoUrl && (
            <a
              href={product.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#6D28D9] hover:text-[#0D0E11] transition-colors"
            >
              {product.demoLabel}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
