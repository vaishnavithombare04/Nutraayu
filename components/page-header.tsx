import type { ReactNode } from 'react'

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: ReactNode
}) {
  return (
    <section className="leaf-pattern border-b border-border">
      <div className="animate-page mx-auto max-w-7xl px-4 py-16 text-center md:px-8 md:py-20">
        <div className="mx-auto mb-8 h-1.5 w-24 rounded-full bg-gradient-to-r from-primary to-accent" />
        <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
          {eyebrow}
        </span>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-balance text-foreground md:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-pretty text-muted-foreground">
          {description}
        </p>
      </div>
    </section>
  )
}
