import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      setVisible(true)
    }
    const over = (e) => {
      const target = e.target.closest('a, button, [role="button"], input, textarea, select, label')
      setHovering(Boolean(target))
    }
    const leave = () => setVisible(false)

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    document.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      document.removeEventListener('mouseleave', leave)
    }
  }, [])

  if (window.matchMedia('(pointer: coarse)').matches) return null

  return (
    <>
      <motion.div
        animate={{ x: pos.x - 4, y: pos.y - 4, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.06, ease: 'linear' }}
        className="pointer-events-none fixed top-0 left-0 z-[100] h-2 w-2 rounded-full bg-gold-400"
      />
      <motion.div
        animate={{
          x: pos.x - 22,
          y: pos.y - 22,
          opacity: visible ? 1 : 0,
          scale: hovering ? 1.6 : 1,
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="pointer-events-none fixed top-0 left-0 z-[99] flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/60"
      >
        <span className="h-full w-full rounded-full border-t border-gold-400/80" />
      </motion.div>
    </>
  )
}
