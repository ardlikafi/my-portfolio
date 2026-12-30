import { useEffect, useRef, useState } from 'react'
import { prints, contributions, signature } from './Prints'
import './gallery.css'

const projects = [
  {
    n:'01', title:'Calm Trading', meta:'Client website',
    body:'A stock investing community website with live market updates, member stories and LCC Mentorship.',
    detail:'The market view refreshes every 60 seconds. The carousel holds 12 member testimonials. The community reports a 97.38% win rate for 2025–2026.',
    url:'https://web-masjo.vercel.app/'
  },
  {
    n:'02', title:'King Ardli Room', meta:'Personal workspace',
    body:'A workspace I built to track opportunities, keep notes and plan my day.',
    detail:'Opportunities, K-Conk notes and the daily planner share a workspace with real-time updates through Supabase.',
    url:'https://self-management-website.vercel.app/'
  },
  {
    n:'03', title:'StressSight', meta:'Mobile research app',
    body:'My final-year project explores contactless stress estimation using a phone camera.',
    detail:'The Flutter app combines pulse signals from rPPG using CHROM with blink measurements from Eye Aspect Ratio. The estimates are for research, not medical diagnosis.'
  }
]

const phases = [
 ['Discover','What should someone be able to do on their first visit? For Calm Trading, that means finding the market view and understanding the mentorship offer.','Research / scope'],
 ['Design','I sketch the first screen and the next action together. For a camera scan, positioning the face comes before reading the results.','Layout / interaction'],
 ['Build','I connect each view to its data. In King Ardli Room, Supabase keeps the workspace in sync as records change.','Frontend / integration'],
 ['Refine','I check narrow screens, keyboard navigation and missing data. A blank scan history needs a clear way to start.','Testing / accessibility']
]
const experience=[['01','Facilitator','Google Skills Arcade','2026','#1 Facilitator'],['02','Software Engineering Intern','MM Galleri','2026',''],['03','Facilitator','Google Cloud Arcade','2025',''],['04','Digital Content & Web Support','UNESA','2024',''],['05','Moderator Assistant','ICASVI','2024','']]
export default function App(){
 const [selected,setSelected]=useState(null)
 useEffect(()=>{
   const screens = [...document.querySelectorAll('main > section')]
   const watch = new IntersectionObserver(entries=>{
     for(const entry of entries) if(entry.isIntersecting){
       entry.target.classList.add('seen')
       watch.unobserve(entry.target)
     }
   })
   document.querySelectorAll('[data-enter]').forEach(node=>watch.observe(node))
   const current = () => {
     const active = screens.filter(s=>s.getBoundingClientRect().top <= innerHeight*.38).pop()
     document.querySelectorAll('#links a').forEach(link=>{
       if(link.hash === '#'+active?.id) link.setAttribute('aria-current','location')
       else link.removeAttribute('aria-current')
     })
   }
   current()
   window.addEventListener('scroll',current,{passive:true})
   return ()=>{watch.disconnect();window.removeEventListener('scroll',current)}
 },[])
 const ref = useRef(null)
 const dismiss = () => setSelected(null)
 useEffect(() => {
   if (!selected) return
   const node = ref.current
   node.showModal()
   return () => node.close()
 }, [selected])
 const [menu, setMenu] = useState(false)
 const menuButton = useRef(null)
 return <main>
 <nav className="mast" aria-label="Main" onKeyDown={e=>{
   if(e.key==='Escape'){setMenu(false);menuButton.current.focus()}
 }} onClick={e=>{if(e.target.closest('a'))setMenu(false)}}>
  <a className="logo" href="#top" aria-label="Ardli Kafi Murobby">AKM<span>.</span></a>
  <button ref={menuButton} aria-expanded={menu} aria-controls="links" onClick={()=>setMenu(!menu)}>{menu?'Close ×':'Menu ☰'}</button>
  <div id="links" className={menu?'visible':''}>
   <a href="#works">Work <sup>03</sup></a>
   <a href="#process">Process</a><a href="#about">About</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
  </div>
  <p><i className="dot"/> Available for freelance <span>Surabaya, ID</span></p>
 </nav>
 <section id="top" className="entrance">
   <div className="intro">
     <p className="eyebrow"><span/>FRONTEND &amp; UI ENGINEER</p>
     <h1><span>Ardli</span> <span>Kafi</span> <span>Murobby</span></h1>
     <p className="bio">I build interfaces for the web and mobile, from a stock investing community to a camera-based research app.</p>
     <p className="place">Based in Surabaya, Indonesia.</p>
     <div className="actions"><a href="#works">View selected work <span>→</span></a><a href="#about">About me</a></div>
   </div>
   <div className="hall" role="group" aria-label="Selected projects">
     <img src="/exhibition.webp" alt="" width="1536" height="1024" />
     {projects.map(p=><button data-enter key={p.n} aria-haspopup="dialog" onClick={()=>setSelected(p)}>
       <span><small>{p.n}</small><b>{p.title}</b><em>{p.meta}</em></span>
     </button>)}
   </div>
 </section>
 <section id="works" className="roomWall">
  <header data-enter><small>01&ensp;/&ensp;Project gallery</small>
   <h2><span>Selected</span> <span>Works</span></h2>
   <p>Three interfaces, from a stock investing community to my final-year research.</p>
  </header>
  <div className="pieces">
   {projects.map((p,i)=><button data-enter key={p.n} aria-haspopup="dialog" onClick={()=>setSelected(p)}>
    <span className="mount">{prints[i]}</span>
    <span className="caption"><small>{p.n}&ensp;/&ensp;{p.meta}</small><strong>{p.title} <i aria-hidden="true">↗</i></strong>{p.body}</span>
   </button>)}
  </div>
  <div className="research"><small>Additional study</small><strong>Predictive Lead Scoring</strong><span>ROC AUC&ensp;0.7817</span></div>
 </section>
 <section id="process" className="roomWall">
  <header data-enter><small>02&ensp;/&ensp;Process</small>
    <h2><span>How I</span> <span>Work</span></h2>
    <p>Four decisions behind the screens in this collection.</p>
  </header>
  <div className="steps">{phases.map(([title,body,label],i)=>
   <article data-enter key={title}><small>Phase&ensp;/&ensp;0{i+1}</small><em>0{i+1}</em><h3>{title}</h3><p>{body}</p><small>{label}</small></article>)}</div>
  <div className="practice"><small>Tools &amp; disciplines</small>{['React','Flutter','UI Design','Motion'].map(t=><strong key={t}>{t}</strong>)}</div>
 </section>
 <section id="about" className="roomWall">
  <header data-enter><small>03&ensp;/&ensp;About</small><h2><span>Behind</span> <span><em>the</em> Work</span></h2></header>
  <div className="profile" data-enter>
   <div><h3>Ardli Kafi<br/>Murobby</h3><p>Frontend &amp; UI Engineer<br/>Surabaya, Indonesia</p><a href="#contact">Get in touch&ensp;↗</a></div>
   <figure><div className="mount">{signature()}</div><figcaption>AKM&ensp;/&ensp;Personal monogram</figcaption></figure>
   <div><p>I move between client work, tools I use every day and mobile research. Each one changes how I think about the next screen.</p>
   <p>On Calm Trading, market information changes every minute. In StressSight, the user needs to hold still while the camera collects a signal. In both cases, I want people to know what’s happening and when to act.</p>
   <a href="#experience">Explore my experience&ensp;↓</a></div>
  </div>
 </section>
 <section id="experience" className="roomWall">
  <header data-enter><small>04&ensp;/&ensp;Roles &amp; contributions</small><h2><span>Experience</span></h2></header>
  <div className="roles">
   {experience.map(([n,t,o,y],i)=><figure data-enter key={o}>
    <div className="print"><small>Nº {n} <time>{y}</time></small><svg aria-hidden="true" viewBox="0 0 240 240">{contributions[i]}</svg><strong>{o}</strong></div>
    <figcaption>{t}</figcaption>
   </figure>)}
  </div>
 </section>
 <section id="contact" className="roomWall">
  <header data-enter><small>05&ensp;/&ensp;Contact</small><h2><span>Let’s Work</span> <span><em>Together</em></span></h2></header>
  <div className="closeout" data-enter>
   <div><h3>Ardli Kafi Murobby</h3><p>Have a web or mobile project in mind? Send me a message on LinkedIn with your scope and timeline.</p></div>
   <div className="pass">
    <div><small>Exhibition ticket&ensp;/&ensp;Admit one</small>
    <a href="https://www.linkedin.com/in/ardli-kafi-murobby-a89a8a19b" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
    <a href="https://github.com/ardlikafi" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
    <small>Frontend &amp; UI Engineer</small></div>
    <aside aria-hidden="true">AKM<div/>01</aside>
   </div>
  </div>
  <footer><span>© 2026 Ardli Kafi Murobby</span><span>Surabaya, Indonesia</span><a href="#top">Back to top&ensp;↑</a></footer>
 </section>
 {selected && <dialog className="exhibit" ref={ref} aria-labelledby="exhibit-name"
    onCancel={dismiss} onClick={e => {if(e.target === ref.current) dismiss()}}>
    <div>
      <button autoFocus onClick={dismiss}>Close ×</button>
      <small>{selected.n} / {selected.meta}</small>
      <h2 id="exhibit-name">{selected.title}</h2>
      <div className="detailArt">{prints[projects.indexOf(selected)]}</div>
      <p>{selected.body}</p><p>{selected.detail}</p>
      {selected.url && <a href={selected.url} target="_blank" rel="noreferrer">Visit live website ↗</a>}
    </div>
  </dialog>}
 </main>
}
