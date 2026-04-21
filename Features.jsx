import { motion } from 'framer-motion'
import { Gem, ShieldCheck, Scale, CreditCard, Star } from 'lucide-react'
import './Features.css'

const FEATURES = [
  {
    hero: '100%',
    icon: CreditCard,
    title: 'Seamless Payments',
    desc: 'Pay with Visa, Mastercard, PayPal, Bitcoin, and more. Always secure.',
    badges: ['VISA', 'MC', 'PayPal', 'BTC'],
  },
  {
    icon: Gem,
    title: 'Affordable Pricing',
    desc: 'Cheap Discord Nitro and boosts without sacrificing quality. The best value on the market.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Since 2019',
    desc: 'Thousands of happy customers and a consistent 5-star rating across every platform.',
  },
  {
    icon: Scale,
    title: 'Fully Compliant',
    desc: 'All services use secure, platform-compliant delivery to protect your account long-term.',
  },
]

export default function Features() {
  return (
    <section id="features" className="section features-section">
      <div className="section-head">
        <span className="section-tag">
          <Star size={12} /> Why Choose BoostMania
        </span>
        <h2 className="section-title">Premium Features</h2>
        <p className="section-subtitle">
          Built for reliability, speed, and peace of mind — no compromises.
        </p>
      </div>

      <div className="features-grid">
        {FEATURES.map((f, i) => {
          const Icon = f.icon
          return (
            <motion.div
              key={f.title}
              className="feat-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {f.hero ? (
                <div className="feat-hero-num display">{f.hero}</div>
              ) : (
                <div className="feat-icon-wrap">
                  <Icon size={24} strokeWidth={2} />
                </div>
              )}
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              {f.badges && (
                <div className="feat-badges">
                  {f.badges.map((b) => (
                    <span key={b}>{b}</span>
                  ))}
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
