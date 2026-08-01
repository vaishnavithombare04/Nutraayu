import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { ProductCard } from '@/components/product-card'
import { Reveal } from '@/components/reveal'
import { powders, otherProducts } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Products | Nutraayu',
  description:
    'Explore Nutraayu\u2019s range of Ayurvedic powders, herbal hair oil, skin ointment, medicinal plants nursery and Vaijaynti Mal.',
}

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Products"
        title="Herbal & Ayurvedic Collection"
        description="Carefully crafted powders, oils, ointments and more — pure, natural and effective solutions for everyday wellness."
      />

      {/* Powders */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <Reveal className="mb-10">
          <h2 className="font-serif text-2xl font-semibold text-foreground md:text-3xl">
            Ayurvedic Powders
          </h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
            Single-herb powders made from trusted botanicals to support your daily
            wellness rituals.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {powders.map((product, i) => (
            <Reveal key={product.name} delay={(i % 4) * 90} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Other products */}
      <section className="leaf-pattern border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
          <Reveal className="mb-10">
            <h2 className="font-serif text-2xl font-semibold text-foreground md:text-3xl">
              Oils, Ointments & More
            </h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
              Beyond powders, discover our nourishing oil, soothing ointment, medicinal
              plant nursery and traditional Vaijaynti Mal.
            </p>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherProducts.map((product, i) => (
              <Reveal key={product.name} delay={(i % 4) * 90} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
