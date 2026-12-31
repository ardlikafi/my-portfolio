import { useEffect, useRef, useState } from 'react'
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

// Keep the static gallery intact if the optional player cannot load.
function useMotionLayer(){
 const [layer,setLayer]=useState(null)
 useEffect(()=>{
   const media=matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)')
   const connection=navigator.connection
   let live=true
   const enabled=()=>media.matches && !connection?.saveData && !['slow-2g','2g','3g'].includes(connection?.effectiveType)
   const sync=()=>{
     if(!enabled()){setLayer(null);return}
     import('./GalleryMotion').then(module=>{
       if(live && enabled()) setLayer(()=>module.default)
     }).catch(()=>{})
   }
   sync()
   media.addEventListener('change',sync)
   connection?.addEventListener('change',sync)
   return ()=>{live=false;media.removeEventListener('change',sync);connection?.removeEventListener('change',sync)}
 },[])
 return layer
}

const projects = [
  {
    n:'01', title:'Calm Trading', meta:'Client website',
    body:'A stock investing community website with live market updates, member stories and LCC Mentorship.',
    detail:'Giant floor typography opens the story, live IDX prices refresh every minute, member stories swipe through a carousel, and LCC Mentorship turns interest into five guided sessions.',
    url:'https://web-masjo.vercel.app/'
  },
  {
    n:'02', title:'King Ardli Room', meta:'Personal workspace',
    body:'A workspace I built to track opportunities, keep notes and plan my day.',
    detail:'Opportunities, AI notes and the daily planner share a workspace with real-time updates through Supabase.',
    url:'https://self-management-website.vercel.app/'
  },
  {
    n:'03', title:'StressSight', meta:'Mobile research app',
    body:'My final-year project explores contactless stress estimation using a phone camera.',
    detail:'The Flutter app combines pulse signals from rPPG using CHROM with blink measurements from Eye Aspect Ratio. The estimates are for research, not medical diagnosis.'
  },
  {
    n:'04', title:'Predictive SalesLead', meta:'Full-stack ML capstone',
    body:'A banking sales portal that ranks 41,188 customers by deposit probability, so teams call the hottest leads first.',
    detail:'Capstone tim A25-CS083. Saya mengerjakan pemodelan data: UCI Bank Marketing, 20 atribut, duration dibuang untuk mencegah leakage, Random Forest 100 trees class_weight balanced, ROC AUC 0.7817 dan accuracy 89.57%. Produk lengkapnya Next.js, Express, PostgreSQL, Redis, FastAPI ML service, JWT role access, call logs, bulk assignment, dan Gemini conversation guides.',
    url:'https://github.com/Yogapmana/SalesLead', linkLabel:'View SalesLead repository ↗'
  },
  {
    n:'05', title:'J-Cash', meta:'Flutter finance app',
    body:'A personal finance app with realtime Firestore sync, automatic balance, dynamic categories and statistics.',
    detail:'Flutter 3.x dengan Firebase Auth, Google Sign-In, Firestore realtime, Provider, fl_chart, notifikasi, catatan transaksi, tabungan, filter statistik, dan pull-to-refresh.',
    url:'https://github.com/ardlikafi/J-cash', linkLabel:'View J-Cash repository ↗'
  },
  {
    n:'06', title:'Sentient Chess', meta:'Flutter community app',
    body:'A modern chess community app with events, courses, articles, shop and a personal player profile.',
    detail:'Flutter 3.x dan Dart dengan Firebase Auth, Firestore, Google Sign-In, Provider, image picker, YouTube player untuk course, serta layar event, course, article, shop, subscription dan profil. Dibangun sebagai aplikasi komunitas catur, bukan sekadar papan permainan.',
    url:'https://github.com/ardlikafi/Sentient-Apps-New', linkLabel:'View Sentient repository ↗'
  },
  {
    n:'07', title:'PASA', meta:'Skill & services platform',
    body:'A web platform connecting skills, professional services, companies and job vacancies in one place.',
    detail:'Website Platform Skill dan Jasa dengan halaman beranda, lowongan berfilter lokasi dan kisaran gaji, lihat perusahaan, tentang kami, login dan register. Dibangun dengan HTML, CSS dan JavaScript.',
    url:'https://github.com/ardlikafi/PASA', linkLabel:'View PASA repository ↗'
  },
  {
    n:'08', title:'SINTA Journal Scrapper', meta:'Streamlit data tool',
    body:'A Streamlit app that scrapes SINTA journals, extracts editor contacts and APC fees, then prepares outreach email.',
    detail:'Python dengan Streamlit, Requests, BeautifulSoup, Pandas dan lxml. Hasil scraping dibersihkan jadi tabel kontak dan biaya APC, lalu mailer SMTP Gmail membantu menghubungi redaksi jurnal. Panduan deploy Streamlit Community Cloud disertakan di repo.',
    url:'https://github.com/ardlikafi/Sinta-Journal-Scrapper', linkLabel:'View SINTA repository ↗'
  },
  {
    n:'09', title:'Metadata Extension', meta:'Chrome extension',
    body:'A browser extension that auto-generates stock metadata for Shutterstock, Adobe Stock and similar platforms.',
    detail:'Ekstensi Chrome JavaScript dengan popup, content script dan background script untuk mengisi title, description dan keywords aset microstock, supaya upload lebih cepat dan konsisten.',
    url:'https://github.com/ardlikafi/metadata_extension', linkLabel:'View extension repository ↗'
  },
  {
    n:'10', title:'ConstrAAReports', meta:'Construction reports + redirect page',
    body:'Structured construction project reporting with daily logs and S-curve analysis, plus its Supabase auth redirect page.',
    detail:'Sistem manajemen dan pencatatan proyek konstruksi sipil untuk mahasiswa teknik sipil, kontraktor dan praktisi lapangan: laporan harian progres, cuaca, kendala dan material, analisis Kurva-S rencana vs realisasi, data tersimpan aman. Redirect page Next.js dan Supabase menangani callback, konfirmasi email dan reset password aplikasi mobile.',
    url:'https://github.com/ardlikafi/Redirect-Page-ConstrAAReport', linkLabel:'View ConstrAA repository ↗'
  },
  {
    n:'11', title:'Web Arcade Fasil', meta:'Facilitator portal',
    body:'My facilitator portal for Google Cloud Arcade x Dicoding: how to play, points, strategy, swag gallery and QnA.',
    detail:'Portal informasi mandiri sebagai fasilitator: tentang program, cara main, cek poin dan papan skor, strategi poin, tutorial lab, galeri swag, QnA, komunitas, panduan Skills Google dan GEAR, plus chatbot interaktif. Bukan website resmi Google Cloud atau Dicoding.',
    url:'https://web-arcade-fasil-ardli.vercel.app/', linkLabel:'Visit live website ↗'
  }
]

const projectCats={
 '01':['web'],'02':['web'],'03':['mobile'],'04':['web','data'],'05':['mobile'],
 '06':['mobile'],'07':['web'],'08':['data','tools'],'09':['tools'],'10':['web','tools'],'11':['web']
}
const workFilters=[
 ['all','All work'],['web','Web'],['mobile','Mobile'],['data','Data & ML'],['tools','Tools']
]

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
 {n:'07',role:'Machine Learning Participant',org:'Asah led by Dicoding',year:'2026',badge:'Completed',period:'Program completed',place:'Dicoding · Online',logo:'asah',desc:'Completed Asah led by Dicoding with machine learning and deep learning classes.',did:'Studied machine learning and deep learning fundamentals through Dicoding classes, building familiarity with model concepts and practical workflows.',achievement:'Completed the program and Dicoding ML/deep learning classes, with foundational familiarity rather than expert-level claims.'}
]
const experienceLogos={
 google:<span className="orgLogo logoImg logo-arcade" aria-label="THE ARCADE Facilitator Program logo"><img src="https://cdn.qwiklabs.com/gOE6tYpISO10qhRcXzNEB9NoUlvIWvJgPrYhLj%2BtlBU%3D" alt="Google Cloud THE ARCADE Facilitator Program badge" loading="lazy"/></span>,
 cloud:<span className="orgLogo logoImg logo-arcade" aria-label="THE ARCADE Facilitator Program logo"><img src="https://cdn.qwiklabs.com/gOE6tYpISO10qhRcXzNEB9NoUlvIWvJgPrYhLj%2BtlBU%3D" alt="Google Cloud THE ARCADE Facilitator Program badge" loading="lazy"/></span>,
 aws:<span className="orgLogo logoImg logo-aws" aria-label="Amazon Web Services logo"><img src="https://images.ctfassets.net/ct0aopd36mqt/wp-thumbnail-cd6bca3e0ea12bce10d34b5c73117202/e7dcb00f209227795370c8effc01051d/aws-eyecatch.png?w=640&fm=webp" alt="AWS logo, black lowercase letters with orange arrow" loading="lazy"/></span>,
 mm:<span className="orgLogo logoImg logo-mm" aria-label="MM Galleri logo"><img src="https://glints-dashboard.oss-ap-southeast-1.aliyuncs.com/profile-picture/7f13fea160d3ddd5835264291344130d.png" alt="MM Galleri logo, black MM with orange triangles" loading="lazy"/></span>,
 unesa:<span className="orgLogo logoImg logo-unesa" aria-label="UNESA logo"><img src="https://ap2tpi.id/wp-content/uploads/2025/02/member-unesa.png" alt="UNESA Universitas Negeri Surabaya gold emblem" loading="lazy"/></span>,
 icasvi:<span className="orgLogo wordmark-icasvi" aria-label="iCASVi logo">iCAS<span>V</span>i</span>,
 asah:<span className="orgLogo logoImg logo-asah" aria-label="Asah led by Dicoding logo"><img src="https://assets.cdn.dicoding.com/original/commons/logo-asah.png" alt="Asah led by Dicoding logo" loading="lazy"/></span>
}
function renderRoleMeta(period,place,year){
 const months=period.replace(new RegExp('\\s*'+year+'$'),'')
 const details=place.split('·').map(part=>part.trim()).filter(Boolean)
 return <p className="roleMeta" aria-label={period+', '+place}>
  <strong className="roleMonths">{months}</strong>
  <span className="roleCapsules">{details.map(detail=><span className="roleCapsule" key={detail}>{detail}</span>)}</span>
 </p>
}
export default function App(){
 const [selected,setSelected]=useState(null)
 const Motion=useMotionLayer()
 const [replay,setReplay]=useState(0)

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
   const lenis = new Lenis({ duration:1.05, smoothWheel:true })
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
       .from('.hall img',{y:28*depth,duration:1,clearProps:'transform'},'-=.75')
       .from('.hall button > span',{y:16,duration:.65,stagger:.1,clearProps:'transform'},'-=.55')
     // Bench stays grounded: no parallax tween on it, so it cannot jump,
     // drift or disappear while scrolling.
     // Section headers rise once, without hiding content before the trigger.
     document.querySelectorAll('.roomWall header').forEach(header=>{
       gsap.from(header,{y:28,duration:.85,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:header,start:'top 86%',once:true}})
     })
     // Works frames rise once; captions are never animated separately.
     document.querySelectorAll('.featuredWork button').forEach((piece,i)=>{
       gsap.from(piece,{y:30,duration:.85,delay:i*.08,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:piece,start:'top 90%',once:true}})
     })
     gsap.from('.moreBuilds',{y:20,duration:.7,ease:'power2.out',clearProps:'transform',scrollTrigger:{trigger:'.moreBuilds',start:'top 94%',once:true}})
     // Process cards are deliberately not tweened: Discover, Design, Build and
     // Refine must render by default and survive scrolling up and down.
     // About and Experience rise once as whole blocks, no clipped or faded layers.
     gsap.from('.profile',{y:30,duration:.85,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:'.profile',start:'top 86%',once:true}})
     document.querySelectorAll('.roles figure').forEach((fig,i)=>{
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
 const dismiss = () => setSelected(null)
 useEffect(() => {
   if (!selected) return
   const node = ref.current
   node.showModal()
   return () => node.close()
 }, [selected])
 const [menu, setMenu] = useState(false)
 const featuredProjects=projects.slice(0,3)
 const collectionProjects=projects.slice(3)
 const [showAll,setShowAll]=useState(false)
 const [railIndex,setRailIndex]=useState(0)
 const [railProgress,setRailProgress]=useState(0)
 const railRef=useRef(null)
 const dragRef=useRef(null)
 const cardStep=()=>{
   const rail=railRef.current, card=rail?.querySelector('.railCard')
   return card?card.offsetWidth+24:320
 }
 const syncRail=()=>{
   const rail=railRef.current; if(!rail) return
   const max=rail.scrollWidth-rail.clientWidth
   setRailProgress(max>0?rail.scrollLeft/max:0)
   setRailIndex(Math.max(0,Math.min(collectionProjects.length-1,
     Math.round(rail.scrollLeft/cardStep()))))
 }
 const moveRail=dir=>{
   const rail=railRef.current; if(!rail) return
   rail.scrollBy({left:dir*cardStep(),behavior:'smooth'})
 }
 const railKey=e=>{
   if(e.key==='ArrowRight'){e.preventDefault();moveRail(1)}
   if(e.key==='ArrowLeft'){e.preventDefault();moveRail(-1)}
 }
 // Pointer drag with momentum; native touch scrolling stays untouched.
 const railDown=e=>{
   if(e.pointerType!=='mouse') return
   const rail=railRef.current
   dragRef.current={x:e.clientX,left:rail.scrollLeft,v:0,t:performance.now(),moved:false}
   rail.setPointerCapture(e.pointerId)
 }
 const railMove=e=>{
   const d=dragRef.current, rail=railRef.current
   if(!d||!rail) return
   const dx=e.clientX-d.x
   if(Math.abs(dx)>6){d.moved=true;rail.dataset.dragged='1'}
   const now=performance.now()
   d.v=(rail.scrollLeft-(d.left-dx))/Math.max(1,now-d.t)
   d.t=now
   rail.scrollLeft=d.left-dx
 }
 const railUp=()=>{
   const d=dragRef.current, rail=railRef.current
   dragRef.current=null
   if(!d||!rail||!d.moved) return
   let v=d.v*16
   const glide=()=>{
     if(Math.abs(v)<0.6) return
     rail.scrollLeft+=v; v*=.94; requestAnimationFrame(glide)
   }
   requestAnimationFrame(glide)
 }
 const railClickCapture=e=>{
   // A drag must not open the project under the pointer.
   if(railRef.current?.dataset.dragged==='1'){
     e.preventDefault(); e.stopPropagation()
     railRef.current.dataset.dragged=''
   }
 }
 const menuButton = useRef(null)
 return <main>
 <nav className="mast" aria-label="Main" onKeyDown={e=>{
   if(e.key==='Escape'){setMenu(false);menuButton.current.focus()}
 }} onClick={e=>{if(e.target.closest('a'))setMenu(false)}}>
  <a className="logo" href="#top" aria-label="Ardli Kafi Murobby">AKM<span>.</span></a>
  <button ref={menuButton} aria-expanded={menu} aria-controls="links" onClick={()=>setMenu(!menu)}>{menu?'Close ×':'Menu ☰'}</button>
  <div id="links" className={menu?'visible':''}>
   <a href="#works">Work <sup>11</sup></a>
   <a href="#process">Process</a><a href="#about">About</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
  </div>
  <p className="availability"><span className="availabilityCapsule"><i className="dot" aria-hidden="true"/>Open for job</span><span className="availabilityPlace">Surabaya, ID</span></p>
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
     {projects.slice(0,3).map((p,i)=><button data-enter key={p.n} aria-haspopup="dialog" onClick={()=>setSelected(p)}>
       <span className="hallFrame" style={{backgroundColor:projectPhotos[i].paper}}><img src={projectPhotos[i].src} alt={projectPhotos[i].alt} loading={i===0?'eager':'lazy'} /></span>
       <span className="hallCaption"><small>{p.n}</small><b>{p.title}</b><em>{p.meta}</em></span>
     </button>)}
     {Motion && <Motion/>}
   </div>
   <div className="galleryFloor" aria-hidden="true">
     {['left','seat','right'].map(part=><div key={part}><img src="/bench.webp" alt="" width="1536" height="1024" /></div>)}
   </div>
 </section>
 <section id="works" className="roomWall">
  <header className="worksHeader" data-enter><small>01&ensp;/&ensp;Project gallery</small>
   <h2><span>Selected</span> <span>Works</span></h2>
   <p>Three featured pieces first. Then walk the collection sideways — drag, swipe, or use the arrows. Full motion lives inside each project.</p>
  </header>
  <div className="featuredWork" aria-label="Featured projects">
   {featuredProjects.map(p=><button key={p.n} type="button" aria-haspopup="dialog"
     onClick={()=>setSelected(p)}>
    <span className="mount workPrint">{workArt(p.n)}</span>
    <span className="featuredCaption"><small>{p.n}&ensp;/&ensp;{p.meta}</small>
      <strong>{p.title}<i aria-hidden="true">↗</i></strong></span>
   </button>)}
  </div>
  <div className="collectionHead">
   <p><span>Explore the collection</span><span>08 more builds — horizontal gallery</span></p>
   <div className="railControls">
    <span className="railCounter" aria-live="polite">
      {String(railIndex+1).padStart(2,'0')} / {String(collectionProjects.length).padStart(2,'0')}</span>
    <button type="button" aria-label="Previous projects" onClick={()=>moveRail(-1)}
      disabled={railIndex===0}>←</button>
    <button type="button" aria-label="Next projects" onClick={()=>moveRail(1)}
      disabled={railIndex>=collectionProjects.length-1}>→</button>
   </div>
  </div>
  <div className="rail" ref={railRef} tabIndex={0} role="region"
    aria-label="Project collection, scroll horizontally"
    onScroll={syncRail} onKeyDown={railKey}
    onPointerDown={railDown} onPointerMove={railMove}
    onPointerUp={railUp} onPointerCancel={railUp}
    onClickCapture={railClickCapture}>
   {collectionProjects.map(p=><button key={p.n} type="button" className="railCard"
     aria-haspopup="dialog" draggable={false} onClick={()=>setSelected(p)}>
    <span className="mount workPrint">{workArt(p.n)}</span>
    <span className="featuredCaption"><small>{p.n}&ensp;/&ensp;{p.meta}</small>
      <strong>{p.title}<i aria-hidden="true">↗</i></strong></span>
   </button>)}
  </div>
  <div className="railProgress" aria-hidden="true">
   <span style={{transform:`scaleX(${0.08+railProgress*0.92})`}}/></div>
  <button type="button" className="viewAll" aria-expanded={showAll}
    onClick={()=>setShowAll(v=>!v)}>
    {showAll?'Hide project index':'View all projects'} <span aria-hidden="true">{showAll?'↑':'↓'}</span>
  </button>
  {showAll && <div className="allIndex" aria-label="All projects index">
   {projects.map(p=><button key={p.n} type="button" aria-haspopup="dialog"
     onClick={()=>setSelected(p)}>
    <small>{p.n}</small><strong>{p.title}</strong><span>{p.meta}</span><i aria-hidden="true">↗</i>
   </button>)}
   <a href="https://github.com/ardlikafi/web-automation-puskesmas" target="_blank" rel="noreferrer">
    <small>+</small><strong>Puskesmas Reminder</strong>
    <span>WhatsApp automation · Node.js, Baileys, SQLite, cron</span><i aria-hidden="true">↗</i></a>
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
   {experience.map(item=><figure data-enter key={item.org}>
    <div className="print"><small>Nº {item.n} <time>{item.year}</time></small><div className="orgMark">{experienceLogos[item.logo]}</div><strong>{item.org}</strong></div>
    <figcaption><span className="roleTitle">{item.role}</span><span className="roleYearCapsule">{item.year}</span>{item.badge && <span className="roleBadge">{item.badge}</span>}</figcaption>
    {renderRoleMeta(item.period,item.place,item.year)}
    <p className="roleDesc">{item.desc}</p>
    <p className="roleDetail"><b>What I did</b>{item.did}</p>
    <p className="roleDetail achievement"><b>Achievement</b>{item.achievement}</p>
    {item.n==='01' && <aside className="facilitatorStats" aria-label="Facilitator programme statistics">
     <small>Programme record&ensp;/&ensp;2026</small>
     <div>
      <p><strong>20,776</strong><span>Skill badge completions</span></p>
      <p><strong>5,400+</strong><span>Registrants onboarded</span></p>
      <p><strong>10,000+</strong><span>Channel members supported</span></p>
      <p><strong>480</strong><span>Verified participants to milestone</span></p>
     </div>
     <a href="https://web-arcade-fasil-ardli.vercel.app" target="_blank" rel="noreferrer">Facilitator guide portal&ensp;↗</a>
    </aside>}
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
    <div data-lenis-prevent="">
     <div className="exhibitBar">
      <small>{selected.n} / {selected.meta}</small>
      <button autoFocus onClick={dismiss}>Close ×</button>
     </div>
     <div className="exhibitBody">
      <div>
       <div className="workPrint">{workArt(selected.n)}{Motion && <Motion key={replay} project={selected.n}/>}</div>
       {Motion && <button type="button" className="replay" onClick={()=>setReplay(r=>r+1)}>↻ &nbsp; Replay overview</button>}
      </div>
      <div>
       <h2 id="exhibit-name">{selected.title}</h2>
       <p>{selected.body}</p><p>{selected.detail}</p>
       {selected.url && <a href={selected.url} target="_blank" rel="noreferrer">{selected.linkLabel || 'Visit live website ↗'}</a>}
      </div>
     </div>
    </div>
  </dialog>}
 </main>
}
