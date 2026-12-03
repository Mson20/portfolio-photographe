export default function Footer() {
  return (
    <footer className="footer">
      <span className="nav__logo">Arts <em>by</em> Saam</span>
      <a href="https://www.instagram.com/saam.art5/" target="_blank" rel="noreferrer">@saam.art5</a>
      <span>© {new Date().getFullYear()} Saam — Toutes les œuvres sont la propriété de l’artiste</span>
    </footer>
  )
}
