import type { Metadata } from 'next';
import { ProductCard } from '@/components/products/ProductCard';
import { products } from '@/utils/dataHelpers';

export const metadata: Metadata = {
  title: 'In-House Products',
  description:
    'Explore software products engineered in-house by INTERESTING Plus, including PlusFolio and Mr. Darji.',
  alternates: { canonical: '/products' },
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-white border-b border-slate-100 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.09em] uppercase brand-gradient-kicker">
            In-house products
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0D0E11] max-w-3xl leading-[1.08]">
            Focused tools built <span className="brand-gradient-text">inside our studio</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4B505A] max-w-2xl leading-relaxed">
            Real products we design, ship, and support ourselves — giving you firsthand proof of our UX clarity and engineering quality.
          </p>
        </div>
      </section>

      <section className="bg-[#FDF6F2] min-h-[50vh] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
