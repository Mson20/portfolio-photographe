import { motion } from 'framer-motion'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <img
          src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=1800&q=80"
          alt="Pinceaux et peinture"
          loading="eager"
        />
        <div className="hero-overlay" />
      </div>
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}>
          <span className="hero-badge">PEINTURE ACRYLIQUE · PARIS</span>
          <h1>Arts<br />by Saam</h1>
          <p>Peintures acryliques sur toile : animaux, spiritualité, paysages.</p>
          <a href="#portfolio" className="btn-primary">Voir les œuvres</a>
        </motion.div>
      </div>
    </section>
  )
}
