import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  TrendingUp, Zap, Users, Crown, Wrench, UserCircle,
  CheckCircle2, Sparkles,
} from 'lucide-react'
import './Products.css'

const CATEGORIES = [
  { id: 'all', label: 'All Products', icon: Sparkles },
  { id: 'boosts', label: 'Server Boosts', icon: TrendingUp },
  { id: 'nitro', label: 'Nitro & Tokens', icon: Zap },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'tools', label: 'Tools', icon: Wrench },
]

const PRODUCTS = [
  {
    id: 1,
    category: 'members',
    title: 'Discord Members',
    status: 'OFFLINE',
    statusColor: 'purple',
    price: '$0.01',
    unit: '/member',
    features: [
      'Stays forever',
      'Realistic profiles',
      'With profile pictures',
      '100% legal & safe',
    ],
  },
  {
    id: 2,
    category: 'members',
    title: 'Discord Members',
    status: 'ONLINE',
    statusColor: 'green',
    price: '$0.02',
    unit: '/member',
    featured: true,
    features: [
      'Live online status',
      'Realistic profiles',
      'With profile pictures',
      '100% legal & safe',
    ],
  },
  {
    id: 3,
    category: 'boosts',
    title: '2× Server Boosts',
    status: '1 MONTH',
    statusColor: 'bright',
    price: '$1.99',
    unit: 'one-time',
    features: [
      '30 day warranty',
      'Delivered instantly',
      'Safe & compliant',
      'Server Level 1',
    ],
  },
  {
    id: 4,
    category: 'boosts',
    title: '8× Server Boosts',
    status: '1 MONTH',
    statusColor: 'bright',
    price: '$5.49',
    unit: 'one-time',
    featured: true,
    features: [
      '30 day warranty',
      'Delivered instantly',
      'Safe & compliant',
      'Server Level 2',
    ],
  },
  {
    id: 5,
    category: 'boosts',
    title: '14× Server Boosts',
    status: '3 MONTHS',
    statusColor: 'bright',
    price: '$19.99',
    unit: 'one-time',
    features: [
      '90 day warranty',
      'Delivered instantly',
      'Safe & compliant',
      'Server Level 3',
    ],
  },
  {
    id: 6,
    category: 'nitro',
    title: 'Discord Nitro',
    status: 'BASIC',
    statusColor: 'purple',
    price: '$3.99',
    unit: '/month',
    features: [
      'HD streaming',
      'Custom emojis',
      'Animated avatar',
      'Larger uploads',
    ],
  },
  {
    id: 7,
    category: 'nitro',
    title: 'Nitro Tokens',
    status: 'INSTANT',
    statusColor: 'green',
    price: '$1.99',
    unit: 'per token',
    features: [
      'Direct token delivery',
      '1–3 month options',
      'Auto redemption',
      'Bulk discounts',
    ],
  },
  {
    id: 8,
    category: 'tools',
    title: 'Boost Tool V4',
    status: 'LIFETIME',
    statusColor: 'orange',
    price: '$49.99',
    unit: 'one-time',
    featured: true,
    features: [
      'Advanced logs',
      'OAuth boosting',
      'Auto-boost features',
      'Multi-server support',
    ],
  },
  {
    id: 9,
    category: 'members',
    title: 'Discord Accounts',
    status: 'AGED',
    statusColor: 'purple',
    price: '$3.99',
    unit: 'per account',
    features: [
      'Email verified',
      'Phone verified option',
      'Clean history',
      'Instant delivery',
    ],
  },
]

function ProductCard({ p }) {
  return (
    <motion.article
      className={`product-card ${p.featured ? 'is-featured' : ''}`}
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
    >
      {p.featured && (
        <div className="featured-ribbon">
          <Sparkles size={11} /> POPULAR
        </div>
      )}

      <div className="pc-glow" aria-hidden="true" />

      <header className="pc-header">
        <div>
          <h3 className="pc-title">{p.title}</h3>
          <span className={`pc-status status-${p.statusColor}`}>
            <span className="status-dot" />
            {p.status}
          </span>
        </div>
        <div className="pc-price">
          <strong>{p.price}</strong>
          <span>{p.unit}</span>
        </div>
      </header>

      <ul className="pc-features">
        {p.features.map((f) => (
          <li key={f}>
            <CheckCircle2 size={16} strokeWidth={2.4} />
            {f}
          </li>
        ))}
      </ul>

      <button className={`pc-buy ${p.featured ? 'is-primary' : ''}`}>
        Buy Now
      </button>
    </motion.article>
  )
}

export default function Products() {
  const [active, setActive] = useState('all')

  const visible =
    active === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active)

  return (
    <section id="products" className="section products-section">
      <div className="section-head">
        <span className="section-tag">
          <Crown size={12} /> Discover Our Collection
        </span>
        <h2 className="section-title">
          Products built for <span className="grad">growth</span>
        </h2>
        <p className="section-subtitle">
          Choose from boosts, Nitro, members, and tools — all delivered
          instantly with 24/7 support.
        </p>
      </div>

      <div className="filter-nav" role="tablist">
        {CATEGORIES.map((c) => {
          const Icon = c.icon
          const isActive = active === c.id
          return (
            <button
              key={c.id}
              className={`filter-pill ${isActive ? 'is-active' : ''}`}
              onClick={() => setActive(c.id)}
              role="tab"
              aria-selected={isActive}
            >
              <Icon size={14} />
              {c.label}
            </button>
          )
        })}
      </div>

      <motion.div className="products-grid" layout>
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
