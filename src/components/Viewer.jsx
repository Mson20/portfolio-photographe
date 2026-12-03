import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const meta = o => [o.technique, o.annee].filter(Boolean).join(' · ')

// Fiche d'une œuvre en plein écran : la toile à gauche, le texte à droite.
export default function Viewer({ liste, index, setIndex }) {
  const o = index >= 0 ? liste[index] : null
  const close = () => setIndex(-1)
  const prev = () => setIndex((index - 1 + liste.length) % liste.length)
  const next = () => setIndex((index + 1) % liste.length)

  useEffect(() => {
    if (!o) return
    const onKey = e => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  })

  return (
    <AnimatePresence>
      {o && (
        <motion.div className="viewer" role="dialog" aria-modal="true" aria-label={o.titre}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={close}>

          <button className="viewer__close" onClick={close} aria-label="Fermer">×</button>
          <button className="viewer__nav viewer__nav--prev" onClick={e => { e.stopPropagation(); prev() }} aria-label="Œuvre précédente">‹</button>
          <button className="viewer__nav viewer__nav--next" onClick={e => { e.stopPropagation(); next() }} aria-label="Œuvre suivante">›</button>

          <motion.div key={o.id} className="viewer__body" onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
            <div className="viewer__art">
              <img src={o.src} alt={o.titre} />
            </div>
            <div className="viewer__text">
              <p className="eyebrow">{o.categorie} · {index + 1} / {liste.length}</p>
              <h3>{o.titre}</h3>
              <p className="cartel__meta">{meta(o)}</p>
              {o.description && <p className="viewer__desc">{o.description}</p>}
              {o.credit && <p className="cartel__credit">D’après une œuvre de {o.credit}</p>}
              {o.insta && (
                <a className="btn btn--line viewer__insta" href={`https://www.instagram.com/p/${o.insta}/`} target="_blank" rel="noreferrer">
                  Voir le post Instagram
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
