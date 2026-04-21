import { Rocket, Star } from 'lucide-react'
import './Footer.css'

const LINK_COLUMNS = [
  {
    title: 'Company',
    links: ['About Us', 'Products', 'Features', 'Reviews', 'FAQ'],
  },
  {
    title: 'Support',
    links: ['Discord', 'Live Chat', 'Telegram', 'Email'],
  },
  {
    title: 'Legal',
    links: ['Terms of Service', 'Privacy Policy', 'Refund Policy'],
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#top" className="nav-logo">
              <span className="logo-mark">
                <Rocket size={18} strokeWidth={2.4} />
              </span>
              <span className="logo-text">BoostMania</span>
            </a>
            <p>
              BoostMania helps you unlock the full potential of your Discord
              server with premium Nitro tokens and reliable server boosting —
              fast, secure, and trusted worldwide.
            </p>

            <div className="trust-line">
              <Star size={14} fill="currentColor" strokeWidth={0} />
              Rated Excellent by real customers on Trustpilot
            </div>
          </div>

          <div className="footer-links">
            {LINK_COLUMNS.map((col) => (
              <div key={col.title} className="footer-col">
                <h4>{col.title}</h4>
                <ul>
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copy">© 2026 BoostMania. All rights reserved.</div>
          <div className="footer-pay">
            <i className="fa-brands fa-cc-visa" style={{ color: '#fff' }} />
            <i className="fa-brands fa-cc-mastercard" style={{ color: '#ff5f00' }} />
            <i className="fa-brands fa-cc-amex" style={{ color: '#2e77bc' }} />
            <i className="fa-brands fa-paypal" style={{ color: '#5a86d0' }} />
            <i className="fa-brands fa-bitcoin" style={{ color: '#f7931a' }} />
          </div>
        </div>

        <div className="disclaimer">
          Disclaimer: This website is not affiliated with, authorized,
          sponsored, or endorsed by Discord Inc. or any of its affiliates. All
          trademarks belong to their respective owners.
        </div>
      </div>
    </footer>
  )
}
