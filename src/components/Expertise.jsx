import { motion } from 'framer-motion'
import { Scale, HeartHandshake, Globe, Landmark } from 'lucide-react'
import Section from './Section.jsx'
import { profile } from '../data/profile.js'

const icons = {
  scale: Scale,
  balance: HeartHandshake,
  globe: Globe,
  landmark: Landmark,
}

export default function Expertise() {
  return (
    <Section id="expertise" eyebrow="Areas of Focus" title="Legal" titleAccent="Expertise">
      <div className="grid gap-6 sm:grid-cols-2">
        {profile.practiceAreas.map((area, i) => {
          const Icon = icons[area.icon] || Scale
          return (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative"
            >
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-gold-500/25 via-transparent to-gold-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="glass-gold relative h-full overflow-hidden rounded-2xl p-8 transition-all duration-300 group-hover:-translate-y-1.5">
                <div className="flex items-start justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold-500/35 bg-navy-800 text-gold-400 shadow-lg shadow-gold-500/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon size={26} />
                  </span>
                  <span className="font-display text-5xl text-gold-500/15">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-3xl font-semibold text-ivory">{area.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{area.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {area.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-gold-500/20 bg-gold-500/5 px-3 py-1 text-xs text-gold-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}
