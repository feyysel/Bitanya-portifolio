import { motion } from 'framer-motion'
import { ArrowRight, Download, Scale, Gavel } from 'lucide-react'
import { profile } from '../data/profile.js'
import { useTypewriter } from '../hooks/useTypewriter.js'

const MailIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 7 10-7" />
  </svg>
)
const PhoneIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...props}>
    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.84 21 3 13.16 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.24 1.02z" />
  </svg>
)
const TelegramIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...props}>
    <path d="M23.91 3.79 20.3 20.84c-.25 1.21-.98 1.5-2 .94l-5.5-4.07-2.66 2.57c-.3.3-.55.56-1.1.56-.72 0-.6-.27-.84-.95L6.3 13.7l-5.45-1.7c-1.18-.35-1.19-1.16.26-1.75l21.26-8.2c.97-.43 1.9.24 1.54 1.74Z" />
  </svg>
)
const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...props}>
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
  </svg>
)

const icons = { mail: MailIcon, phone: PhoneIcon, telegram: TelegramIcon, linkedin: LinkedinIcon }

function ScalesEmblem() {
  return (
    <div className="relative mx-auto flex h-[22rem] w-[22rem] items-center justify-center lg:h-[26rem] lg:w-[26rem]">
      <div className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-gold-500/25" />
      <div className="absolute inset-8 rounded-full border border-gold-500/15" />
      <div className="absolute inset-16 rounded-full border border-gold-500/10" />
      <div className="animate-glow-pulse absolute inset-4 rounded-full bg-gold-500/10 blur-3xl" />

      <svg viewBox="0 0 200 240" className="animate-float relative z-10 h-56 w-56 lg:h-64 lg:w-64" fill="none">
        <defs>
          <linearGradient id="goldStroke" x1="0" y1="0" x2="200" y2="240" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f5e6bd" />
            <stop offset="0.5" stopColor="#dfb966" />
            <stop offset="1" stopColor="#a97e2f" />
          </linearGradient>
        </defs>

        <g stroke="url(#goldStroke)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="100" cy="14" r="5" />
          <path d="M40 30h120" />
          <path d="M100 30v186" />
          <path d="M84 216h32M92 224h16" />
          <path d="M100 30c-6 20-6 36-2 52M100 30c6 20 6 36 2 52" />

          <path d="M40 30c-8 18-8 42 0 62l14-4c-4-18-4-38 0-54z" />
          <path d="M160 30c8 18 8 42 0 62l-14-4c4-18 4-38 0-54z" />

          <path d="M26 92c-4 10-2 20 2 28M54 92c4 10 2 20-2 28M28 120h24l8 44H20z" />
          <path d="M174 92c4 10 2 20-2 28M146 92c-4 10-2 20 2 28M172 120h-24l-8 44h32z" />

          <path d="M28 164c0 22 12 36 12 36s12-14 12-36" />
          <path d="M172 164c0 22-12 36-12 36s-12-14-12-36" />
        </g>
      </svg>

      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="glass-gold absolute -top-2 -left-2 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg shadow-gold-500/20"
      >
        <Scale size={22} className="text-gold-400" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="glass-gold absolute -right-3 -bottom-1 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg shadow-gold-500/20"
      >
        <Gavel size={22} className="text-gold-400" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="glass-gold absolute -bottom-3 -left-4 flex h-12 w-12 items-center justify-center rounded-xl shadow-lg shadow-gold-500/20"
      >
        <span className="font-display text-2xl text-gold-400">§</span>
      </motion.div>
    </div>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  const typed = useTypewriter(profile.roles)

  return (
    <section id="home" className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
              <span className="inline-flex items-center gap-3 rounded-full border border-gold-500/30 bg-gold-500/5 px-5 py-2 text-sm text-gold-300">
                <Scale size={14} className="text-gold-500" />
                {profile.role} · {profile.university}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="mt-8 font-display text-6xl leading-[1.02] font-semibold text-ivory sm:text-7xl lg:text-8xl"
            >
              Bitanya
              <span className="gold-gradient-text italic"> Solomon</span>
              <br />
              Girmay<span className="gold-gradient-text">.</span>
            </motion.h1>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-6 flex items-center gap-4 font-display text-2xl text-gold-400 italic md:text-3xl"
            >
              <span className="rule-line hidden h-px w-10 md:block" />
              <span className="min-h-[2.5rem]">{typed}</span>
              <span className="ml-0.5 inline-block h-7 w-0.5 animate-pulse bg-gold-400 md:h-8" />
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-7 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#expertise"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 px-8 py-3.5 text-sm font-semibold text-navy-950 shadow-xl shadow-gold-500/25 transition-all hover:shadow-gold-500/45"
              >
                <span className="absolute inset-0 -translate-x-full bg-white/40 transition-transform duration-500 group-hover:translate-x-full" />
                <span className="relative">Explore Practice Areas</span>
                <ArrowRight size={16} className="relative transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href={profile.cvUrl}
                download
                className="glass-gold inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-ivory transition-all hover:border-gold-500/40 hover:bg-gold-500/10"
              >
                <Download size={16} />
                Download CV
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={5}
              className="mt-10 flex items-center gap-3"
            >
              {profile.socials.map((s) => {
                const Icon = icons[s.icon] || MailIcon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('#') ? undefined : '_blank'}
                    rel="noreferrer"
                    aria-label={s.label}
                    className="glass-gold flex h-11 w-11 items-center justify-center rounded-xl text-slate-300 transition-all hover:-translate-y-1 hover:border-gold-500/40 hover:text-gold-300 hover:shadow-lg hover:shadow-gold-500/20"
                  >
                    <Icon size={18} />
                  </a>
                )
              })}
              <span className="ml-2 hidden text-sm text-slate-500 md:inline">{profile.location}</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block"
          >
            <ScalesEmblem />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {profile.stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -6 }}
              className="glass-gold rounded-2xl p-5 text-center transition-shadow hover:border-gold-500/30"
            >
              <div className="font-display text-4xl font-semibold text-ivory">
                <span className="gold-gradient-text">{stat.value}</span>
                <span className="gold-gradient-text">{stat.suffix}</span>
              </div>
              <div className="mt-1 text-xs font-medium tracking-widest text-gold-500/80 uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-gold-600/50 p-1.5">
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-2 w-1 rounded-full bg-gold-400"
          />
        </div>
      </motion.a>
    </section>
  )
}
