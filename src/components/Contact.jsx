import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Contact() {
  const [feedback, setFeedback] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setFeedback('Email copied!')
    } catch {
      setFeedback('Copy unavailable. Select the email address manually.')
    }
  }
  return <>
    <section id="contact" className="section-shell content-section">
      <div className="contact-panel">
        <p className="eyebrow accent">GET IN TOUCH</p>
        <h2>Let's build<br/>something <span>together.</span></h2>
        <p>I'm interested in internships, entry-level development opportunities and learning through meaningful projects.</p>
        <div className="contact-actions"><a href={'mailto:'+profile.email} className="button primary"><Mail size={18}/> Send an email <ArrowUpRight size={18}/></a><button className="button outline" onClick={copyEmail}>{feedback==='Email copied!'?<Check size={17}/>:<Copy size={17}/>} Copy email</button></div>
        <p className="contact-email">{profile.email}</p>
        <p className="feedback" role="status">{feedback}</p>
        <div className="contact-socials">{profile.github&&<a href={profile.github} target="_blank" rel="noreferrer"><Github size={20}/> GitHub</a>}{profile.linkedin&&<a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20}/> LinkedIn</a>}</div>
      </div>
    </section>
    <footer className="section-shell footer"><span>© {new Date().getFullYear()} {profile.name}</span><span>Built with React & Vite.</span><a href="#home">Back to top ↑</a></footer>
  </>
}
