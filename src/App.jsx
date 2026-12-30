import { useEffect, useRef, useState } from 'react'
import { prints, contributions, signature } from './Prints'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { FaReact } from 'react-icons/fa'
import { SiFlutter } from 'react-icons/si'
import { FiPenTool, FiPlay, FiSearch, FiCode, FiRefreshCw } from 'react-icons/fi'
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
const phaseIcons=[FiSearch,FiPenTool,FiCode,FiRefreshCw]
const tools=[['React',FaReact,'#149eca'],['Flutter',SiFlutter,'#02569b'],['UI Design',FiPenTool,'#cd2119'],['Motion',FiPlay,'#594e44']]
const experience=[['01','Facilitator','Google Skills Arcade','2026','#1 Facilitator'],['02','Software Engineering Intern','MM Galleri','2026',''],['03','Facilitator','Google Cloud Arcade','2025',''],['04','Digital Content & Web Support','UNESA','2024',''],['05','Moderator Assistant','ICASVI','2024','']]
export default function App(){
 const [selected,setSelected]=useState(null)
 useEffect(()=>{
   const screens = [...document.querySelectorAll('main > section')]
   const current = () => {
     const active = screens.filter(s=>s.getBoundingClientRect().top <= innerHeight*.38).pop()
     document.querySelectorAll('#links a').forEach(link=>{
       if(link.hash === '#'+active?.id) link.setAttribute('aria-current','location')
       else link.removeAttribute('aria-current')
     })
   }
   current()
   window.addEventListener('scroll',current,{passive:true})
   const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
   if(reduced) return ()=>window.removeEventListener('scroll',current)
   gsap.registerPlugin(ScrollTrigger)
   const lenis = new Lenis({ duration:1.15, smoothWheel:true })
   lenis.on('scroll', ScrollTrigger.update)
   const tick = time => lenis.raf(time*1000)
   gsap.ticker.add(tick)
   gsap.ticker.lagSmoothing(0)
   const anchors = [...document.querySelectorAll('a[href^="#"]')]
   const onAnchor = e => {
     const id = e.currentTarget.getAttribute('href')
     const target = id === '#top' ? 0 : document.querySelector(id)
     if(target !== null && target !== undefined){ e.preventDefault(); lenis.scrollTo(target,{offset:id==='#top'?0:-58}) }
   }
   anchors.forEach(a=>a.addEventListener('click',onAnchor))
   const mm = gsap.matchMedia()
   const ctx = gsap.context(()=>{
     const mobile = matchMedia('(max-width: 760px)').matches
     const depth = mobile ? .35 : 1
     // Hero entrance: headline by line, gallery settles like a room
     gsap.timeline({defaults:{ease:'power3.out'}})
       .from('.intro .eyebrow',{y:18,autoAlpha:0,duration:.7})
       .from('.intro .eyebrow span',{scaleX:0,transformOrigin:'left center',duration:.7},'<')
       .from('h1 span',{yPercent:115,duration:1,stagger:.12},'-=.35')
       .from('.bio,.place,.actions a',{y:24,autoAlpha:0,duration:.8,stagger:.09},'-=.55')
       .from('.hall img',{y:46*depth,scale:1.035,autoAlpha:0,duration:1.25},'-=.9')
       .from('.hall button > span',{y:26,autoAlpha:0,duration:.8,stagger:.12},'-=.65')
     // Hero parallax: artwork, captions and intro at different depths
     gsap.to('.hall img',{yPercent:7*depth,ease:'none',scrollTrigger:{trigger:'.entrance',start:'top top',end:'bottom top',scrub:true}})
     gsap.to('.hall button > span',{y:-34*depth,ease:'none',scrollTrigger:{trigger:'.entrance',start:'top top',end:'bottom top',scrub:true}})
     gsap.to('.intro',{y:-52*depth,ease:'none',scrollTrigger:{trigger:'.entrance',start:'top top',end:'bottom top',scrub:true}})
     gsap.to('.entrance',{ '--bench-y': `${-26*depth}px`,ease:'none',scrollTrigger:{trigger:'.entrance',start:'top top',end:'bottom top',scrub:true}})
     // Section headers: red rule draws, title lines rise
     document.querySelectorAll('.roomWall header').forEach(header=>{
       gsap.timeline({scrollTrigger:{trigger:header,start:'top 82%'}})
         .from(header.querySelector('small'),{x:-24,autoAlpha:0,duration:.6,ease:'power2.out'})
         .fromTo(header,{'--rule':0},{'--rule':1,duration:.8,ease:'power2.out'},'<')
         .from(header.querySelectorAll('h2 span'),{yPercent:112,duration:.95,stagger:.1,ease:'power3.out'},'-=.45')
         .from(header.querySelector('p'),{y:22,autoAlpha:0,duration:.7,ease:'power2.out'},'-=.5')
     })
     // Works: frames develop with clip + inner scale, captions follow
     document.querySelectorAll('.pieces button').forEach((piece,i)=>{
       gsap.timeline({scrollTrigger:{trigger:piece,start:'top 86%'}})
         .from(piece.querySelector('.mount'),{clipPath:'inset(0 0 100% 0)',y:24,duration:1,delay:i*.1,ease:'power3.out',clearProps:'clipPath,transform'})
         .from(piece.querySelector('.mount svg'),{scale:1.05,duration:1.1,ease:'power2.out',clearProps:'transform'},'<')
         .from(piece.querySelector('.caption'),{autoAlpha:0,duration:.7,ease:'power2.out',clearProps:'transform'},'-=.55')
     })
     gsap.from('.research',{y:26,autoAlpha:0,duration:.8,ease:'power2.out',scrollTrigger:{trigger:'.research',start:'top 92%'}})
     // Process rooms rise in sequence, numbers drift
     gsap.fromTo('.steps article',{y:44,autoAlpha:0},{y:0,autoAlpha:1,duration:.95,stagger:.13,ease:'power3.out',clearProps:'transform,opacity,visibility',immediateRender:false,scrollTrigger:{trigger:'.steps',start:'top 88%',once:true}})
     gsap.fromTo('.steps .phaseIcon',{scale:.6,rotate:-10,autoAlpha:0},{scale:1,rotate:0,autoAlpha:1,duration:.7,stagger:.13,ease:'back.out(1.8)',clearProps:'transform,opacity,visibility',immediateRender:false,scrollTrigger:{trigger:'.steps',start:'top 88%',once:true}})
     gsap.fromTo('.steps .phaseRule',{scaleX:0},{scaleX:1,duration:.9,stagger:.13,ease:'power3.out',transformOrigin:'left center',immediateRender:false,scrollTrigger:{trigger:'.steps',start:'top 84%',once:true}})
     gsap.to('.steps em',{y:-16*depth,ease:'none',scrollTrigger:{trigger:'.steps',start:'top bottom',end:'bottom top',scrub:true}})
     // Tools strip: logos enter staggered, strip drifts gently on scroll
     gsap.fromTo('.practice .tool',{y:24,autoAlpha:0},{y:0,autoAlpha:1,duration:.8,stagger:.1,ease:'power3.out',clearProps:'transform,opacity,visibility',immediateRender:false,scrollTrigger:{trigger:'.practice',start:'top 96%',once:true}})
     gsap.fromTo('.practice .tool svg',{x:mobile?0:6},{x:mobile?0:-6,ease:'none',scrollTrigger:{trigger:'.practice',start:'top bottom',end:'bottom top',scrub:true}})
     // About columns arrive from different sides, portrait develops
     gsap.from('.profile > div:first-child',{x:-44*depth,autoAlpha:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.profile',start:'top 82%'}})
     gsap.from('.profile figure .mount',{clipPath:'inset(100% 0 0 0)',duration:1.05,ease:'power3.out',scrollTrigger:{trigger:'.profile',start:'top 82%'}})
     gsap.from('.profile > div:last-child',{x:44*depth,autoAlpha:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.profile',start:'top 82%'}})
     // Experience prints settle like frames being hung
     document.querySelectorAll('.roles figure').forEach((fig,i)=>{
       gsap.timeline({scrollTrigger:{trigger:fig,start:'top 90%'}})
         .from(fig.querySelector('.print'),{y:34,autoAlpha:0,duration:.95,delay:(i%3)*.1,ease:'power3.out',clearProps:'transform'})
         .from(fig.querySelector('.print small'),{autoAlpha:0,duration:.55,ease:'power2.out'},'-=.55')
         .from(fig.querySelector('.print strong'),{autoAlpha:0,duration:.6,ease:'power2.out'},'-=.4')
         .from(fig.querySelector('figcaption'),{autoAlpha:0,duration:.55,ease:'power2.out',clearProps:'transform'},'-=.35')
       gsap.to(fig.querySelector('.print svg'),{y:-6*depth,ease:'none',scrollTrigger:{trigger:fig,start:'top bottom',end:'bottom top',scrub:true}})
     })
     gsap.from('.roleBadge',{scale:.85,autoAlpha:0,clearProps:'transform',duration:.65,ease:'back.out(2)',scrollTrigger:{trigger:'.roles',start:'top 78%'}})
     // Contact ticket is issued from the right with a soft rotation
     gsap.from('.closeout > div:first-child',{y:36,autoAlpha:0,duration:.85,ease:'power3.out',scrollTrigger:{trigger:'.closeout',start:'top 84%'}})
     gsap.from('.pass',{x:90*depth,rotate:4,autoAlpha:0,duration:1.05,ease:'power3.out',scrollTrigger:{trigger:'.closeout',start:'top 84%'}})
     // Magnetic primary links on precise pointers only
     if(matchMedia('(pointer:fine)').matches){
       document.querySelectorAll('.actions a,.pass a').forEach(link=>{
         const xTo=gsap.quickTo(link,'x',{duration:.35,ease:'power3'}), yTo=gsap.quickTo(link,'y',{duration:.35,ease:'power3'})
         link.addEventListener('pointermove',e=>{const r=link.getBoundingClientRect();xTo((e.clientX-r.left-r.width/2)*.16);yTo((e.clientY-r.top-r.height/2)*.22)})
         link.addEventListener('pointerleave',()=>{xTo(0);yTo(0)})
       })
     }
   })
   return ()=>{
     anchors.forEach(a=>a.removeEventListener('click',onAnchor))
     ctx.revert(); mm.revert()
     gsap.ticker.remove(tick); lenis.destroy()
     window.removeEventListener('scroll',current)
   }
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
    <span className="caption"><small>{p.n}&ensp;/&ensp;{p.meta}</small><strong><span>{p.title}</span><i aria-hidden="true">↗</i></strong><span className="captionBody">{p.body}</span></span>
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
   {(()=>{const PhaseIcon=phaseIcons[i];return <article data-enter key={title}><small>Phase&ensp;/&ensp;0{i+1}</small><span className="phaseIcon"><PhaseIcon aria-hidden="true"/></span><em>0{i+1}</em><h3>{title}</h3><p>{body}</p><span className="phaseRule" aria-hidden="true"/><small>{label}</small></article>})()})}</div>
  <div className="practice"><small>Tools &amp; disciplines</small><div className="toolTrack">{tools.map(([t,Icon,color])=><strong className="tool" key={t} style={{'--tool':color}}><Icon aria-hidden="true"/><span>{t}</span></strong>)}</div></div>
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
   {experience.map(([n,t,o,y,badge],i)=><figure data-enter key={o}>
    <div className="print"><small>Nº {n} <time>{y}</time></small><svg aria-hidden="true" viewBox="0 0 240 240">{contributions[i]}</svg><strong>{o}</strong></div>
    <figcaption>{t}{badge && <span className="roleBadge">{badge}</span>}</figcaption>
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
