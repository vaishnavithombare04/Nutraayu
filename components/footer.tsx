import Image from 'next/image'
import Link from 'next/link'
import { AtSign, MessageCircle, Share2, Globe, Phone } from 'lucide-react'

const values = ['Pure', 'Natural', 'Ayurvedic', 'Trusted', 'Effective']

const socials = [
  { icon: AtSign, label: 'Instagram', href: '#' },
  { icon: MessageCircle, label: 'WhatsApp', href: '#' },
  { icon: Share2, label: 'Share', href: '#' },
  { icon: Globe, label: 'Website', href: '#' },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-gradient-to-br from-secondary/60 via-background to-secondary/30">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center">
          {values.map((value, i) => (
            <span key={value} className="flex items-center gap-3">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
                {value}
              </span>
              {i < values.length - 1 && (
                <span className="text-muted-foreground/50" aria-hidden="true">
                  |
                </span>
              )}
            </span>
          ))}
        </div>

        <div className="mt-10 grid gap-8 border-t border-border pt-10 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.png"
                alt="Nutraayu logo"
                width={200}
                height={90}
                className="h-10 w-auto object-contain md:h-12"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Nature&apos;s goodness, crafted for a healthy life. Pure, natural and
              trusted Ayurvedic solutions rooted in heritage.
            </p>
          </div>

          <div className="md:justify-self-center">
            <h3 className="font-serif text-base font-semibold text-foreground">Explore</h3>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground transition-colors hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-muted-foreground transition-colors hover:text-primary">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground transition-colors hover:text-primary">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground transition-colors hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:justify-self-end">
            <h3 className="font-serif text-base font-semibold text-foreground">Get in touch</h3>
            <a
              href="tel:8767474165"
              className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              87674 74165
            </a>
            <div className="mt-5 flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Nutraayu Private Limited. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
