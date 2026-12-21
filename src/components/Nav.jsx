import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav } from '../data'
export default function Nav() {
  const [open, setOpen] = useState(false), [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40); f()
    window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f)
  }, [])
  return <header className={solid || open ? 'solid' : ''}>
    <a className="mark" href="#home">Bakersfield</a>
    <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
      {nav.map(([l, id]) => <a key={id} href={`#${id}`}>{l}</a>)}
      <a className="btn" href="#enquire">Make an Enquiry</a>
    </nav>
  </header>
}
