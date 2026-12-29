import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowRight, AudioLines, Languages, Laptop, Smartphone, Headphones, ShoppingBag, X, Github } from 'lucide-react'
import { projects } from '../data/portfolio'

const wave = [12,20,34,17,44,29,13,31,48,18,28,39,15,9,26,36,18,43,26,11,29,15,22,38,14,25,8,30,18,9]

function ProjectArtwork({ id }) {
  if (id === 'multidub') return (
    <div className="project-art dub-art" aria-label="Illustrative dubbing workflow">
      <div className="mock-top"><span><AudioLines size={15}/> MultiDub Studio</span><span className="mock-pills"><i/><i/><i/></span></div>
      <div className="dub-body">
        <div className="dub-audio"><div><span>Source audio</span><b>EN</b></div><div className="waveform">{wave.map((height,i)=><i key={i} style={{height:height+'px'}}/>)}</div></div>
        <div className="dub-translate"><Languages size={19}/><ArrowRight size={16}/></div>
        <div className="dub-audio translated"><div><span>Target audio</span><b>TE</b></div><div className="waveform">{wave.slice().reverse().map((height,i)=><i key={i} style={{height:height+'px'}}/>)}</div></div>
      </div>
      <div className="mock-footer"><span><span className="status-dot"/> Translation workflow</span><span>Concept preview</span></div>
    </div>
  )
  if (id === 'shopsphere') return (
    <div className="project-art shop-art" aria-label="Illustrative storefront layout">
      <div className="mock-top"><span><ShoppingBag size={15}/> ShopSphere</span><span className="mock-search">Find products</span></div>
      <div className="shop-items">{[[Laptop,'Laptops'],[Smartphone,'Mobiles'],[Headphones,'Audio']].map(([Icon,label])=><div className="shop-item" key={label}><div><Icon size={31} strokeWidth={1.25}/></div><strong>{label}</strong><i/></div>)}</div>
      <div className="mock-footer"><span>Product catalog</span><span>Concept preview</span></div>
    </div>
  )
  return (
    <div className="project-art type-art" aria-label="Illustrative typing test layout">
      <div className="mock-top"><span>typing.test</span><span>00:30</span></div>
      <div className="typing-text"><span>the best way</span> <b>to</b><i/> improve is<br/> to practice every day.</div>
      <div className="typing-labels"><span>Words per minute</span><span>Accuracy</span><span>Time remaining</span></div>
      <div className="mock-footer"><span>Timed challenge</span><span>Concept preview</span></div>
    </div>
  )
}
function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null)
  useEffect(() => {
    const previous = document.activeElement
    const dialog = dialogRef.current
    dialog.showModal()
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = original; previous?.focus() }
  }, [])
  return <dialog ref={dialogRef} className="project-dialog" onCancel={e=>{e.preventDefault(); onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}} aria-labelledby="dialog-title">
    <div className="dialog-inner">
      <button className="icon-button dialog-close" aria-label="Close project details" onClick={onClose} autoFocus><X size={22}/></button>
      <p className="eyebrow">{project.type} · {project.status}</p>
      <h2 id="dialog-title">{project.name}</h2>
      <p>{project.details}</p>
      <h3>{project.id==='multidub'?'Planned features':'Project features'}</h3>
      <ul>{project.features.map(feature=><li key={feature}>{feature}</li>)}</ul>
      <div className="tags">{project.stack.map(skill=><span key={skill}>{skill}</span>)}</div>
      {(project.github || project.demo) && <div className="dialog-actions">{project.github && <a className="button outline" href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> Source code</a>}{project.demo && <a className="button primary" href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}</div>}
    </div>
  </dialog>
}
export default function Projects() {
  const [selected, setSelected] = useState(null)
  return <section id="work" className="section-shell content-section">
    <div className="section-heading"><div><p className="eyebrow accent">SELECTED WORK</p><h2>Built to solve<br className="mobile-break"/> problems<span>.</span></h2></div><p>A selection of my development projects, experiments and ongoing work.</p></div>
    <div className="project-grid">
      {projects.map((p,index)=><motion.article initial={{opacity:1,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.15}} transition={{delay:index*0.06}} key={p.id} className={'project-card '+(index===0?'featured':'')}>
        <ProjectArtwork id={p.id}/>
        <div className="project-info">
          <div className="project-meta"><span>{p.type}</span><span className={index===0?'project-status ongoing':'project-status'}>{p.status}</span></div>
          <h3>{p.name}</h3>
          {index===0 && <h4>{p.headline}</h4>}
          <p>{p.description}</p>
          <div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div>
          <button className="project-link" onClick={()=>setSelected(p)}>Project details <ArrowUpRight size={17}/></button>
        </div>
      </motion.article>)}
    </div>
    {selected && <ProjectDialog project={selected} onClose={()=>setSelected(null)}/>}
  </section>
}
