import { motion } from 'framer-motion'
import { Heart, Star, CheckCircle2 } from 'lucide-react'
import './Reviews.css'

const REVIEWS = [
  {
    name: 'Federico',
    handle: '@federico.castaldi',
    role: 'Server Owner',
    avatar: 'F',
    color: '#e67e22',
    text: 'Great service overall. The server boost was delivered quickly and worked exactly as promised. Highly recommend.',
    rating: 5,
    date: 'Mar 14, 2026',
  },
  {
    name: 'voidrex',
    handle: '@voidrex',
    role: 'Community Mod',
    avatar: 'V',
    color: '#9b51e0',
    text: 'Amazing service! Fast delivery and exactly as described. Have been using them for over a year now.',
    rating: 5,
    date: 'Mar 02, 2026',
  },
  {
    name: 'Nativeone',
    handle: '@nativeone09',
    role: 'Gaming Creator',
    avatar: 'N',
    color: '#00b67a',
    text: 'Been using BoostMania for quite a while and they never fail me. Would recommend again 100%.',
    rating: 5,
    date: 'Feb 22, 2026',
  },
  {
    name: 'Slatt',
    handle: '@takethislean',
    role: 'Developer',
    avatar: 'S',
    color: '#3498db',
    text: 'Legit 10/10. Instant delivery, no issues at all. Support actually answers within minutes, not hours.',
    rating: 5,
    date: 'Feb 10, 2026',
  },
  {
    name: 'Elena',
    handle: '@elena.dev',
    role: 'Designer',
    avatar: 'E',
    color: '#e91e63',
    text: 'Bought the 14x boost package for my art community. Level 3 hit instantly. Perfect experience.',
    rating: 5,
    date: 'Jan 28, 2026',
  },
]

const STATS = [
  { n: '25K+', l: 'Happy Clients' },
  { n: '4.9', l: 'Avg Rating' },
  { n: '40K+', l: 'Orders Done' },
]

export default function Reviews() {
  return (
    <section id="reviews" className="section reviews-section">
      <div className="section-head">
        <span className="section-tag">
          <Heart size={12} /> Happy Clients
        </span>
        <h2 className="section-title">
          Loved by <span className="grad">thousands</span>
        </h2>
        <p className="section-subtitle">
          Handwritten reviews from customers who experienced our service directly.
        </p>
      </div>

      <div className="stats-row">
        {STATS.map((s, i) => (
          <motion.div
            key={s.l}
            className="stat-box"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <div className="stat-num display">{s.n}</div>
            <div className="stat-lbl">{s.l}</div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="reviews-scroller"
        drag="x"
        dragConstraints={{ left: -1200, right: 0 }}
        dragElastic={0.1}
      >
        {REVIEWS.map((r, i) => (
          <motion.div
            key={r.handle}
            className="review-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
          >
            <div className="r-header">
              <div className="r-avatar" style={{ background: r.color }}>
                {r.avatar}
              </div>
              <div className="r-who">
                <h4>{r.name}</h4>
                <p>{r.role}</p>
              </div>
            </div>

            <div className="r-stars">
              {Array.from({ length: r.rating }).map((_, i) => (
                <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
              ))}
            </div>

            <p className="r-text">{r.text}</p>

            <div className="r-footer">
              <div className="r-verified">
                <CheckCircle2 size={12} />
                Verified Purchase
              </div>
              <time>{r.date}</time>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="scroll-hint">
        ← Drag to see more →
      </div>
    </section>
  )
}
