import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { peintures } from '../data/photos'
import './Gallery.css'

const categories = ['Toutes', 'Animaux', 'Spirituel', 'Paysages']

export default function Gallery() {
  const [filtre, setFiltre] = useState('Toutes')
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const oeuvres = filtre === 'Toutes'
    ? peintures
    : peintures.filter(p => p.category === filtre)

  const slides = oeuvres.map(p => ({ src: p.src, title: p.title }))

  return (
    <section id="portfolio" className="gallery-section">

      {/* Titre */}
      <motion.div className="gallery-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}>
        <span className="section-label">Galerie</span>
        <h2>Mes œuvres</h2>
        <p className="peintures-intro">
          Peintures acryliques sur toile : animaux, spiritualité, paysages.
        </p>
      </motion.div>

      {/* Filtres */}
      <div className="filter-tabs">
        {categories.map(cat => (
          <button key={cat}
            className={`filter-tab ${filtre === cat ? 'active' : ''}`}
            onClick={() => { setFiltre(cat); setLightboxIndex(-1) }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry pleine largeur */}
      <div className="masonry">
        <AnimatePresence>
          {oeuvres.map((p, i) => (
            <motion.div key={p.id}
              className="masonry-item"
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              onClick={() => setLightboxIndex(i)}>
              <img src={p.src} alt={p.title} loading="lazy" />
              <div className="masonry-overlay">
                <span className="masonry-cat">{p.technique}</span>
                <span className="masonry-title">{p.title}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={slides}
      />
    </section>
  )
}
