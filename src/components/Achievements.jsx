import { motion } from 'framer-motion'
import { ScrollText, BookOpen, Trophy } from 'lucide-react'
import Section from './Section.jsx'
import { profile } from '../data/profile.js'

const icons = {
  scroll: ScrollText,
  book: BookOpen,
  award: Trophy,
}

export default function Achievements() {
  return (
    <Section id="achievements" eyebrow="Scholarship & Merit" title="Academic" titleAccent="Achievements">
      <div className="grid gap-6 md:grid-cols-3">
        {profile.academic.map((a, i) => {
          const Icon = icons[a.icon] || ScrollText
          return (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative"
            >
              <div className="glass-gold relative flex h-full flex-col rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/30">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-500/35 bg-navy-800 text-gold-400">
                    <Icon size={22} />
                  </span>
                  {a.featured && (
                    <span className="rounded-full bg-gradient-to-r from-gold-600 to-gold-400 px-3 py-0.5 text-[0.65rem] font-bold tracking-widest text-navy-950 uppercase">
                      Featured
                    </span>
                  )}
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-ivory">{a.title}</h3>
                <p className="mt-1 text-sm text-gold-500/90">{a.place}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{a.note}</p>
              </div>
            </motion.div>
          )
        })}
      </div>
      <p className="mt-8 text-center text-sm text-slate-500">
        Edit these placeholders in <code className="rounded bg-navy-800 px-2 py-0.5 text-gold-400">src/data/profile.js</code>.
      </p>
    </Section>
  )
}
