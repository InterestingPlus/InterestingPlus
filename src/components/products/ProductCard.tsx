import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ProductItem } from '../../types/data';
import { ImageFrame } from '../common/ImageFrame';

export function ProductCard({ product }: { product: ProductItem }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all duration-200 hover:border-[#0EA5E9]/50 hover:shadow-md">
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
        <p className="text-xs font-medium text-slate-500">
          {product.category} · <span className="text-[#0D9488]">{product.status}</span>
        </p>
        <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0B1120]">
          <Link to={`/products/${product.slug}`} className="hover:text-[#0284C7] transition-colors">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.tagline}</p>

        <div className="mt-auto pt-6 flex items-center justify-between gap-4 border-t border-slate-100 mt-6">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1120] hover:text-[#0284C7] transition-colors"
          >
            Explore product
            <ArrowRight className="h-4 w-4" />
          </Link>
          {product.demoUrl && (
            <a
              href={product.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#0284C7] hover:text-[#0B1120] transition-colors"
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
