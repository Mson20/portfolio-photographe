import { motion } from 'framer-motion'
import './Pricing.css'

const tarifsPeinture = [
  {
    nom: 'Petit format',
    prix: 80,
    taille: '20×20 cm',
    desc: 'Parfait pour décorer un espace intimiste',
    features: ['Peinture acrylique sur toile', 'Signée par l\'artiste', 'Livrée avec certificat', 'Emballage soigné'],
    popular: false,
  },
  {
    nom: 'Moyen format',
    prix: 150,
    taille: '40×50 cm',
    desc: 'La pièce maîtresse de votre intérieur',
    features: ['Peinture acrylique sur toile', 'Signée par l\'artiste', 'Livrée avec certificat', 'Emballage soigné', 'Châssis en bois inclus'],
    popular: true,
  },
  {
    nom: 'Grand format',
    prix: 280,
    taille: '60×80 cm',
    desc: 'Une œuvre d\'exception pour les grands espaces',
    features: ['Peinture acrylique sur toile', 'Signée par l\'artiste', 'Livrée avec certificat', 'Emballage soigné', 'Châssis en bois inclus', 'Livraison offerte'],
    popular: false,
  },
]

function CardsSection({ tarifs }) {
  return (
    <div className="pricing-grid">
      {tarifs.map((t, i) => (
        <motion.div key={t.nom}
          className={`pricing-card ${t.popular ? 'popular' : ''}`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}>
          {t.popular && <div className="popular-badge">Populaire</div>}
          <div className="pricing-top">
            <span className="pricing-nom">{t.nom}</span>
            {t.taille && <span className="pricing-taille">{t.taille}</span>}
            <div className="pricing-prix">
              {t.prix}<span>€</span>
            </div>
            <p className="pricing-desc">{t.desc}</p>
          </div>
          <ul className="pricing-features">
            {t.features.map(f => (
              <li key={f}>
                <span className="check">✓</span> {f}
              </li>
            ))}
          </ul>
          <a href="#contact" className="pricing-btn">
            Commander
          </a>
        </motion.div>
      ))}
    </div>
  )
}

export default function Pricing() {
  return (
    <section id="pricing" className="pricing-section">
      <motion.div className="pricing-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}>
        <h2>Tarifs</h2>
        <p>Des œuvres originales, des prix clairs</p>
      </motion.div>

      <div className="pricing-block">
        <h3 className="pricing-block-title">🎨 Peintures sur toile</h3>
        <p className="pricing-block-sub">Une idée de sujet ou de format ? <a href="#contact">Parlons de votre commande</a></p>
        <CardsSection tarifs={tarifsPeinture} />
      </div>
    </section>
  )
}