import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Download } from 'lucide-react'
import Section from './Section.jsx'
import { profile } from '../data/profile.js'

export default function Contact() {
  const cards = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: "Location", value: profile.location, href: null },
  ]

  return (
    <Section id="contact" eyebrow="Correspondence" title="Let's" titleAccent="Connect">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="space-y-5"
        >
          {cards.map((card) => (
            <div
              key={card.label}
              className="glass-gold flex items-center gap-5 rounded-2xl p-6 transition-all hover:border-gold-500/30"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-500/35 bg-navy-800 text-gold-400">
                <card.icon size={22} />
              </span>
              <div className="min-w-0">
                <div className="eyebrow text-gold-500/70">{card.label}</div>
                {card.href ? (
                  <a
                    href={card.href}
                    className="mt-1 block truncate text-lg font-medium text-ivory transition-colors hover:text-gold-300"
                  >
                    {card.value}
                  </a>
                ) : (
                  <div className="mt-1 text-lg font-medium text-ivory">{card.value}</div>
                )}
              </div>
            </div>
          ))}

          <a
            href={profile.cvUrl}
            download
            className="group relative mt-2 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 px-8 py-4 text-sm font-semibold text-navy-950 shadow-xl shadow-gold-500/25 transition-all hover:shadow-gold-500/45"
          >
            <span className="absolute inset-0 -translate-x-full bg-white/40 transition-transform duration-500 group-hover:translate-x-full" />
            <Download size={16} className="relative" />
            <span className="relative">Download CV</span>
          </a>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          action={`mailto:${profile.email}`}
          method="GET"
          className="glass-gold rounded-2xl p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="eyebrow mb-2 block text-gold-500/70" htmlFor="name">Your Name</label>
              <input
                id="name"
                name="subject"
                placeholder="Jane Doe"
                className="w-full rounded-xl border border-gold-500/15 bg-navy-900/60 px-4 py-3 text-sm text-ivory placeholder:text-slate-500 focus:border-gold-500/50 focus:outline-none"
              />
            </div>
            <div>
              <label className="eyebrow mb-2 block text-gold-500/70" htmlFor="topic">Matter</label>
              <input
                id="topic"
                name="body"
                placeholder="Legal inquiry or collaboration"
                className="w-full rounded-xl border border-gold-500/15 bg-navy-900/60 px-4 py-3 text-sm text-ivory placeholder:text-slate-500 focus:border-gold-500/50 focus:outline-none"
              />
            </div>
          </div>
          <div className="mt-5">
            <label className="eyebrow mb-2 block text-gold-500/70" htmlFor="message">Message</label>
            <textarea
              id="message"
              name="body"
              rows={5}
              placeholder="Write your message..."
              className="w-full resize-none rounded-xl border border-gold-500/15 bg-navy-900/60 px-4 py-3 text-sm text-ivory placeholder:text-slate-500 focus:border-gold-500/50 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 px-8 py-4 text-sm font-semibold text-navy-950 shadow-lg shadow-gold-500/25 transition-all hover:brightness-110"
          >
            Send via Email
          </button>
        </motion.form>
      </div>
    </Section>
  )
}
