import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useActiveSection } from '../hooks/useActiveSection.js'
import { profile, siteConfig } from '../data/profile.js'

const ScalesMark = ({ className }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className}>
    <path
      d="M32 6v52M32 10h15l-7.5 20zM32 10H17l7.5 20z"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export default function Navbar() {
  const active = useActiveSection(siteConfig.nav.map((l) => l.id))
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled ? 'glass-gold shadow-lg shadow-black/30' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="group flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold-500/40 bg-navy-800 text-gold-400 shadow-lg shadow-gold-500/10 transition-transform duration-300 group-hover:rotate-6">
              <ScalesMark className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold tracking-wide text-ivory">
              {profile.firstName}
              <span className="text-gold-500">.</span>
            </span>
          </a>

          <div className="hidden items-center gap-0.5 lg:flex">
            {siteConfig.nav.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active === link.id ? 'text-gold-300' : 'text-slate-400 hover:text-ivory'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full border border-gold-500/25 bg-gold-500/10"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            ))}
            <a
              href="#contact"
              className="ml-3 rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 px-5 py-2 text-sm font-semibold text-navy-950 shadow-lg shadow-gold-500/25 transition-all hover:shadow-gold-500/50 hover:brightness-110"
            >
              Get in Touch
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="rounded-lg border border-gold-500/25 bg-navy-800/60 p-2 text-ivory lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
        <motion.div
          style={{ scaleX: progress }}
          className="h-0.5 origin-left bg-gradient-to-r from-gold-700 via-gold-500 to-gold-300"
        />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass-gold fixed inset-x-4 top-20 z-40 max-h-[75vh] overflow-y-auto rounded-2xl p-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {siteConfig.nav.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-4 py-3 text-sm font-medium ${
                    active === link.id ? 'bg-gold-500/15 text-gold-300' : 'text-slate-300'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 px-4 py-3 text-center text-sm font-semibold text-navy-950"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
