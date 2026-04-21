import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Zap, ShieldCheck, Headset, Layers, Star, Users, Rocket } from 'lucide-react'
import './HowWeDoIt.css'

const features = [
  {
    icon: Zap,
    title: 'Instant Automated Delivery',
    desc: 'Every Nitro and boost order is processed through secure automated systems for instant activation — no delays, no waiting.',
  },
  {
    icon: ShieldCheck,
    title: 'Compliant & Undetectable',
    desc: 'Methods designed for safety and stability. Every order is delivered using secure, compliant processes to protect your account.',
  },
  {
    icon: Headset,
    title: '24/7 Live Support',
    desc: 'Need help with an order? Our support team is online 24/7 to provide fast, real assistance whenever you need it.',
  },
]

function PinnedPhone({ scrollYProgress }) {
  // Subtle tilt + float tied to scroll progress
  const rotateY = useTransform(scrollYProgress, [0, 1], [-12, -20])
  const rotateX = useTransform(scrollYProgress, [0, 1], [4, 8])
  const y = useTransform(scrollYProgress, [0, 1], [0, -30])

  return (
    <motion.div className="phone-wrap" style={{ y }}>
      <motion.div
        className="mock-phone"
        style={{ rotateY, rotateX }}
      >
        <div className="phone-notch" />
        <div className="phone-screen">
          <div className="phone-status">
            <span>9:41</span>
            <div className="status-icons">
              <i className="fa-solid fa-signal" />
              <i className="fa-solid fa-wifi" />
              <i className="fa-solid fa-battery-three-quarters" />
            </div>
          </div>

          <div className="phone-hero">
            <div className="phone-logo">
              <Rocket size={16} />
              <span>BoostMania</span>
            </div>
            <div className="phone-title">Level 3 Unlocked</div>
            <div className="phone-sub">Boosts delivered instantly</div>
          </div>

          <div className="phone-card">
            <div className="phone-card-row">
              <div className="phone-avatar">G</div>
              <div>
                <div className="phone-card-title">Gaming Hub</div>
                <div className="phone-card-sub">14 boosts active</div>
              </div>
              <div className="phone-check">
                <i className="fa-solid fa-check" />
              </div>
            </div>
            <div className="phone-progress">
              <div className="phone-progress-bar" />
            </div>
          </div>

          <div className="phone-stats">
            <div className="phone-stat">
              <div className="phone-stat-num">14</div>
              <div className="phone-stat-lbl">Boosts</div>
            </div>
            <div className="phone-stat">
              <div className="phone-stat-num">Lvl 3</div>
              <div className="phone-stat-lbl">Tier</div>
            </div>
            <div className="phone-stat">
              <div className="phone-stat-num">∞</div>
              <div className="phone-stat-lbl">Uptime</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating badges */}
      <motion.div
        className="float-badge b-1"
        initial={{ opacity: 0, scale: 0.8, y: -10 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Star size={16} />
        <div>
          <strong>5-Star Rated</strong>
          <span>Trusted Service</span>
        </div>
      </motion.div>

      <motion.div
        className="float-badge b-2"
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Users size={16} />
        <div>
          <strong>10K+ Members</strong>
          <span>Active Community</span>
        </div>
      </motion.div>

      <motion.div
        className="float-badge b-3"
        initial={{ opacity: 0, scale: 0.8, x: -10 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <Rocket size={16} />
        <div>
          <strong>Level 3 Server</strong>
          <span>Growth Achieved</span>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function HowWeDoIt() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  return (
    <section id="about" className="how-section" ref={sectionRef}>
      <div className="how-inner">
        {/* LEFT: scrolling content */}
        <div className="how-content">
          <span className="section-tag">
            <Layers size={12} /> How We Do It
          </span>
          <h2 className="how-title display">
            Built on Trust.
            <br />
            <span className="muted">Powered by Systems.</span>
          </h2>
          <p className="how-intro">
            BoostMania delivers cheap Discord Nitro and affordable server boosts
            with unmatched speed. Our automated pipeline guarantees a smooth,
            secure experience from order to activation.
          </p>

          <div className="feature-rows">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <motion.div
                  key={f.title}
                  className="feature-row"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="feature-icon">
                    <Icon size={22} strokeWidth={2} />
                  </div>
                  <div className="feature-text">
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* RIGHT: sticky phone (the "static" element) */}
        <div className="how-sticky">
          <PinnedPhone scrollYProgress={scrollYProgress} />
        </div>
      </div>
    </section>
  )
}
