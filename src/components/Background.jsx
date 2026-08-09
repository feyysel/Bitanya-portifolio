import { useEffect, useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

function GoldParticles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let particles = []
    const mouse = { x: null, y: null }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const init = () => {
      const count = Math.min(70, Math.floor((window.innerWidth * window.innerHeight) / 26000))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.6 + 0.25,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        if (mouse.x !== null) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < 150) {
            p.x += (dx / dist) * 0.55
            p.y += (dy / dist) * 0.55
          }
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(223, 185, 102, ${p.alpha})`
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }

    const onMouse = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const onLeave = () => {
      mouse.x = null
      mouse.y = null
    }

    resize()
    init()
    draw()
    window.addEventListener('resize', () => {
      resize()
      init()
    })
    window.addEventListener('mousemove', onMouse)
    window.addEventListener('mouseleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 opacity-60" />
}

export default function Background() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const ySpring = useSpring(y, { stiffness: 60, damping: 20 })

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="bg-parchment-lines absolute inset-0 opacity-70" />

      <motion.div
        style={{ y: ySpring }}
        className="absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-gold-600/12 blur-3xl animate-glow-pulse"
      />
      <motion.div
        style={{ y: ySpring }}
        className="absolute top-1/3 -right-44 h-[32rem] w-[32rem] rounded-full bg-gold-500/10 blur-3xl animate-glow-pulse"
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        style={{ y: ySpring }}
        className="absolute -bottom-48 left-1/3 h-[30rem] w-[30rem] rounded-full bg-navy-700/40 blur-3xl animate-glow-pulse"
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />

      <GoldParticles />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#05070f_82%)]" />
    </div>
  )
}
