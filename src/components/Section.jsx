import { motion } from 'framer-motion'

export default function Section({ id, eyebrow, title, titleAccent, children }) {
  return (
    <section id={id} className="relative scroll-mt-24 py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex items-end justify-between gap-6"
        >
          <div>
            <div className="eyebrow flex items-center gap-3 text-gold-500">
              <span className="rule-line h-px w-10" />
              {eyebrow}
            </div>
            <h2 className="mt-4 font-display text-5xl font-semibold text-ivory sm:text-6xl">
              {title}{' '}
              <span className="gold-gradient-text italic">{titleAccent}</span>
            </h2>
          </div>
          <span className="hidden font-display text-6xl leading-none text-gold-500/20 sm:block">§</span>
        </motion.div>
        {children}
      </div>
    </section>
  )
}
