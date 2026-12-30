import { useEffect, useRef, useState } from 'react'
import './gallery.css'

const projects = [
  {
    n:'01', title:'Calm Trading', meta:'Client website',
    body:'A stock investing community website with live market updates, member stories and LCC Mentorship.',
    detail:'The market view refreshes every 60 seconds. Visitors can browse 12 member testimonials without leaving the page.',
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

const rooms=[['01','Discover','I listen, research and define the problem. Understanding users, context and goals before any pixels.','RESEARCH / STRATEGY'],['02','Design','Concepts become structure. Wireframes, systems and visual direction shaped for clarity and feel.','UX / UI / SYSTEM'],['03','Build','Bringing ideas to life with clean, scalable code. Performance, responsiveness and craft in every interaction.','CODE / MOTION'],['04','Refine','Testing, polishing and iterating. Refining typography, motion and detail until it feels effortless.','TEST / POLISH / DELIVER']]
const experience=[['01','Facilitator','Google Skills Arcade','2026','#1 Facilitator'],['02','Software Engineering Intern','MM Galleri','2026',''],['03','Facilitator','Google Cloud Arcade','2025',''],['04','Digital Content & Web Support','UNESA','2024',''],['05','Moderator Assistant','ICASVI','2024','']]
export default function App(){
 const [selected,setSelected]=useState(null)
 useEffect(()=>{const io=new IntersectionObserver(es=>es.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('in'),i*90);io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));return()=>io.disconnect()},[])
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
   <a href="#works">Work <sup>03</sup></a><a href="#about">About</a>
   <a href="#process">Process</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
  </div>
  <p><i className="dot"/> Available for freelance <span>Surabaya, ID</span></p>
 </nav>
 <section id="top" className="entrance">
   <div className="intro">
     <p className="eyebrow"><span/>FRONTEND &amp; UI ENGINEER</p>
     <h1>Ardli<br/>Kafi<br/>Murobby</h1>
     <p className="bio">I build interfaces for the web and mobile, from a stock investing community to a camera-based research app.</p>
     <p className="place">Based in Surabaya, Indonesia.</p>
     <div className="actions"><a href="#works">View selected work <span>→</span></a><a href="#about">About me</a></div>
   </div>
   <div className="hall" role="group" aria-label="Selected projects">
     <img src="/exhibition.webp" alt="" width="1536" height="1024" />
     {projects.map(p=><button key={p.n} aria-haspopup="dialog" onClick={()=>setSelected(p)}>
       <span><small>{p.n}</small><b>{p.title}</b><em>{p.meta}</em></span>
     </button>)}
   </div>
 </section>
 <section id="works" className="wallSection">
  <div className="sectionHead"><h2>Selected<br/>Works</h2></div>
  <div className="catalog">{projects.map(p=><button key={p.n} onClick={()=>setSelected(p)}>
    <small>{p.n}</small><strong>{p.title}</strong><span>{p.body}</span><b aria-hidden="true">↗</b>
  </button>)}</div>
 </section>
 <section id="process" className="wallSection"><div className="track four"><i/><i/><i/><i/></div><p className="smallCaps">PORTFOLIO — 2026</p><div className="sectionHead"><h2 className="reveal">How I<br/>Work</h2><p>A considered process, treated like an exhibition — each stage room by room, from first question to final detail.</p></div>
  <div className="roomGrid">{rooms.map(([n,t,b,f])=><article key={t} className="room reveal"><header><span>EXHIBITION ROOM</span><span>{n}</span></header><strong>{n}</strong><h3>{t}</h3><div className="miniLine"/><p>{b}</p><footer>{f}</footer></article>)}</div>
  <div className="skills"><div><h3>SELECTED<br/>CAPABILITIES</h3><p>Tools and disciplines I work with across products, interfaces and experiences.</p></div>{[['01','React','Component-driven interfaces, state and product logic.'],['02','Flutter','Cross-platform apps with native feel and performance.'],['03','UI Design','Visual systems, typography and accessible layouts.'],['04','Motion','Interaction, transitions and micro-detail that guide attention.']].map(([n,t,b])=><div key={t}><span>{n}</span><h3>{t}</h3><p>{b}</p></div>)}<p className="italic">Always learning,<br/>always building.</p></div><div className="floor"/></section>
 <section id="about" className="wallSection"><p className="smallCaps">ARDLI KAFI MUROBBY · PORTFOLIO — 2026</p><h2 className="aboutTitle reveal">About<br/><em>the</em> Artist</h2><div className="redLine short"/>
  <div className="aboutGrid"><div><h3>Ardli Kafi<br/>Murobby</h3><p><strong>Frontend & UI Engineer</strong><br/><span className="smallCaps">SURABAYA, INDONESIA</span></p><p>I design and build frontend experiences that feel calm, precise and human. Focused on clean architecture, thoughtful interaction and interfaces that serve people first.</p><dl><div><dt>FOCUS</dt><dd>Frontend / UI Engineering<br/>Design Systems<br/>Web Experience</dd></div><div><dt>CURRENTLY</dt><dd>Open to collaborations ↗</dd></div><div><dt>LOCATION</dt><dd>Surabaya, Indonesia</dd></div></dl></div>
  <figure className="portrait reveal"><div className="silhouette"/><figcaption><span>Fig. 01</span><span>Ardli Kafi Murobby<br/>Frontend & UI Engineer</span><span>120 × 150 cm</span></figcaption></figure>
  <div className="timeline"><header><span>TIMELINE</span><span>SELECTED EXPERIENCE</span></header>{[['01','Calm Trading','Client website','Frontend and UI for an investment community.','2026'],['02','Pijak','Facilitator','Facilitating learning sessions and community workshops.','2026'],['03','Google Skills Arcade','Facilitator #1','Mentoring learners across Indonesia in cloud fundamentals.','2026'],['04','AWS AI Practitioner','Certification','Foundational AI and cloud knowledge.','2026']].map(([n,t,r,b,y])=><article key={t}><span>{n}</span><div><h3>{t}</h3><strong>{r}</strong><p>{b}</p></div><em>{y}</em></article>)}</div></div></section>
 <section id="experience" className="wallSection"><div className="track four"><i/><i/><i/><i/></div><p className="eyebrow"><span/>02 — PORTFOLIO</p><h2 className="reveal">Experience</h2><div className="redLine short"/><p className="expIntro">Selected roles, community and contributions — exhibited as a collection.<br/><br/>2024 — 2026 / 05 EXHIBITS</p>
  <div className="expGrid">{experience.map(([n,t,o,y,badge],i)=><article key={t+o} className={`expCard reveal ${i===0?'featured':''}`}><div className="expArt"><header><span>N° {n}</span><span>{y}</span></header>{i===0?<><p className="google">Google<br/><strong>Skills Arcade</strong></p><h3>Facilitator</h3><div className="trophy">🏆<span>#1<br/>FACILITATOR</span></div><footer>PEER LEARNING · COMMUNITY FACILITATION · MENTORING</footer></>:<><div className="expSymbol">{i===1?'</>':i===2?'☁':i===3?'▶':'◉'}</div><h3>{t}</h3><p>{o}</p></>}</div><p className="expLabel"><strong>{badge} {t}</strong><br/>{o}<span>EXHIBIT {n} / 05</span></p></article>)}</div><div className="floor"/></section>
 <section id="contact" className="contact"><p className="smallCaps">— VISIT THE EXHIBITION · CONTACT · HALL 03 · OPEN FOR COLLABORATION</p><div className="contactGrid"><div><h2 className="reveal">Let’s Work<br/><em>Together</em></h2><div className="redLine short"/><h3>ARDLI KAFI MUROBBY</h3><p>Frontend & UI Engineer</p><p className="available"><i className="dot"/> AVAILABLE FOR FREELANCE & FULL-TIME<br/><small>Based in Indonesia — Working Worldwide</small></p></div>
  <div className="ticket reveal"><div className="ticketMain"><header><span>MUSEUM OF<br/>DIGITAL CRAFT</span><strong>ADMIT<br/>ONE</strong></header><a href="https://www.linkedin.com/in/ardli-kafi-murobby-a89a8a19b"><span>in</span><div><small>LINKEDIN</small>Ardli Kafi Murobby</div><b>↗</b></a><a href="https://github.com/ardlikafi"><span>◉</span><div><small>GITHUB</small>github.com/ardlikafi</div><b>↗</b></a><footer>FRONTEND & UI ENGINEER · INDONESIA — REMOTE</footer></div><aside><small>CONTACT</small><h3>TICKET</h3><p>No.<br/>AKM—2026</p><p>HALL 03<br/>ROW A / SEAT 01</p><div className="barcode"/><p>PLEASE KEEP<br/>THIS TICKET</p></aside></div></div>
  <footer className="siteFooter"><span>© 2026 Ardli Kafi Murobby</span><span>Portfolio · Projects · Experience · Contact</span><span>Surabaya, ID</span><a href="#top">BACK TO TOP ↑</a></footer></section>
 {selected && <dialog className="exhibit" ref={ref} aria-labelledby="exhibit-name"
    onCancel={dismiss} onClick={e => {if(e.target === ref.current) dismiss()}}>
    <div>
      <button autoFocus onClick={dismiss}>Close ×</button>
      <small>{selected.n} / {selected.meta}</small>
      <h2 id="exhibit-name">{selected.title}</h2>
      <p>{selected.body}</p><p>{selected.detail}</p>
      {selected.url && <a href={selected.url} target="_blank" rel="noreferrer">Visit live website ↗</a>}
    </div>
  </dialog>}
 </main>
}
