import Link from 'next/link'
import { ReactNode } from 'react'

// Card with a linked image on the left and content on the right
export default function ImageCard({ href, imageUrl, children }: { href: string, imageUrl: string, children: ReactNode }) {
  return (
    <div className="group grid grid-cols-[120px_1fr] md:grid-cols-[160px_1fr] bg-card border border-border rounded overflow-hidden hover:border-main transition min-h-[120px]">
      {/* Image section - left side */}
      <Link href={href} className="relative overflow-hidden">
        <div
          className="absolute inset-0 border-r border-border bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
      </Link>

      {/* Content section - right side */}
      <div className="relative px-3 py-2 flex flex-col justify-between h-full min-w-0">
        {children}
      </div>
    </div>
  )
}

export function ImageCardTitle({ href, children }: { href: string, children: ReactNode }) {
  return (
    <Link href={href} className="block overflow-hidden">
      <h6 className="font-heading text-main truncate leading-snug whitespace-nowrap">{children}</h6>
    </Link>
  )
}
