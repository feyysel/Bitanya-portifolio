import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import Section from './Section.jsx'
import { profile } from '../data/profile.js'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Practical Experience" title="Professional" titleAccent="Journey">
      <div className="relative">
        <div className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-gold-500/50 via-gold-500/20 to-transparent md:left-6" />

        <div className="space-y-8">
          {profile.experience.map((exp, i) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative pl-16 md:pl-20"
            >
              <span className="absolute top-3 left-0 flex h-11 w-11 items-center justify-center rounded-xl border border-gold-500/40 bg-navy-800 shadow-lg shadow-gold-500/10 md:left-1 md:h-12 md:w-12">
                <Briefcase size={22} className="text-gold-400" />
              </span>
              <div className="glass-gold rounded-2xl p-7 transition-all hover:border-gold-500/30">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-semibold text-ivory">{exp.role}</h3>
                  <span className="rounded-full border border-gold-500/25 bg-gold-500/10 px-4 py-1 text-xs tracking-widest text-gold-300 uppercase">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 font-display text-lg text-gold-400 italic">{exp.org}</p>
                <ul className="mt-4 space-y-2">
                  {exp.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-500" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
