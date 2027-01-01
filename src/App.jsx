import {projects} from './projects'
import { useCallback, useEffect, useRef, useState } from 'react'
import { workArt } from './WorkArt'
import { signature } from './Prints'
import { projectPhotos } from './projectPhotos'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { FaReact, FaAws } from 'react-icons/fa'
import { SiGooglecloud, SiFlutter, SiJavascript, SiTypescript, SiPython, SiScikitlearn, SiPandas, SiDart, SiSupabase, SiTailwindcss, SiVite, SiGreensock, SiThreedotjs, SiLaravel, SiPhp, SiMysql, SiGit } from 'react-icons/si'
import { FiPenTool, FiPlay, FiSearch, FiCode, FiRefreshCw, FiCpu } from 'react-icons/fi'
import './gallery.css'
import './studio.css'
import './finishing.css'
import { stackLogos, stackIcons } from './Stack'
import { FaLinkedin, FaGithub } from 'react-icons/fa'

// Keep the static gallery intact if the optional player cannot load.
function useMotionLayer(projectOpen){
 const [layer,setLayer]=useState(null)
 const [lightHero,setLightHero]=useState(false)
 useEffect(()=>{
   const media=matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)')
   const projectMedia=matchMedia('(prefers-reduced-motion: no-preference)')
   const connection=navigator.connection
   let live=true
   const heroEnabled=()=>media.matches && !connection?.saveData && !['slow-2g','2g','3g'].includes(connection?.effectiveType)
   const enabled=()=>heroEnabled() || (projectOpen && projectMedia.matches)
   const sync=()=>{
     setLightHero(heroEnabled())
     if(!enabled()){setLayer(null);return}
     import('./GalleryMotion').then(module=>{
       if(live && enabled()) setLayer(()=>module.default)
     }).catch(()=>{})
   }
   sync()
   projectMedia.addEventListener('change',sync)
   media.addEventListener('change',sync)
   connection?.addEventListener('change',sync)
   return ()=>{
     live=false
     projectMedia.removeEventListener('change',sync)
     media.removeEventListener('change',sync)
     connection?.removeEventListener('change',sync)
   }
 },[projectOpen])
 return {Motion:layer,lightHero}
}

const phases = [
 ['Discover','What should someone be able to do on their first visit? For Calm Trading, that means finding the market view and understanding the mentorship offer.','Research / scope'],
 ['Design','I sketch the first screen and the next action together. For a camera scan, positioning the face comes before reading the results.','Layout / interaction'],
 ['Build','I connect each view to its data. In King Ardli Room, Supabase keeps the workspace in sync as records change.','Frontend / integration'],
 ['Refine','I check narrow screens, keyboard navigation and missing data. A blank scan history needs a clear way to start.','Testing / accessibility']
]
const phaseIcons=[FiSearch,FiPenTool,FiCode,FiRefreshCw]
const tools=[
 ['React',FaReact,'#149eca'],['Flutter',SiFlutter,'#02569b'],['UI Design',FiPenTool,'#cd2119'],['Motion',FiPlay,'#594e44'],
 ['JavaScript',SiJavascript,'#b7a600'],['TypeScript',SiTypescript,'#3178c6'],['Python',SiPython,'#3776ab'],['Machine Learning',FiCpu,'#7c3aed'],
 ['scikit-learn',SiScikitlearn,'#f7931e'],['pandas',SiPandas,'#150458'],['Dart',SiDart,'#0175c2'],['Supabase',SiSupabase,'#3ecf8e'],
 ['Tailwind CSS',SiTailwindcss,'#06b6d4'],['Vite',SiVite,'#646cff'],['GSAP',SiGreensock,'#88ce02'],['Three.js',SiThreedotjs,'#111111'],
 ['Laravel',SiLaravel,'#ff2d20'],['PHP',SiPhp,'#777bb4'],['MySQL',SiMysql,'#4479a1'],['Git',SiGit,'#f05032'],
 ['Google Cloud',SiGooglecloud,'#4285f4'],['AWS',FaAws,'#ff9900']
]
const experience=[
 {n:'01',role:'Facilitator',org:'Google Skills Arcade',year:'2026',badge:'#1 Facilitator',period:'Jul–Sep 2026',place:'Remote · Indonesia',logo:'google',desc:'Coordinated and mentored learners across Indonesia in mastering cloud computing fundamentals and hands-on labs through Google Cloud Skills Boost.',did:'Early onboarding for 5,400+ registrants (GEAR & Google Skills); daily technical assistance and lab troubleshooting in a 10,000+ member channel; guided 480 verified participants to core milestones (minimum 5 badges).',achievement:'#1 facilitator leaderboard — 20,776 total skill badge completions by participants. Top facilitator appreciation award: MacBook. Built web guide portal web-arcade-fasil-ardli.vercel.app. Skills: Community Management, Google Cloud Platform.'},
 {n:'02',role:'Software Engineering Intern',org:'MM Galleri',year:'2026',badge:'',period:'Feb–May 2026',place:'On-site · Sidoarjo, East Java',logo:'mm',desc:'Maintenance and internal operational system support.',did:'Supported the internal operational system used in daily work, helping maintain existing features and resolve operational issues.',achievement:'Completed a four-month on-site software engineering internship.'},
 {n:'03',role:'Facilitator',org:'Google Cloud Arcade',year:'2025',badge:'',period:'Jul–Sep 2025',place:'Remote · Indonesia',logo:'cloud',desc:'Remote facilitation for Google Cloud Arcade learners.',did:'Mentored learners through Google Cloud Arcade activities and hands-on labs in a remote facilitation role.',achievement:'Returned as a facilitator for the 2026 Google Skills Arcade program.'},
 {n:'04',role:'Digital Content & Web Support Volunteer',org:'UNESA',year:'2024',badge:'',period:'Feb–Oct 2024',place:'Hybrid · Surabaya',logo:'unesa',desc:'Digital content management and web platform customization for the study program and academic journal.',did:'Managed digital content and supported customization of the study program and academic journal web platforms.',achievement:'Supported university digital publishing across a nine-month volunteer period.'},
 {n:'05',role:'Moderator Assistant',org:'ICASVI',year:'2024',badge:'',period:'Aug 2024',place:'On-site · Surabaya',logo:'icasvi',desc:'Assisted hybrid parallel sessions at the 1st ICASVI.',did:'Helped run hybrid parallel conference sessions, supporting moderators and session flow for on-site and remote participants.',achievement:'Contributed to delivery of the 1st ICASVI hybrid program.'},
 {n:'06',role:'AWS Certified AI Practitioner',org:'Amazon Web Services',year:'2026',badge:'Score 703',period:'Nov 2026',place:'Certification',logo:'aws',desc:'Industry certification covering AI, machine learning, and generative AI concepts and responsible use on AWS.',did:'Studied AI and ML fundamentals, generative AI use cases, AWS AI services, and responsible AI practices for the certification exam.',achievement:'Passed AWS Certified AI Practitioner in November 2026 with a score of 703.'},
 {n:'07',role:'Machine Learning Participant',org:'Asah led by Dicoding',year:'2026',badge:'Completed',period:'Program completed',place:'Dicoding · Online',logo:'asah',desc:'Completed Asah led by Dicoding with machine learning and deep learning classes.',did:'Studied machine learning and deep learning fundamentals through Dicoding classes, building familiarity with model concepts and practical workflows.',achievement:'Completed the machine learning and deep learning courses in the Asah program.'}
]
const experienceLogos={
 google:<span className="orgLogo logoImg logo-arcade" aria-label="THE ARCADE Facilitator Program logo"><img src="https://cdn.qwiklabs.com/gOE6tYpISO10qhRcXzNEB9NoUlvIWvJgPrYhLj%2BtlBU%3D" alt="Google Cloud THE ARCADE Facilitator Program badge" loading="lazy" onError={hideMissingLogo}/></span>,
 cloud:<span className="orgLogo logoImg logo-arcade" aria-label="THE ARCADE Facilitator Program logo"><img src="https://cdn.qwiklabs.com/gOE6tYpISO10qhRcXzNEB9NoUlvIWvJgPrYhLj%2BtlBU%3D" alt="Google Cloud THE ARCADE Facilitator Program badge" loading="lazy" onError={hideMissingLogo}/></span>,
 aws:<span className="orgLogo logoImg logo-aws" aria-label="Amazon Web Services logo"><img src="https://images.ctfassets.net/ct0aopd36mqt/wp-thumbnail-cd6bca3e0ea12bce10d34b5c73117202/e7dcb00f209227795370c8effc01051d/aws-eyecatch.png?w=640&fm=webp" alt="AWS logo, black lowercase letters with orange arrow" loading="lazy" onError={hideMissingLogo}/></span>,
 mm:<span className="orgLogo logoImg logo-mm" aria-label="MM Galleri logo"><img src="https://glints-dashboard.oss-ap-southeast-1.aliyuncs.com/profile-picture/7f13fea160d3ddd5835264291344130d.png" alt="MM Galleri logo, black MM with orange triangles" loading="lazy" onError={hideMissingLogo}/></span>,
 unesa:<span className="orgLogo logoImg logo-unesa" aria-label="UNESA logo"><img src="https://ap2tpi.id/wp-content/uploads/2025/02/member-unesa.png" alt="UNESA Universitas Negeri Surabaya gold emblem" loading="lazy" onError={hideMissingLogo}/></span>,
 icasvi:<span className="orgLogo wordmark-icasvi" aria-label="iCASVi logo">iCAS<span>V</span>i</span>,
 asah:<span className="orgLogo logoImg logo-asah" aria-label="Asah led by Dicoding logo"><img src="https://assets.cdn.dicoding.com/original/commons/logo-asah.png" alt="Asah led by Dicoding logo" loading="lazy" onError={hideMissingLogo}/></span>
}
function hideMissingLogo(event){
 event.currentTarget.closest('.orgLogo').hidden=true
}
export default function App(){
 const [selected,setSelected]=useState(null)
 const open=!!selected
 const {Motion,lightHero}=useMotionLayer(open)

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
   ScrollTrigger.config({ ignoreMobileResize:true })
   const lenis = new Lenis({ virtualScroll:({deltaX,deltaY,event})=>!(Math.abs(deltaX)>Math.abs(deltaY)&&event.target.closest?.(".rail,.featuredWork")), duration:1.05, smoothWheel:true })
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
     const depth = mobile ? .3 : 1
     // One entrance only. Content is visible by default; no opacity tween,
     // no competing parallax on the same text or captions.
     gsap.timeline({defaults:{ease:'power3.out'}})
       .from('.intro .eyebrow',{y:14,duration:.6,clearProps:'transform'})
       .from('h1 span',{yPercent:112,duration:.9,stagger:.1,clearProps:'transform'},'-=.3')
       .from('.bio,.place,.actions a',{y:18,duration:.7,stagger:.07,clearProps:'transform'},'-=.5')
       .from('.hall .hallFrame',{y:28*depth,duration:1,clearProps:'transform'},'-=.75')
       .from('.hall .hallCaption',{y:16,duration:.65,stagger:.1,clearProps:'transform'},'-=.55')
     // Bench stays grounded: no parallax tween on it, so it cannot jump,
     // drift or disappear while scrolling.
     // Section headers rise once, without hiding content before the trigger.
     document.querySelectorAll('.roomWall header').forEach(header=>{
       gsap.from(header,{y:28,duration:.85,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:header,start:'top 86%',once:true}})
     })
     const covers=gsap.utils.toArray('.featuredWork .mount .studio')
     gsap.from(covers,{scale:1.14,transformOrigin:'50% 50%',duration:1.15,stagger:.11,ease:'power3.out',
       clearProps:'transform',scrollTrigger:{trigger:'.featuredWork',start:'top 88%',once:true}})
     gsap.from('.railCard .mount',{x:28,duration:.8,stagger:.045,ease:'power3.out',clearProps:'transform',
       scrollTrigger:{trigger:'.rail',start:'top 93%',once:true}})
     // Process cards are deliberately not tweened: Discover, Design, Build and
     // Refine must render by default and survive scrolling up and down.
     // About and Experience rise once as whole blocks, no clipped or faded layers.
     gsap.from('.profile',{y:30,duration:.85,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:'.profile',start:'top 86%',once:true}})
     document.querySelectorAll('.careerFeature,.careerRow').forEach((fig,i)=>{
       gsap.from(fig,{y:28,duration:.8,delay:(i%3)*.07,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:fig,start:'top 92%',once:true}})
     })
     gsap.from('.closeout',{y:30,duration:.85,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:'.closeout',start:'top 88%',once:true}})
     if(matchMedia('(pointer:fine)').matches){
       document.querySelectorAll('.actions a,.pass a').forEach(link=>{
         const xTo=gsap.quickTo(link,'x',{duration:.35,ease:'power3'}), yTo=gsap.quickTo(link,'y',{duration:.35,ease:'power3'})
         link.addEventListener('pointermove',e=>{const r=link.getBoundingClientRect();xTo((e.clientX-r.left-r.width/2)*.16);yTo((e.clientY-r.top-r.height/2)*.22)})
         link.addEventListener('pointerleave',()=>{xTo(0);yTo(0)})
       })
     }
   })
   const refreshOnce = () => ScrollTrigger.refresh()
   if(document.fonts?.ready) document.fonts.ready.then(refreshOnce)
   else refreshOnce()
   return ()=>{
     anchors.forEach(a=>a.removeEventListener('click',onAnchor))
     ctx.revert(); mm.revert()
     gsap.ticker.remove(tick); lenis.destroy()
     window.removeEventListener('scroll',current)
   }
 },[])
 const ref = useRef(null)
 const dismiss = () => {ref.current?.close();setSelected(null)}
 const stepProject=dir=>{
   setSelected(projects[(Number(selected.n)-1+dir+projects.length)%projects.length])
   ref.current.scrollTop=0
 }
 useEffect(() => {
   if (!open) return
   const node = ref.current
   node.showModal()
   return () => node.close()
 }, [open])
 const [menu, setMenu] = useState(false)
 const featuredProjects=projects.slice(0,3)
 const collectionProjects=projects.slice(3)
 const [showAll,setShowAll]=useState(false)
 const featureRef=useRef(null)
 const [range,setRange]=useState([1,3])
 const railRef=useRef(null)
 const dragRef=useRef(null)
 const [edges,setEdges]=useState([true,false])
 const syncRail=useCallback(()=>{
   const rail=railRef.current
   const max=rail.scrollWidth-rail.clientWidth
   const left=rail.getBoundingClientRect().left
   const visible=Array.from(rail.children,el=>el.getBoundingClientRect())
    .map((r,i)=>Math.min(left+rail.clientWidth,r.right)-Math.max(left,r.left)>r.width*.8?i+1:0).filter(Boolean)
   if(visible.length)setRange(prev=>prev[0]===visible[0]&&prev[1]===visible.at(-1)?prev:[visible[0],visible.at(-1)])
   rail.nextElementSibling.style.setProperty('--progress',Math.min(1,(rail.scrollLeft+rail.clientWidth)/rail.scrollWidth))
   const start=rail.scrollLeft<=1,end=rail.scrollLeft>=max-1
   setEdges(prev=>prev[0]===start&&prev[1]===end?prev:[start,end])
 },[])
 useEffect(()=>{
   const resize=new ResizeObserver(syncRail)
   resize.observe(railRef.current)
   // Leave a sliver of the next print in view, without fragments of its title.
   const crops=[featureRef.current,railRef.current].map(root=>{
     const crop=new IntersectionObserver(entries=>{
       entries.forEach(({target,intersectionRatio})=>target.toggleAttribute('data-peek',intersectionRatio<.94))
     },{root,threshold:.94})
     Array.from(root.children).forEach(card=>crop.observe(card))
     return crop
   })
   return ()=>{resize.disconnect();crops.forEach(crop=>crop.disconnect())}
 },[syncRail])
 const moveRail=dir=>{
   const rail=railRef.current
   const positions=Array.from(rail.children,card=>Math.min(rail.scrollWidth-rail.clientWidth,card.offsetLeft-rail.firstChild.offsetLeft))
   const x=rail.scrollLeft
   const left=dir>0?positions.find(p=>p>x+2):positions.reverse().find(p=>p<x-2)
   if(left!=null)rail.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 const railKey=e=>{
   if(!['ArrowRight','ArrowLeft'].includes(e.key))return
   e.preventDefault()
   const next=e.key==='ArrowRight'
   const sibling=next?e.target.nextElementSibling:e.target.previousElementSibling
   if(sibling?.matches('.railCard'))sibling.focus()
   else if(e.target===railRef.current)moveRail(next?1:-1)
 }
 const railDown=e=>{
   if(e.pointerType!=='mouse'||e.button!==0)return
   const rail=railRef.current
   rail.dataset.dragged=''
   dragRef.current={x:e.clientX,left:rail.scrollLeft}
 }
 const railMove=e=>{
   const d=dragRef.current,rail=railRef.current
   if(!d||!e.buttons)return
   const dx=e.clientX-d.x
   if(!d.moved&&Math.abs(dx)>6){
    d.moved=true
    rail.dataset.dragged='1'
    rail.setPointerCapture(e.pointerId)
    rail.style.scrollSnapType='none'
   }
   if(d.moved)rail.scrollLeft=d.left-dx
 }
 const railUp=()=>{
   dragRef.current=null
   railRef.current.style.scrollSnapType=''
 }
 const railClickCapture=e=>{
   if(e.detail&&railRef.current.dataset.dragged==='1'){
    e.stopPropagation()
    railRef.current.dataset.dragged=''
   }
 }
 const renderPrint=(p,className)=><button key={p.n} type="button" className={className}
    aria-haspopup="dialog" draggable={false} onClick={()=>setSelected(p)}>
   <span className="mount workPrint">{workArt(p.n)}</span>
   <span className="featuredCaption"><small>{p.n}&ensp;/&ensp;{p.meta}</small>
    <strong>{p.title}<i aria-hidden="true">↗</i></strong><span className="benefit">{p.value}</span></span>
 </button>
 const menuButton = useRef(null)
 return <main>
 <nav className="mast" aria-label="Main" onKeyDown={e=>{
   if(e.key==='Escape'){setMenu(false);menuButton.current.focus()}
 }} onClick={e=>{if(e.target.closest('a'))setMenu(false)}}>
  <a className="logo" href="#top" aria-label="Ardli Kafi Murobby">AKM<span>.</span></a>
  <button ref={menuButton} aria-expanded={menu} aria-controls="links" onClick={()=>setMenu(!menu)}>{menu?'Close ×':'Menu ☰'}</button>
  <div id="links" className={menu?'visible':''}>
   <a href="#works">Work <sup>{projects.length}</sup></a>
   <a href="#process">Process</a><a href="#about">About</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
  </div>
  <p className="availability"><span className="availabilityCapsule"><i className="dot" aria-hidden="true"/>Open to work</span><span className="availabilityPlace">Surabaya, ID</span></p>
 </nav>
 <section id="top" className="entrance">
   <div className="intro">
     <p className="eyebrow"><span/>FRONTEND &amp; UI ENGINEER</p>
     <div className="edition">Portfolio — 2027<br/>Selected works</div>
     <h1><span>Ardli</span> <span>Kafi</span> <span>Murobby</span></h1>
     <p className="bio">I build web and mobile interfaces that help people make sense of live data and act on it.</p>
     <p className="place">Based in Surabaya, Indonesia.</p>
     <div className="actions"><a href="#works">View selected work <span>→</span></a><a href="#about">About me</a></div>
   </div>
   <div className="hall" role="group" aria-label="Selected projects">
     <div className="lighting" aria-hidden="true">{[1,2,3].map(i=><span key={i}><i/></span>)}</div>
     {projects.slice(0,3).map((p,i)=><button data-enter key={p.n} aria-haspopup="dialog" onClick={()=>setSelected(p)}>
       <span className="hallFrame">{i===0?<img src={projectPhotos[i].src} alt={projectPhotos[i].alt}/>:workArt(p.n,null,true)}</span>
       <span className="hallCaption"><small>{p.n}</small><b>{p.title}</b><em>{p.meta}</em></span>
     </button>)}
     {lightHero && Motion && <Motion/>}
   </div>
   <div className="hallIndex" aria-hidden="true"><span>Exhibition — No. 01</span><span>UI / Frontend / Interaction</span><span>Scroll ↓</span></div>
   <div className="hallNote" aria-hidden="true">03 works on view — Hall A</div>
   <div className="galleryFloor" aria-hidden="true">
     {['left','seat','right'].map(part=><div key={part}><img src="/bench.webp" alt="" width="1536" height="1024" /></div>)}
   </div>
 </section>
 <section id="works" className="roomWall">
  <header className="worksHeader" data-enter><small>01&ensp;/&ensp;Project gallery</small>
   <h2><span>Selected</span> <span>Works</span></h2>
   <p>Explore the decisions behind each build. Select a project for a short demo.</p>
  </header>
  <div ref={featureRef} className="featuredWork" aria-label="Featured projects">
   {featuredProjects.map(p=>renderPrint(p))}
  </div>
  <div className="collectionHead">
   <h3>More projects</h3>
   <div className="railControls">
    <span className="railCounter" aria-live="polite">
      {range[0]===range[1]?range[0]:range.join('–')} / {collectionProjects.length}</span>
    <button type="button" aria-label="Previous projects" onClick={()=>moveRail(-1)}
      disabled={edges[0]}>←</button>
    <button type="button" aria-label="Next projects" onClick={()=>moveRail(1)}
      disabled={edges[1]}>→</button>
   </div>
  </div>
  <div className="rail" ref={railRef} tabIndex={0} role="region"
    aria-label="Project collection, scroll horizontally"
    onScroll={syncRail} onKeyDown={railKey}
    onPointerDown={railDown} onPointerMove={railMove}
    onPointerUp={railUp} onPointerCancel={railUp}
    onClickCapture={railClickCapture}>
   {collectionProjects.map(p=>renderPrint(p,"railCard"))}
  </div>
  <div className="railProgress" aria-hidden="true">
   <span /></div>
  <button type="button" className="viewAll" aria-expanded={showAll}
    onClick={()=>setShowAll(v=>!v)}>
    {showAll?'Hide project index':'View all projects'} <span aria-hidden="true">{showAll?'↑':'↓'}</span>
  </button>
  {showAll && <div className="allIndex" aria-label="All projects index">
   {projects.map(p=><button key={p.n} type="button" aria-haspopup="dialog"
     onClick={()=>setSelected(p)}>
    <small>{p.n}</small><strong>{p.title}</strong><span className="indexMeta">{stackIcons(p.stack)}{p.meta}</span><i aria-hidden="true">↗</i>
   </button>)}
   <div>
    <small>+</small><strong>Puskesmas Reminder</strong>
    <span className="indexMeta">{stackIcons('Node.js · Baileys · SQLite · cron')}WhatsApp automation · Private</span></div>
  </div>}
 </section>
 <section id="process" className="roomWall">
  <header data-enter><small>02&ensp;/&ensp;Process</small>
    <h2><span>How I</span> <span>Work</span></h2>
    <p>Four decisions behind the screens in this collection.</p>
  </header>
  <div className="steps">{phases.map(([title,body,label],i)=>{const PhaseIcon=phaseIcons[i];return <article data-enter key={title}><small>Phase&ensp;/&ensp;0{i+1}</small><span className="phaseIcon"><PhaseIcon aria-hidden="true"/></span><em>0{i+1}</em><h3>{title}</h3><p>{body}</p><span className="phaseRule" aria-hidden="true"/><small>{label}</small></article>})}</div>
  <div className="practice"><small>Tools &amp; disciplines</small><div className="toolViewport"><div className="toolTrack">{[...tools,...tools].map(([t,Icon,color],i)=><strong className="tool" key={t+i} aria-hidden={i>=tools.length || undefined} style={{'--tool':color}}><Icon aria-hidden="true"/><span>{t}</span></strong>)}</div></div></div>
 </section>
 <section id="about" className="roomWall">
  <header data-enter><small>03&ensp;/&ensp;About</small><h2>Behind <em>the</em> Work</h2></header>
  <div className="profile" data-enter>
   <figure><div className="mount">{signature()}</div><figcaption>AKM&ensp;/&ensp;Personal monogram</figcaption></figure>
   <div className="identity">
    <h3>Ardli Kafi<br/>Murobby</h3>
    <p>Frontend &amp; UI Engineer<br/>Surabaya, Indonesia</p>
    <a href="#contact">Get in touch&ensp;↘</a>
   </div>
   <div className="bioNote"><p>I design for the moment someone has to make a decision.</p>
    <p>For Calm Trading, I kept prices updating while visitors read about mentorship. For StressSight, I turned a camera scan into a sequence people can follow, from the first signal to the result.</p>
    <p>I work across React, TypeScript and Flutter, from sketching the first interaction to testing it on a phone.</p>
    <div>{[projects[0],projects[2]].map(p=><button key={p.n} aria-haspopup="dialog" onClick={()=>setSelected(p)}>{p.title} ↗</button>)}</div>
   </div>
  </div>
 </section>
 <section id="experience" className="roomWall">
  <header data-enter><small>04&ensp;/&ensp;Roles &amp; contributions</small><h2>Experience</h2></header>
  <div className="careerFeature">
    <div className="awardPrint">
     <div className="awardPaper">
      <small>Google Skills Arcade <span>2026</span></small>
      <div className="rank"><em>#</em>1</div>
      <strong>Facilitator</strong>
      <small>Program leaderboard</small>
     </div>
    </div>
    <div className="careerStory">
     <small>Jul – Sep 2026&ensp; / &ensp;Remote, Indonesia</small>
     <h3>Google Skills Arcade</h3>
     <p>I helped learners across Indonesia get through their first cloud labs. When the same questions came up in our channel of over 10,000 members, I built a guide for lab steps, points and rewards.</p>
     <dl>{[['5,400+','Registrants onboarded'],['480','Learners with 5+ badges'],['20,776','Skill badges completed']].map(([n,title])=><div key={n}><dt>{title}</dt><dd>{n}</dd></div>)}</dl>
     <a href={projects[10].url} target="_blank" rel="noreferrer">Visit the guide ↗</a>
     <details className="awardDetails"><summary>Program recognition</summary><p>I finished first on the facilitator leaderboard and received a MacBook as the top facilitator award.</p></details>
    </div>
  </div>
  <div className="careerIndex">
   {experience.slice(1).map(item=><details className="careerRow" key={item.n}>
    <summary>
     <time>{item.period==='Program completed'?item.year:item.period}</time>
     <span className="careerOrg">{item.org}</span>
     <span className="careerRole">{item.role}</span><i aria-hidden="true"/>
    </summary>
    <div className="careerBody">
     <div>{experienceLogos[item.logo]}</div>
     <div><small>{item.place}</small><p>{item.did}</p><p>{item.achievement}</p></div>
    </div>
   </details>)}
  </div>
 </section>
 <section id="contact" className="roomWall">
  <header data-enter><small>05&ensp;/&ensp;Contact</small></header>
  <div className="closeout" data-enter>
   <div><h2><span>Let’s work</span> <span><em>together.</em></span></h2>
    <p>Building a web product or mobile app? Send me your idea, who it’s for and your timeline. I’m also open to frontend roles.</p>
    <a className="invite" href="https://www.linkedin.com/in/ardli-kafi-murobby-a89a8a19b" target="_blank" rel="noreferrer">Start a conversation ↗</a>
   </div>
   <div className="pass">
    <div><small>Ardli Kafi Murobby&ensp; / &ensp;Contact</small>
    <a href="https://www.linkedin.com/in/ardli-kafi-murobby-a89a8a19b" target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true"/>LinkedIn <span>↗</span></a>
    <a href="https://github.com/ardlikafi" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true"/>GitHub <span>↗</span></a>
    <small>Frontend &amp; UI Engineer</small></div>
    <aside aria-hidden="true">AKM<div/>01</aside>
   </div>
  </div>
  <footer><span>© 2027 Ardli Kafi Murobby</span><span>Surabaya, Indonesia</span><a href="#top">Back to top&ensp;↑</a></footer>
 </section>
 {selected && <dialog className="exhibit" ref={ref} aria-labelledby="exhibit-name"
    onCancel={e=>{e.preventDefault();dismiss()}} onClick={e => {if(e.target === ref.current) dismiss()}}>
    <div data-lenis-prevent="">
     <div className="exhibitBar">
      <small>{selected.n} / {selected.meta}</small>
      <button autoFocus onClick={dismiss}>Close ×</button>
     </div>
     <div className="exhibitBody" key={selected.n}>
      <div className="cinema">
       {workArt(selected.n)}
       {Motion && <Motion project={selected.n}/>}
      </div>
      <div className="projectText">
       <h2 id="exhibit-name">{selected.title}</h2>
       <p className="valueLine">{selected.body}</p><p>{selected.detail}</p>
       {stackLogos(selected.stack)}
       {selected.url && <a href={selected.url} target="_blank" rel="noreferrer">{selected.linkLabel} ↗</a>}
       {selected.n==='04' && <a href="https://github.com/ardlikafi/predictive-lead-scoring-for-banking-sales-machine-learning" target="_blank" rel="noreferrer">Model ↗</a>}
      </div>
     </div>
     <div className="filmNav">
      <button onClick={()=>stepProject(-1)}>← Previous</button>
      <span>{selected.n} / {projects.length}</span>
      <button onClick={()=>stepProject(1)}>Next project →</button>
     </div>
    </div>
  </dialog>}
 </main>
}
