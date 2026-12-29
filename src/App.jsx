import { useState, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import { About, Skills, Credentials } from './components/Details'
import Contact from './components/Contact'

function initialTheme() {
  try { return localStorage.getItem('revanth-theme') === 'light' ? 'light' : 'dark' } catch { return 'dark' }
}
export default function App() {
  const [theme, setTheme] = useState(initialTheme)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('revanth-theme', theme) } catch {}
  }, [theme])
  return <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar theme={theme} toggleTheme={()=>setTheme(t=>t==='dark'?'light':'dark')}/>
    <main id="main"><Hero/><Projects/><About/><Skills/><Credentials/><Contact/></main>
  </MotionConfig>
}
