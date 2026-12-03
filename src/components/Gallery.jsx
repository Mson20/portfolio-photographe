import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Viewer from './Viewer'
import { categories as categoriesFixes } from '../data/oeuvres'
import { useOeuvres } from '../data/instagram'

const meta = o => [o.technique, o.annee].filter(Boolean).join(' · ')
const lienInsta = code => `https://www.instagram.com/p/${code}/`

export default function Gallery() {
  const [filtre, setFiltre] = useState('Toutes')
  const [index, setIndex] = useState(-1)
  const oeuvres = useOeuvres()
  const categories = oeuvres.some(o => o.nouveau)
    ? ['Toutes', 'Nouveautés', ...categoriesFixes.slice(1)]
    : categoriesFixes

  const liste = filtre === 'Toutes' ? oeuvres
    : filtre === 'Nouveautés' ? oeuvres.filter(o => o.nouveau)
    : oeuvres.filter(o => o.categorie === filtre)

  return (
    <section id="oeuvres" className="section gallery">
      <div className="section__head">
        <p className="eyebrow">La collection</p>
        <h2>Œuvres</h2>
        <p className="section__sub">{oeuvres.length} œuvres, de la plus récente à la plus ancienne.</p>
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
                <span className="cartel__titre">{o.titre}{o.nouveau && <span className="badge-new">Nouveau</span>}</span>
                <span className="cartel__meta">{meta(o)}</span>
                {o.credit && <span className="cartel__credit">D’après {o.credit}</span>}
                {o.insta && (
                  <a className="cartel__insta" href={lienInsta(o.insta)} target="_blank" rel="noreferrer">
                    Voir sur Instagram ↗
                  </a>
                )}
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>

      <p className="gallery__more">
        Les nouvelles toiles arrivent d’abord sur Instagram —{' '}
        <a href="https://www.instagram.com/saam.art5/" target="_blank" rel="noreferrer">@saam.art5</a>
      </p>

      <Viewer liste={liste} index={index} setIndex={setIndex} />
    </section>
  )
}
