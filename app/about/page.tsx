import type { Metadata } from 'next'
import Image from 'next/image'
import { Leaf, Sprout, ShieldCheck, HeartHandshake, Sparkles } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { Reveal } from '@/components/reveal'

export const metadata: Metadata = {
  title: 'About | Nutraayu',
  description:
    'Nutraayu Private Limited promotes natural, pure, trusted and effective Ayurvedic solutions rooted in heritage and wellness.',
}

const values = [
  {
    icon: Sprout,
    title: 'Pure & Natural',
    description: 'We source authentic herbs and keep our formulations free from unnecessary additives.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted',
    description: 'Consistent quality and honest practices earn the trust of every family we serve.',
  },
  {
    icon: Sparkles,
    title: 'Effective',
    description: 'Time-honoured Ayurvedic wisdom translated into products that truly work.',
  },
  {
    icon: HeartHandshake,
    title: 'Rooted in Heritage',
    description: 'We carry forward the traditional knowledge of Ayurveda with deep respect.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Ayurveda, crafted with care"
        description="Nutraayu Private Limited is dedicated to promoting natural, pure, trusted and effective Ayurvedic solutions for a healthier life."
      />

      {/* Mission */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-primary">
              <Leaf className="h-4 w-4" aria-hidden="true" />
              Our Mission
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-balance text-foreground md:text-4xl">
              Bringing nature&apos;s goodness into everyday wellness
            </h2>
            <p className="mt-5 leading-relaxed text-pretty text-muted-foreground">
              At Nutraayu, we believe healing begins with nature. Our mission is to make
              pure and authentic Ayurvedic products accessible to every home &mdash; from
              single-herb powders to nourishing oils, ointments and medicinal plants.
            </p>
            <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">
              Every product is crafted with integrity, guided by traditional wisdom and a
              genuine commitment to your well-being.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border shadow-sm">
              <Image
                src="/images/heritage.png"
                alt="Traditional preparation of Ayurvedic herbs with mortar and pestle"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="leaf-pattern border-y border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-semibold text-balance text-foreground md:text-4xl">
              Our Values
            </h2>
            <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">
              The principles that shape everything we create at Nutraayu.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <Reveal
                key={value.title}
                delay={(i % 4) * 100}
                className="flex h-full flex-col items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
                  <value.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center md:px-6 md:py-24">
        <Reveal>
          <span className="flex justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Leaf className="h-7 w-7" aria-hidden="true" />
            </span>
          </span>
          <h2 className="mt-6 font-serif text-3xl font-semibold text-balance text-foreground md:text-4xl">
            A heritage of healing
          </h2>
          <p className="mt-5 leading-relaxed text-pretty text-muted-foreground">
            Ayurveda is one of the world&apos;s oldest holistic healing systems. At
            Nutraayu, we honour this heritage by combining traditional knowledge with
            careful, natural preparation &mdash; so every product carries the authentic
            essence of the herbs within.
          </p>
        </Reveal>
      </section>
    </>
  )
}
