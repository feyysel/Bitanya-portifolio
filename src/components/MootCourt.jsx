import { motion } from 'framer-motion'
import { Gavel, Mic, FileText } from 'lucide-react'
import Section from './Section.jsx'
import { profile } from '../data/profile.js'

const icons = {
  gavel: Gavel,
  speech: Mic,
  file: FileText,
}

export default function MootCourt() {
  return (
    <Section id="moot-court" eyebrow="Advocacy & Oral Skills" title="Moot Court &" titleAccent="Advocacy">
      <div className="grid gap-6 md:grid-cols-3">
        {profile.mootCourt.map((c, i) => {
          const Icon = icons[c.icon] || Gavel
          return (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative"
            >
              <div className="glass-gold relative flex h-full flex-col overflow-hidden rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/30">
                <span className="absolute -top-4 -right-4 font-display text-8xl text-gold-500/8 transition-colors duration-300 group-hover:text-gold-500/15">§</span>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-500/35 bg-navy-800 text-gold-400">
                    <Icon size={22} />
                  </span>
                  <span className="rounded-full border border-gold-500/20 bg-gold-500/5 px-3 py-1 text-xs text-gold-400">{c.period}</span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-ivory">{c.title}</h3>
                <p className="mt-1 text-sm text-gold-500/90">{c.place}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{c.outcome}</p>
              </div>
            </motion.div>
          )
        })}
      </div>
      <p className="mt-8 text-center text-sm text-slate-500">
        Add real moot court rounds and debate wins here — edit in{" "}
        <code className="rounded bg-navy-800 px-2 py-0.5 text-gold-400">src/data/profile.js</code>.
      </p>
    </Section>
  )
}
