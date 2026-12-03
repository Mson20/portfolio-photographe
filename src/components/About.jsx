import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="artiste" className="section about">
      <motion.figure className="about__art"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8 }}>
        <div className="frame">
          <img src="/peintures/aigle.jpeg" alt="Aigle doré, acrylique sur toile" loading="lazy" />
        </div>
      </motion.figure>

      <motion.div className="about__text"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, delay: 0.1 }}>
        <p className="eyebrow">L’artiste</p>
        <h2>Peindre ce que l’on ressent</h2>
        <p>
          Je m’appelle Saam et je peins à l’acrylique sur toile. La force d’un animal,
          l’éclat d’une fleur, la paix d’une scène spirituelle, les personnages qui
          m’ont accompagné : je peins ce qui me touche, sans chercher à rentrer dans une case.
        </p>
        <p>
          Chaque toile est une pièce unique, peinte entièrement à la main.
          La peinture à l’huile arrive bientôt.
        </p>

        <blockquote className="quote">
          « Every painting is a refuge for my thoughts. »
        </blockquote>

        <a href="https://www.instagram.com/saam.art5/" target="_blank" rel="noreferrer" className="btn btn--line">
          Suivre @saam.art5 sur Instagram
        </a>
      </motion.div>
    </section>
  )
}
