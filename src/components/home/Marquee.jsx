import { Sparkle } from 'lucide-react'

const words = ['Organic Cotton', 'Made for Play', 'Free Shipping over ₹1,499', 'Easy 15-Day Returns', 'Skin-Safe Dyes', 'Designed in India']

export default function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="relative overflow-hidden border-y border-ink/10 bg-peach/80 py-4">
      <p className="sr-only">{words.join(', ')}</p>
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap hover:[animation-play-state:paused]" aria-hidden>
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-xl italic text-ink sm:text-2xl">
            {w} <Sparkle className="h-4 w-4 fill-ink" />
          </span>
        ))}
      </div>
    </div>
  )
}
