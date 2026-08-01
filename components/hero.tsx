import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Leaf } from 'lucide-react'

export function Hero() {
  const highlights = ['Pure formulation', 'Trusted quality', 'Heritage-led care']

  return (
    // <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(63,122,78,0.12),_transparent_42%)]">
    <section className="relative h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(63,122,78,0.12),_transparent_42%)]">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-herbs.png"
          alt="Fresh Ayurvedic herbs and plants arranged on a wooden surface"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/35" />
        <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-background/70 to-transparent" />
        <div className="absolute right-[-8%] top-[-10%] h-64 w-64 rounded-full bg-primary/12 blur-3xl" />
        <div className="absolute bottom-[-6%] left-[-8%] h-56 w-56 rounded-full bg-accent/14 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="max-w-3xl">
          <span className="animate-page inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/80 px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.2em] text-primary backdrop-blur-sm">
            <Leaf className="h-4 w-4" aria-hidden="true" />
            Pure &middot; Natural &middot; Ayurvedic
          </span>

          <h1 className="animate-page mt-5 max-w-2xl font-serif text-4xl font-semibold leading-[1.05] text-balance text-foreground md:text-6xl">
            Time-honoured wellness, crafted for modern life.
          </h1>

          <p className="animate-page mt-4 max-w-xl text-lg leading-8 text-pretty text-muted-foreground md:text-xl">
            Discover trusted Ayurvedic powders, oils, ointments, and medicinal plants
            rooted in heritage and carefully prepared for everyday wellbeing.
          </p>

          <div className="animate-page mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-primary/90"
            >
              Explore Products
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-7 py-3 text-base font-semibold text-foreground backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
            >
              Our Story
            </Link>
          </div>

          <div className="animate-page mt-6 flex flex-wrap gap-3">
            {highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-border/70 bg-background/75 px-3 py-1.5 text-sm font-medium text-muted-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
