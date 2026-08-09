import { motion } from 'framer-motion'
import { Scale } from 'lucide-react'
import Section from './Section.jsx'
import { profile } from '../data/profile.js'

export default function About() {
  return (
    <Section id="about" eyebrow="In Her Own Words" title="The Advocate" titleAccent="Behind the Law">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center"
        >
          <div className="glass-gold gold-ring relative overflow-hidden rounded-3xl p-10 text-center">
            <div className="animate-glow-pulse absolute inset-0 bg-gold-500/8 blur-2xl" />
            <div className="relative">
              <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-gold-500/40 bg-navy-800 shadow-xl shadow-gold-500/10">
                <Scale size={38} className="text-gold-400" />
              </div>
              <div className="font-display text-3xl font-semibold text-ivory">{profile.name}</div>
              <div className="mt-2 font-display text-lg text-gold-400 italic">{profile.title}</div>
              <div className="mt-6 space-y-3 text-left">
                {profile.aboutHighlights.map((h) => (
                  <div
                    key={h.label}
                    className="flex items-baseline justify-between gap-4 border-b border-gold-500/10 pb-2 text-sm"
                  >
                    <span className="eyebrow text-gold-500/70">{h.label}</span>
                    <span className="text-right text-slate-300">{h.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center gap-6"
        >
          {profile.about.map((p, i) => (
            <p key={i} className="text-base leading-relaxed text-slate-300 md:text-lg">
              <span className="mr-2 font-display text-4xl leading-none text-gold-500/40 italic">"</span>
              {p}
              "
            </p>
          ))}

          <div className="mt-2 flex items-center gap-4 rounded-2xl border border-gold-500/15 bg-gold-500/5 p-5">
            <Scale size={20} className="shrink-0 text-gold-500" />
            <p className="text-sm text-gold-300">
              "Justice will not be served until those who are unaffected are as outraged as those who are." — a
              conviction she carries into every brief, debate and case study.
            </p>
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
