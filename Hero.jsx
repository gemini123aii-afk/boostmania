import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import './Hero.css'

/**
 * Canvas starfield with subtle parallax drift.
 * Chosen over plain CSS dots so the field feels alive (twinkling + motion)
 * while remaining GPU-cheap.
 */
function Starfield() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let rafId
    let stars = []
    let width = 0
    let height = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const STAR_COUNT = 140

    const resize = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)
      stars = Array.from({ length: STAR_COUNT }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.2,
        a: Math.random() * 0.6 + 0.2,
        vy: Math.random() * 0.05 + 0.02,
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, width, height)
      for (const s of stars) {
        const twinkle = 0.5 + 0.5 * Math.sin(t * 0.001 + s.phase)
        ctx.globalAlpha = s.a * twinkle
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()

        s.y += s.vy
        if (s.y > height) {
          s.y = -2
          s.x = Math.random() * width
        }
      }
      rafId = requestAnimationFrame(draw)
    }

    resize()
    rafId = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-stars" aria-hidden="true" />
}

// Staggered reveal variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function Hero() {
  return (
    <header id="top" className="hero">
      <Starfield />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="live-pill" variants={itemVariants}>
          <span className="dot" /> Now Live · Instant Delivery
        </motion.div>

        <motion.h1 variants={itemVariants} className="hero-title display">
          Boost Your Server The<br />
          <span className="accent">Right Way</span> With Our<br />
          Discounted Rates!
        </motion.h1>

        <motion.p variants={itemVariants} className="hero-sub">
          BoostMania offers affordable Discord Nitro, server boosts, and member
          packages with instant automated delivery and secure payments.
        </motion.p>

        <motion.div className="hero-ctas" variants={itemVariants}>
          <button className="btn btn-purple">
            Shop Now <ArrowRight size={16} />
          </button>
          <button className="btn btn-outline">
            Join Discord <i className="fa-brands fa-discord" />
          </button>
        </motion.div>

        <motion.a
          href="#"
          className="trustpilot-pill"
          variants={itemVariants}
          whileHover={{ y: -2 }}
        >
          <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
            <path
              fill="#00b67a"
              d="M512 196.4h-195.1L256 10.9l-60.9 185.5H0l157.9 113.8-60.4 184.9L256 381.8l158.5 113.3-60.4-184.9L512 196.4z"
            />
          </svg>
          <span>Rated Excellent · Trustpilot</span>
        </motion.a>
      </motion.div>

      <div className="hero-fade" aria-hidden="true" />
    </header>
  )
}
