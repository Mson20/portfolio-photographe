import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import Captions from 'yet-another-react-lightbox/plugins/captions'
import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/captions.css'
import { oeuvres, categories } from '../data/oeuvres'

export default function Gallery() {
  const [filtre, setFiltre] = useState('Toutes')
  const [index, setIndex] = useState(-1)

  const liste = filtre === 'Toutes' ? oeuvres : oeuvres.filter(o => o.categorie === filtre)

  const slides = liste.map(o => ({
    src: o.src,
    alt: o.titre,
    title: o.titre,
    description: [o.technique, o.annee].filter(Boolean).join(' · '),
  }))

  return (
    <section id="oeuvres" className="section gallery">
      <div className="section__head">
        <p className="eyebrow">La collection</p>
        <h2>Œuvres</h2>
      </div>

      <div className="filters" role="tablist">
        {categories.map(c => (
          <button key={c}
            role="tab"
            aria-selected={filtre === c}
            className={`filter ${filtre === c ? 'is-active' : ''}`}
            onClick={() => { setFiltre(c); setIndex(-1) }}>
            {c}
          </button>
        ))}
      </div>

      <motion.div layout className="wall">
        <AnimatePresence mode="popLayout">
          {liste.map((o, i) => (
            <motion.figure key={o.id}
              layout
              className="piece"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.03, 0.3) }}>
              <button className="frame frame--btn" onClick={() => setIndex(i)} aria-label={`Agrandir ${o.titre}`}>
                <img src={o.src} alt={o.titre} loading="lazy" />
              </button>
              <figcaption className="cartel">
                <span className="cartel__titre">{o.titre}</span>
                <span className="cartel__meta">{[o.technique, o.annee].filter(Boolean).join(' · ')}</span>
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>

      <p className="gallery__more">
        Les nouvelles toiles arrivent d’abord sur Instagram —{' '}
        <a href="https://www.instagram.com/saam.art5/" target="_blank" rel="noreferrer">@saam.art5</a>
      </p>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={slides}
        plugins={[Captions]}
        styles={{ container: { backgroundColor: 'rgba(246, 243, 238, 0.97)' } }}
        className="lightbox"
      />
    </section>
  )
}
