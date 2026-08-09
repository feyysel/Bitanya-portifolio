import { motion } from 'framer-motion'
import Section from './Section.jsx'
import { profile } from '../data/profile.js'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Capabilities" title="Legal" titleAccent="Skills">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-7">
          {profile.skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium text-slate-300">{skill.name}</span>
                <span className="font-display text-gold-400">{skill.level}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-navy-800">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-gold-700 via-gold-500 to-gold-300"
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="glass-gold flex flex-col justify-center rounded-2xl p-9"
        >
          <span className="eyebrow text-gold-500">Working Style</span>
          <h3 className="mt-3 font-display text-3xl font-semibold text-ivory">
            Prepared. Precise. <span className="gold-gradient-text italic">Principled.</span>
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Beyond doctrine, I bring strong problem-solving, clear legal writing and calm, effective
            collaboration to every matter. A quick learner who adapts fast, I combine rigorous legal analysis
            with a genuine passion for serving people.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {profile.skills.map((s) => (
              <span
                key={s.name}
                className="rounded-full border border-gold-500/20 bg-gold-500/5 px-4 py-1.5 text-xs text-gold-300"
              >
                {s.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
