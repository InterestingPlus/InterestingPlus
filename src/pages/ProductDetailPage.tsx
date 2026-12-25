import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { ImageFrame } from '../components/common/ImageFrame';
import { buildQuoteUrl, getProductBySlug } from '../utils/dataHelpers';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center">
        <SEOHead title="Product Not Found" pathname={`/products/${slug ?? ''}`} />
        <h1 className="font-display text-3xl font-bold text-[#0D0E11]">Product not found</h1>
        <p className="mt-3 text-[#4B505A]">Browse all in-house products built by INTERESTING Plus.</p>
        <Link
          to="/products"
          className="mt-6 brand-pill-primary inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>
      </section>
    );
  }

  return (
    <>
      <SEOHead
        title={product.name}
        description={product.tagline}
        pathname={`/products/${product.slug}`}
      />

      <section className="bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B505A] hover:text-[#0D0E11] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            All Products
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-[0.08em] brand-gradient-kicker">
                {product.category} · {product.status}
              </p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0D0E11]">
                {product.name}
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4B505A]">
                {product.summary}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {product.demoUrl ? (
                  <a
                    href={product.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brand-pill-primary inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold"
                  >
                    {product.demoLabel}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    to={buildQuoteUrl('custom-web-applications', `${product.name} Demo Request`)}
                    className="brand-pill-primary inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold"
                  >
                    {product.demoLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
                <Link
                  to={buildQuoteUrl('custom-web-applications', `Custom version of ${product.name}`)}
                  className="brand-pill-secondary inline-flex items-center px-6 py-3 text-sm font-semibold"
                >
                  Customize for my business
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0 flex">
              <ImageFrame
                src={product.coverImage}
                alt={product.name}
                variant={product.mockupVariant}
                title={product.name}
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[290px]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FDF6F2] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {product.features.map((feature) => (
              <div key={feature.title} className="rounded-[24px] border border-[#EDE4DE] bg-white p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#0D9488] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#0D0E11]">{feature.title}</h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B505A]">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[24px] border border-[#EDE4DE] bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#0D0E11]">Ideal for</h3>
              <p className="mt-2.5 text-sm text-[#3F444E] leading-relaxed">
                {product.idealFor.join(' · ')}
              </p>
            </div>
            <div className="rounded-[24px] border border-[#EDE4DE] bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#0D0E11]">Built with</h3>
              <p className="mt-2.5 text-sm text-[#3F444E] leading-relaxed">
                {product.techStack.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
