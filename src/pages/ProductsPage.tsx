import { SEOHead } from '../components/common/SEOHead';
import { ProductCard } from '../components/products/ProductCard';
import { products } from '../utils/dataHelpers';

export function ProductsPage() {
  return (
    <>
      <SEOHead
        title="In-House Products"
        description="Explore software products engineered in-house by INTERESTING Plus, including PlusFolio and Mr. Darji."
        pathname="/products"
      />

      <section className="bg-[#0B1120] text-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-sky-400">In-house products</p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Focused tools built inside our studio
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Real products we design, ship, and support ourselves — giving you firsthand proof of our UX clarity and engineering quality.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
