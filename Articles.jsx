import { motion } from 'framer-motion'
import { BookOpen, Clock, ArrowUpRight, TrendingUp, Zap, Package } from 'lucide-react'
import './Articles.css'

const ARTICLES = [
  {
    tag: 'Discord Boosts',
    icon: TrendingUp,
    title: 'Cheap Discord Boosts — Fast, Affordable & Secure',
    desc: 'Compare boost packages, understand what each level unlocks, and find the fastest route to upgrading your server without overspending.',
    read: '4 min read',
  },
  {
    tag: 'Discord Nitro',
    icon: Zap,
    title: 'Cheap Discord Nitro — Instant & Affordable',
    desc: 'Unlock HD streaming, custom emojis, animated avatars, and bigger uploads for a fraction of retail — all with instant delivery.',
    read: '5 min read',
  },
  {
    tag: 'Boost Packages',
    icon: Package,
    title: 'Boost Packages Compared: 14, 20 & 30',
    desc: 'Break down our 14, 20, and 30 boost packages to unlock Level 3 perks — vanity URL, animated icon, audio quality, and branding.',
    read: '5 min read',
  },
]

export default function Articles() {
  return (
    <section className="section articles-section">
      <div className="section-head">
        <span className="section-tag">
          <BookOpen size={12} /> Latest Guides
        </span>
        <h2 className="section-title">
          Practical advice for <span className="grad">server growth</span>
        </h2>
        <p className="section-subtitle">
          Straight-to-the-point articles to help you make the right boost
          decisions for your community.
        </p>
      </div>

      <div className="articles-grid">
        {ARTICLES.map((a, i) => {
          const Icon = a.icon
          return (
            <motion.a
              href="#"
              key={a.title}
              className="article-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div className="article-tag">
                <Icon size={12} />
                {a.tag}
              </div>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
              <div className="article-footer">
                <span>
                  <Clock size={12} />
                  {a.read}
                </span>
                <span className="read-more">
                  Read article <ArrowUpRight size={14} />
                </span>
              </div>
            </motion.a>
          )
        })}
      </div>

      <div className="articles-cta">
        <button className="btn btn-outline">
          <BookOpen size={14} /> View All Articles
        </button>
      </div>
    </section>
  )
}
