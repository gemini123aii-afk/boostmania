import { motion } from 'framer-motion'
import { LifeBuoy, MessageSquare } from 'lucide-react'
import './SupportCTA.css'

export default function SupportCTA() {
  return (
    <section className="section support-section">
      <motion.div
        className="support-cta"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="support-glow-1" aria-hidden="true" />
        <div className="support-glow-2" aria-hidden="true" />

        <div className="support-text">
          <span className="section-tag">
            <LifeBuoy size={12} /> Need Help?
          </span>
          <h2 className="display">
            Talk to our support team —<br />
            <span className="grad">fast, friendly, always online.</span>
          </h2>
          <p>
            Whether it's about your order, payments, or anything else — we're
            here to help you instantly, 24/7.
          </p>
        </div>

        <div className="support-actions">
          <button className="btn btn-white">
            <i className="fa-brands fa-discord" /> Join Discord
          </button>
          <button className="btn btn-outline">
            <MessageSquare size={16} /> Live Chat
          </button>
        </div>
      </motion.div>
    </section>
  )
}
