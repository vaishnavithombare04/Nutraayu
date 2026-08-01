import type { Metadata } from 'next'
import { Phone, User, MapPin, Clock } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { ContactForm } from '@/components/contact-form'
import { Reveal } from '@/components/reveal'

export const metadata: Metadata = {
  title: 'Contact | Nutraayu',
  description:
    'Get in touch with Nutraayu Private Limited. Contact Rx Pooja Rabhaji Auti at 87674 74165 for Ayurvedic products and enquiries.',
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We'd love to hear from you"
        description="Have a question about our Ayurvedic products or want to place an order? Reach out and our team will be happy to help."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Details */}
          <Reveal>
            <h2 className="font-serif text-2xl font-semibold text-foreground md:text-3xl">
              Contact details
            </h2>
            <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
              Speak with us directly or send a message using the form. We&apos;re here to
              guide you toward the right natural solution.
            </p>

            <ul className="mt-8 flex flex-col gap-4">
              <li className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <User className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-muted-foreground">Contact person</p>
                  <p className="font-medium text-foreground">Rx Pooja Rabhaji Auti</p>
                </div>
              </li>

              <li className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <a
                    href="tel:8767474165"
                    className="font-medium text-foreground transition-colors hover:text-primary"
                  >
                    87674 74165
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-muted-foreground">Hours</p>
                  <p className="font-medium text-foreground">Mon &ndash; Sat, 9:00 AM &ndash; 6:00 PM</p>
                </div>
              </li>

              <li className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-muted-foreground">Company</p>
                  <p className="font-medium text-foreground">Nutraayu Private Limited</p>
                </div>
              </li>
            </ul>
          </Reveal>

          {/* Form */}
          <Reveal delay={120}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
