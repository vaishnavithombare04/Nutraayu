import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Sprout, ShieldCheck, HeartHandshake } from 'lucide-react'
import { Hero } from '@/components/hero'
import { Reveal } from '@/components/reveal'
import { highlights } from '@/lib/products'

const promises = [
  {
    icon: Sprout,
    title: '100% Natural',
    description: 'Sourced from nature and processed with care to retain herbal potency.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Quality',
    description: 'Every batch reflects our commitment to purity and consistency.',
  },
  {
    icon: HeartHandshake,
    title: 'Rooted in Heritage',
    description: 'Formulations guided by authentic Ayurvedic wisdom and tradition.',
  },
]

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Promises */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {promises.map((promise, i) => (
            <Reveal
              key={promise.title}
              delay={i * 120}
              className="flex flex-col items-start gap-4 rounded-[1.5rem] border border-border/70 bg-card/80 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_45px_-24px_rgba(0,0,0,0.3)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-secondary text-primary">
                <promise.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-serif text-xl font-semibold text-foreground">
                {promise.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {promise.description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="leaf-pattern">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              What we offer
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-balance text-foreground md:text-4xl">
              Ayurvedic essentials for everyday wellness
            </h2>
            <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">
              From single-herb powders to nourishing oils and medicinal plants, each
              product is crafted to bring nature&apos;s goodness into your daily life.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((item, i) => (
              <Reveal
                key={item.name}
                delay={(i % 3) * 120}
                className="group h-full"
              >
                <div className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border/70 bg-card/80 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-[0_20px_45px_-24px_rgba(0,0,0,0.3)]">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={item.image || '/placeholder.svg'}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-6">
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      {item.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-base font-semibold text-primary-foreground shadow-md transition-transform hover:scale-105 hover:bg-primary/90"
            >
              View all products
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-border/70 shadow-[0_35px_90px_-35px_rgba(0,0,0,0.35)]">
          <Image
            src="/images/heritage.png"
            alt="Traditional grinding of Ayurvedic herbs with mortar and pestle"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/80 to-primary/60" />
          <div className="relative flex flex-col items-start gap-5 p-8 md:p-14">
            <h2 className="max-w-xl font-serif text-3xl font-semibold text-balance text-primary-foreground md:text-4xl">
              Bring the wisdom of Ayurveda home
            </h2>
            <p className="max-w-lg leading-relaxed text-pretty text-primary-foreground/90">
              Discover pure, natural and effective herbal solutions crafted with heritage
              and care by Nutraayu Private Limited.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-background px-7 py-3 text-base font-semibold text-primary shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02]"
            >
              Contact us
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
