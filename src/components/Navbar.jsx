import { useState, useEffect } from 'react'
import { ArrowUpRight, Menu, X, Moon, Sun } from 'lucide-react'
import { navigation, profile } from '../data/portfolio'

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id)).filter(Boolean)
    function updateActive() {
      const visible = sections.filter(section => section.getBoundingClientRect().top <= 160)
      setActive(visible.at(-1)?.id || '')
    }
    window.addEventListener('scroll', updateActive, { passive: true })
    updateActive()
    return () => window.removeEventListener('scroll', updateActive)
  }, [])
  useEffect(() => {
    const close = event => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])
  return (
    <header className="site-header">
      <div className="nav-shell">
        <a href="#home" className="brand" aria-label="Revanth home" onClick={() => setOpen(false)}>
          <span className="brand-mark">R<span>.</span></span>
          <span className="brand-name">revanth<span>.dev</span></span>
        </a>
        <button className="icon-button menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="navigation">
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="navigation" className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {navigation.map(item => <a key={item.id} className={active === item.id ? 'active' : ''} href={'#' + item.id} onClick={() => setOpen(false)}>{item.label}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="icon-button theme-toggle" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {profile.resume ? <a className="button small outline" href={profile.resume} download>Resume <ArrowUpRight size={15} /></a> : <a className="button small outline nav-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>}
        </div>
      </div>
    </header>
  )
}
