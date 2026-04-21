import './Marquee.css'

const ITEMS = [
  'BoostMania · Your Wallet-Friendly Source for Discord Boosts',
  'Budget-Friendly',
  'Instant Delivery',
  '24/7 Live Support',
  'Secure Payments',
  '5-Star Rated',
]

export default function Marquee() {
  // Duplicate content so the loop is seamless
  const content = [...ITEMS, ...ITEMS]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {content.map((txt, i) => (
          <span key={i} className="marquee-item">
            <i className="fa-solid fa-bolt" />
            {txt}
          </span>
        ))}
      </div>
    </div>
  )
}
