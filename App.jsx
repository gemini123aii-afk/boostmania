import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import HowWeDoIt from './components/HowWeDoIt'
import Products from './components/Products'
import Features from './components/Features'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import Articles from './components/Articles'
import SupportCTA from './components/SupportCTA'
import Footer from './components/Footer'
import ChatWidget from './components/ChatWidget'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <HowWeDoIt />
        <Products />
        <Features />
        <FAQ />
        <Reviews />
        <Articles />
        <SupportCTA />
      </main>
      <Footer />
      <ChatWidget />
    </>
  )
}
