import { profile } from '../data/profile.js'

export default function Marquee() {
  const items = [...profile.maxims, ...profile.maxims]
  return (
    <div className="relative overflow-hidden border-y border-gold-500/15 bg-navy-900/40 py-5 backdrop-blur-sm">
      <div className="animate-marquee flex w-max items-center gap-12 whitespace-nowrap">
        {items.map((m, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className="font-display text-xl text-gold-500/60 italic sm:text-2xl">{m}</span>
            <span className="text-gold-600/50">§</span>
          </span>
        ))}
      </div>
    </div>
  )
}
