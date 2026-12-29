import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, Terminal, Download } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Hero() {
  return (
    <section id="home" className="hero section-shell">
      <motion.div className="hero-content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <p className="eyebrow"><span className="status-dot" /> COMPUTER SCIENCE · 2027</p>
        <p className="hero-intro">Hello, I’m</p>
        <h1>Nimmaluri<br/><span>Revanth<span className="hero-period">.</span></span></h1>
        <h2>{profile.role}</h2>
        <p className="hero-description">{profile.intro}</p>
        <div className="hero-actions">
          <a className="button primary" href="#work">Explore my work <ArrowDownRight size={20}/></a>
          {profile.resume ? <a className="button outline" href={profile.resume} download>Download resume <Download size={18}/></a> : <a className="button outline" href="#about">More about me <ArrowUpRight size={18}/></a>}
        </div>
        <div className="hero-social">
          <span><MapPin size={15}/>{profile.location}</span>
          <div className="social-links">
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>}
            <a href={'mailto:' + profile.email} aria-label="Send an email"><Mail size={18}/></a>
          </div>
        </div>
      </motion.div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75, delay: 0.12 }}>
        <div className="portrait-card">
          <div className="portrait-top"><span><Terminal size={15}/> developer.profile</span><span className="portrait-code">[ CSE ]</span></div>
          <div className="portrait-grid">
            <div className="orbital orbit-one"/><div className="orbital orbit-two"/>
            {profile.photo ? <img src={profile.photo} alt={profile.name} className="profile-photo" /> : <span className="monogram" aria-label="NR initials">NR<span>.</span></span>}
            <span className="orbit-dot"/>
          </div>
          <div className="portrait-bottom"><span>{profile.name}</span><span>INDIA / 2027</span></div>
        </div>
        <div className="focus-card">
          <div><span className="status-dot"/> CURRENT FOCUS</div>
          <strong>MultiDub Studio</strong>
          <span>AI-powered multilingual video dubbing</span>
        </div>
      </motion.div>
    </section>
  )
}
