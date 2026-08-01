import Image from 'next/image'
import { Leaf } from 'lucide-react'

export type Product = {
  name: string
  description: string
  image: string
  tag?: string
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border/70 bg-card/80 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-[0_20px_45px_-24px_rgba(0,0,0,0.3)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.image || '/placeholder.svg'}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-background/85 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm">
            {product.tag}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-foreground">
          <Leaf className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          {product.name}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
      </div>
    </article>
  )
}
