import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send } from 'lucide-react'
import './ChatWidget.css'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Appear after the user scrolls a bit so it doesn't obstruct the hero
    const onScroll = () => setVisible(window.scrollY > 500)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.button
            className="chat-fab"
            onClick={() => setOpen((v) => !v)}
            aria-label="Open chat"
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 90 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span
              key={open ? 'x' : 'chat'}
              initial={{ opacity: 0, rotate: -45 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ duration: 0.2 }}
            >
              {open ? <X size={22} /> : <MessageCircle size={22} />}
            </motion.span>
            <span className="fab-pulse" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            className="chat-panel"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="chat-head">
              <div className="chat-status">
                <span className="dot" />
                <div>
                  <strong>Live Support</strong>
                  <span>Usually replies in 2 min</span>
                </div>
              </div>
              <button
                className="chat-close"
                aria-label="Close"
                onClick={() => setOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="chat-body">
              <div className="chat-bubble bot">
                Hey! 👋 Need help picking a boost package or have a question
                about an order? We're online now.
              </div>
              <div className="chat-bubble bot">
                You can also join our Discord for instant support.
              </div>
            </div>

            <div className="chat-input-wrap">
              <input
                className="chat-input"
                placeholder="Type a message…"
                aria-label="Message"
              />
              <button className="chat-send" aria-label="Send">
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
