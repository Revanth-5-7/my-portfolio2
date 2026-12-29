import { ArrowUpRight, Award, BookOpen, Code2, Database, GraduationCap, Layout, Terminal } from 'lucide-react'
import { motion } from 'framer-motion'
import { profile, skills, education, certifications } from '../data/portfolio'

const skillIcons = { code: Code2, layout: Layout, database: Database, terminal: Terminal }
export function About() {
  return <section id="about" className="section-shell content-section about-section">
    <div className="section-heading"><div><p className="eyebrow accent">ABOUT ME</p><h2>Always learning<span>.</span></h2></div><p>Curious by nature. A developer in progress.</p></div>
    <div className="about-grid">
      <article className="surface about-main"><h3>A little about me</h3><p>I'm Revanth, a Computer Science and Engineering student at {profile.college}. I enjoy turning ideas into practical web applications and learning how software can solve everyday problems.</p><p>My current interests include full-stack development, artificial intelligence, and building useful, accessible products. I’m working on MultiDub Studio as part of my final-year team project.</p><a href="#credentials" className="project-link">My education <ArrowUpRight size={17}/></a></article>
      <div className="about-stats"><div className="surface stat"><GraduationCap size={22}/><strong>{profile.cgpa}<small> CGPA</small></strong><span>B.Tech CSE</span></div><div className="surface stat"><Code2 size={22}/><strong>Full stack</strong><span>Learning focus</span></div></div>
      <article className="surface interests"><BookOpen size={22}/><h3>Beyond code</h3><div className="tags"><span>Coding challenges</span><span>AI exploration</span><span>Cybersecurity trends</span><span>Problem solving</span></div></article>
    </div>
  </section>
}
export function Skills() {
  return <section id="skills" className="section-shell content-section">
    <div className="section-heading"><div><p className="eyebrow accent">TOOLKIT</p><h2>What I work with<span>.</span></h2></div><p>Technologies I use and continue to learn through projects.</p></div>
    <div className="skills-grid">{skills.map((skill,i)=>{const Icon=skillIcons[skill.icon];return <motion.article className="surface skill-card" key={skill.title} initial={{opacity:1,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05}}><Icon size={25}/><h3>{skill.title}</h3><div className="tags">{skill.items.map(item=><span key={item}>{item}</span>)}</div></motion.article>})}</div>
  </section>
}
export function Credentials() {
  return <section id="credentials" className="section-shell content-section">
    <div className="section-heading"><div><p className="eyebrow accent">BACKGROUND</p><h2>Learning journey<span>.</span></h2></div></div>
    <div className="credential-grid">
      <div className="surface credential-panel"><h3><GraduationCap size={21}/> Education</h3><div className="timeline">{education.map(e=><article key={e.title}><p className="timeline-year">{e.period}</p><h4>{e.title}</h4><p>{e.school}</p><span className="score">{e.score}</span></article>)}</div></div>
      <div className="surface credential-panel"><h3><Award size={21}/> Certifications</h3>{certifications.map(c=><article className="cert" key={c.name}><Award size={18}/><div><h4>{c.name}</h4><p>{c.issuer}</p></div></article>)}</div>
    </div>
  </section>
}
