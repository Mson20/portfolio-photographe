import { motion } from 'framer-motion'
import { useOeuvres } from '../data/instagram'

export default function Hero() {
  const nbOeuvres = useOeuvres().length

  return (
    <section id="top" className="hero">
      <motion.div className="hero__text"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
        <p className="eyebrow">Peinture acrylique · Paris</p>
        <h1>Arts <em>by</em> Saam</h1>
        <p className="hero__lead">
          Chaque toile est un refuge pour mes pensées.
        </p>
        <div className="hero__actions">
          <a href="#oeuvres" className="btn btn--dark">Entrer dans la galerie</a>
          <span className="hero__count">{nbOeuvres} œuvres exposées</span>
        </div>
      </motion.div>

      <motion.figure className="hero__art"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
        <div className="frame">
          <img src="/peintures/tigre.jpeg" alt="Tigre, acrylique sur toile" />
        </div>
        <figcaption className="cartel">
          <span className="cartel__titre">Tigre</span>
          <span className="cartel__meta">Acrylique sur toile</span>
        </figcaption>
      </motion.figure>
    </section>
  )
}
