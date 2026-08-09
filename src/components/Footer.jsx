import { Scale } from 'lucide-react'
import { profile, siteConfig } from '../data/profile.js'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative border-t border-gold-500/15 py-12">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold-500/40 bg-navy-800 text-gold-400">
              <Scale size={16} />
            </span>
            <span className="font-display text-lg font-semibold text-ivory">
              {profile.firstName}
              <span className="text-gold-500">.</span>
            </span>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {siteConfig.nav.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="text-sm text-slate-400 transition-colors hover:text-gold-300">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center gap-2 border-t border-gold-500/10 pt-8 text-center">
          <p className="font-display text-sm text-gold-500/60 italic">
            "Equal Justice Under Law"
          </p>
          <p className="text-xs text-slate-500">
            © {year} {profile.name} · {profile.role} · {profile.university}
          </p>
        </div>
      </div>
    </footer>
  )
}
