import { useState, useEffect } from 'react'

const liens = [
  { label: 'Œuvres', href: '#oeuvres' },
  { label: 'L’artiste', href: '#artiste' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled || open ? 'nav--solid' : ''}`}>
      <div className="nav__inner">
        <a href="#top" className="nav__logo">Arts <em>by</em> Saam</a>

        <nav className="nav__links">
          {liens.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
          <a href="https://www.instagram.com/saam.art5/" target="_blank" rel="noreferrer" className="nav__insta">Instagram ↗</a>
        </nav>

        <button className={`nav__burger ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu">
          <span /><span />
        </button>
      </div>

      {open && (
        <nav className="nav__mobile">
          {liens.map(l => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
          <a href="https://www.instagram.com/saam.art5/" target="_blank" rel="noreferrer">Instagram ↗</a>
        </nav>
      )}
    </header>
  )
}
