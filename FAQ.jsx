import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, HelpCircle } from 'lucide-react'
import './FAQ.css'

const QUESTIONS = [
  {
    q: 'What is cheap Discord Nitro?',
    a: 'Cheap Discord Nitro is a discounted Nitro subscription that gives you premium features like custom emojis, HD streaming, and server boosts — at a lower price than standard retail. BoostMania delivers it instantly through secure, automated channels.',
  },
  {
    q: 'Is buying cheap Discord Nitro safe?',
    a: 'Yes. Our methods follow platform safety guidelines and use secure, compliant processes. Every order is designed for long-term stability so your account stays protected.',
  },
  {
    q: 'How fast is delivery after I pay?',
    a: 'Instant. Every product is fulfilled by our automated system the moment your payment confirms — no waiting, no manual steps.',
  },
  {
    q: 'What are Discord server boosts?',
    a: 'Server boosts unlock premium perks for your community like better audio quality, higher upload limits, a vanity URL, and more — at a fraction of the normal cost.',
  },
  {
    q: 'Which payment methods are accepted?',
    a: 'We accept Visa, Mastercard, American Express, PayPal, Bitcoin, Ethereum, and more. All payments are processed through encrypted checkout.',
  },
  {
    q: 'Do you offer refunds or warranties?',
    a: 'All boost packages come with a warranty matching their duration (30 or 90 days). If anything drops, we replace it free. Contact support and we handle the rest.',
  },
]

function FaqItem({ item, open, onToggle }) {
  return (
    <div className={`faq-item ${open ? 'is-open' : ''}`}>
      <button className="faq-q" onClick={onToggle} aria-expanded={open}>
        <span>{item.q}</span>
        <motion.span
          className="faq-icon"
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <Plus size={18} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="faq-a-wrap"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="faq-a">{item.a}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)
  return (
    <section id="faq" className="section faq-section">
      <div className="section-head">
        <span className="section-tag">
          <HelpCircle size={12} /> Got Questions?
        </span>
        <h2 className="section-title">
          Frequently <span className="grad">Asked</span>
        </h2>
        <p className="section-subtitle">
          Everything you need to know about our services, payments, and support.
        </p>
      </div>

      <div className="faq-list">
        {QUESTIONS.map((item, i) => (
          <FaqItem
            key={item.q}
            item={item}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
          />
        ))}
      </div>
    </section>
  )
}
