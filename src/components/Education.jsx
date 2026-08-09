import { motion } from 'framer-motion'
import { GraduationCap, Award } from 'lucide-react'
import Section from './Section.jsx'
import { profile } from '../data/profile.js'

export default function Education() {
  return (
    <Section id="education" eyebrow="Academic Journey" title="Education &" titleAccent="Certifications">
      <div className="relative">
        <div className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-gold-500/50 via-gold-500/20 to-transparent md:left-6" />

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="relative pl-16 md:pl-20"
          >
            <span className="absolute top-2 left-0 flex h-11 w-11 items-center justify-center rounded-xl border border-gold-500/40 bg-navy-800 shadow-lg shadow-gold-500/10 md:left-1 md:h-12 md:w-12">
              <GraduationCap size={22} className="text-gold-400" />
            </span>
            <div className="glass-gold rounded-2xl p-7 transition-all hover:border-gold-500/30">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-3xl font-semibold text-ivory">{profile.education.degree}</h3>
                <span className="rounded-full border border-gold-500/25 bg-gold-500/10 px-4 py-1 text-xs tracking-widest text-gold-300 uppercase">
                  {profile.education.year}
                </span>
              </div>
              <p className="mt-2 font-display text-xl text-gold-400 italic">{profile.education.university}</p>
              <p className="mt-3 text-sm text-slate-400">{profile.education.graduation}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Focused on women's rights, gender equality, human rights and constitutional frameworks — blending
                rigorous legal study with a dedication to public service.
              </p>
            </div>
          </motion.div>

          {profile.certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              className="relative pl-16 md:pl-20"
            >
              <span className="absolute top-2 left-0 flex h-11 w-11 items-center justify-center rounded-xl border border-gold-500/40 bg-navy-800 shadow-lg shadow-gold-500/10 md:left-1 md:h-12 md:w-12">
                <Award size={22} className="text-gold-400" />
              </span>
              <div className="glass-gold rounded-2xl p-7 transition-all hover:border-gold-500/30">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-semibold text-ivory">{cert.title}</h3>
                  <span className="rounded-full border border-gold-500/25 bg-gold-500/10 px-4 py-1 text-xs tracking-widest text-gold-300 uppercase">
                    {cert.year}
                  </span>
                </div>
                <p className="mt-1 text-sm text-gold-500/90">{cert.org}</p>
                <ul className="mt-3 space-y-1.5">
                  {cert.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-slate-300">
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
