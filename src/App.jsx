import {projects,phasesID,rolesID} from './locale'
import {id,t,home,requestCV} from './language'
import {Expertise,Ticket,ProjectBody} from './Extras'
import {flushSync} from 'react-dom'
import { useLayoutEffect, useCallback, useEffect, useRef, useState } from 'react'
import { workArt } from './WorkArt'
import { signature } from './Prints'
import { projectPhotos } from './projectPhotos'
import { FaReact, FaAws } from 'react-icons/fa'
import { SiGooglecloud, SiFlutter, SiJavascript, SiTypescript, SiPython, SiScikitlearn, SiPandas, SiDart, SiSupabase, SiTailwindcss, SiVite, SiGreensock, SiThreedotjs, SiLaravel, SiPhp, SiMysql, SiGit } from 'react-icons/si'
import { FiPenTool, FiPlay, FiSearch, FiCode, FiRefreshCw, FiCpu } from 'react-icons/fi'
import './gallery.css'
import './studio.css'
import './finishing.css'
import { stackIcons } from './Stack'
import './exhibition.css'

// Keep the static gallery intact if the optional player cannot load.
function useMotionLayer(projectOpen){
 const [layer,setLayer]=useState(null)
 useEffect(()=>{
   if(!projectOpen)return
   const media=matchMedia('(prefers-reduced-motion: reduce)')
   let live=true
   function sync(){
     if(media.matches||navigator.connection?.saveData){setLayer(null);return}
     import('./GalleryMotion').then(module=>{
       if(live&&!media.matches)setLayer(()=>module.default)
     }).catch(()=>{})
   }
   sync()
   media.addEventListener('change',sync)
   return ()=>{live=false;media.removeEventListener('change',sync)}
 },[projectOpen])
 return layer
}

const phases = id?phasesID:[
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
 const readPath=()=>projects.find(p=>p.path===location.pathname.replace(/\/$/,''))||null
 const [selected,show]=useState(readPath)
 const [room,setRoom]=useState('')
 const setSelected=(p,source)=>{
   const frame=(source||document.activeElement)?.querySelector('.mount,.hallFrame')
   if(!selected&&frame&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
     frame.style.viewTransitionName='artwork'
     const transition=document.startViewTransition(()=>{
       frame.style.removeProperty('view-transition-name')
       flushSync(()=>show(p))
     })
     transition.ready.catch(()=>{})
   }else show(p)
   if(!selected)history.pushState({gallery:true},'',p.path)
   else history.replaceState(history.state,'',p.path)
 }
 useEffect(()=>{
   const sync=()=>show(readPath())
   window.addEventListener('popstate',sync)
   return ()=>window.removeEventListener('popstate',sync)
 },[])
 useEffect(()=>{
   document.title=selected?selected.title+' — Ardli Kafi Murobby':'Ardli Kafi Murobby — Frontend & UI Engineer'
 },[selected])
 const open=!!selected
 const Motion=useMotionLayer(open)

 useEffect(()=>{
   const screens = [...document.querySelectorAll('main > section')]
   const current = () => {
     const active = screens.filter(s=>s.getBoundingClientRect().top <= innerHeight*.38).pop()
     setRoom(active?.id==='top'||!active?'':active.id)
     document.querySelectorAll('#links a').forEach(link=>{
       if(link.hash === '#'+active?.id) link.setAttribute('aria-current','location')
       else link.removeAttribute('aria-current')
     })
   }
   current()
   window.addEventListener('scroll',current,{passive:true})
   const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
   if(reduced) return ()=>window.removeEventListener('scroll',current)
   const media=matchMedia('(min-width:901px)')
   let live=true,stop
   function sync(){
     if(!media.matches){stop?.();stop=undefined;return}
     import('./desktopMotion').then(({startMotion})=>{
       if(live&&media.matches&&!stop)stop=startMotion()
     }).catch(()=>{})
   }
   media.addEventListener('change',sync)
   sync()
   return ()=>{
     live=false;stop?.()
     media.removeEventListener('change',sync)
     window.removeEventListener('scroll',current)
   }
 },[])
 const ref = useRef(null)
 const dismiss=()=>{
   if(history.state?.gallery){history.back();return}
   history.replaceState(null,'',home+'#works')
   ref.current?.close()
   show(null)
   document.getElementById('works').scrollIntoView({behavior:'instant'})
 }
 const stepProject=dir=>{
   setSelected(projects[(Number(selected.n)-1+dir+projects.length)%projects.length])
   ref.current.scrollTop=0
 }
 useLayoutEffect(() => {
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
   if(!rail)return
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
    aria-haspopup="dialog" draggable={false} onClick={e=>setSelected(p,e.currentTarget)}>
   <span className="mount workPrint">{workArt(p.n)}</span>
   <span className="featuredCaption"><small>{p.n}&ensp;/&ensp;{p.meta}</small>
    <strong>{p.title}<i aria-hidden="true">↗</i></strong><span className="benefit">{p.value}</span></span>
 </button>
 const menuButton = useRef(null)
 return <main>
 <nav className="mast" aria-label={t('Main','Utama')} onKeyDown={e=>{
   if(e.key==='Escape'){setMenu(false);menuButton.current.focus()}
 }} onClick={e=>{if(e.target.closest('a'))setMenu(false)}}>
  <a className="logo" href="#top" aria-label="Ardli Kafi Murobby">AKM<span>.</span></a>
  <button ref={menuButton} aria-expanded={menu} aria-controls="links" onClick={()=>setMenu(!menu)}>{menu?t('Close ×','Tutup ×'):'Menu ☰'}</button>
  <div id="links" className={menu?'visible':''}>
   <a href="#works">{t('Work','Karya')} <sup>{projects.length}</sup></a>
   <a href="#process">{t('Process','Proses')}</a><a href="#about">{t('About','Profil')}</a><a href="#experience">{t('Experience','Pengalaman')}</a><a href="#contact">{t('Contact','Kontak')}</a>
  </div>
  <p className="availability"><span className="availabilityCapsule"><i className="dot" aria-hidden="true"/>{t('Open to work','Siap bekerja')}</span><a className="lang" href={(id?'/':'/id')+(room?'#'+room:'')} hrefLang={id?'en':'id'} lang={id?'en':'id'} aria-label={t('Bahasa Indonesia','English')}><b>EN</b> / <b>ID</b></a></p>
 </nav>
 <section id="top" className="entrance">
   <div className="intro">
     <p className="eyebrow"><span/>FRONTEND &amp; UI ENGINEER</p>
     <div className="edition">{t('Portfolio','Portofolio')} — 2027<br/>{t('Selected works','Karya pilihan')}</div>
     <h1><span>Ardli</span> <span>Kafi</span> <span>Murobby</span></h1>
     <p className="bio">{t('I build web and mobile interfaces that turn live data into decisions, from market feeds to field reports.','Saya membuat antarmuka web dan seluler untuk membaca data dan mengambil keputusan, dari pasar saham hingga proyek lapangan.')}</p>
     <p className="place">{t('Based in Surabaya, Indonesia.','Berbasis di Surabaya, Indonesia.')}</p>
     <div className="actions"><a href="#works">{t('View selected work','Lihat karya')} <span>→</span></a><a href="#about">{t('About me','Profil')}</a><a href={requestCV(t('EN','ID'))}>{t('Request CV','Minta CV')} ↗</a></div>
   </div>
   <div className="hall" role="group" aria-label={t('Selected projects','Proyek pilihan')}>
     <div className="lighting" aria-hidden="true">{[1,2,3].map(i=><span key={i}><i/></span>)}</div>
     {projects.slice(0,3).map((p,i)=><button data-enter key={p.n} aria-haspopup="dialog" onClick={e=>setSelected(p,e.currentTarget)}>
       <span className="hallFrame">{i===0?<img src={projectPhotos[i].src} alt={t(projectPhotos[i].alt,'Grafik harga Calm Trading')}/>:workArt(p.n,null,true)}</span>
       <span className="hallCaption"><small>{p.n}</small><b>{p.title}</b><em>{p.meta}</em></span>
     </button>)}

   </div>
   <div className="hallIndex" aria-hidden="true"><span>{t('Exhibition','Pameran')} — No. 01</span><span>UI / Frontend / Interaction</span><span>{t('Scroll','Gulir')} ↓</span></div>
   <div className="hallNote" aria-hidden="true">{t('03 works on view — Hall A','03 karya pilihan — Ruang A')}</div>
   <div className="galleryFloor" aria-hidden="true">
     <div/><div><img src="/bench.webp" alt="" width="1536" height="1024"/></div><div/>
   </div>
 </section>
 <section id="works" className="roomWall">
  <header className="worksHeader" data-enter><small>01&ensp;/&ensp;{t('Project gallery','Galeri proyek')}</small>
   <h2><span>{t('Selected','Karya')}</span> <span>{t('Works','Pilihan')}</span></h2>
   <p>{t('Open a case study and try the product flow in your browser. No installation needed.','Buka studi kasus dan coba alur produk di browser tanpa instalasi.')}</p>
  </header>
  <div ref={featureRef} className="featuredWork" aria-label="Featured projects">
   {featuredProjects.map(p=>renderPrint(p))}
  </div>
  <div className="collectionHead">
   <h3>{t('More projects','Proyek lainnya')}</h3>
   <div className="railControls">
    <span className="railCounter" aria-live="polite">
      {range[0]===range[1]?range[0]:range.join('–')} / {collectionProjects.length}</span>
    <button type="button" aria-label={t('Previous projects','Proyek sebelumnya')} onClick={()=>moveRail(-1)}
      disabled={edges[0]}>←</button>
    <button type="button" aria-label={t('Next projects','Proyek berikutnya')} onClick={()=>moveRail(1)}
      disabled={edges[1]}>→</button>
   </div>
  </div>
  <div className="rail" ref={railRef} tabIndex={0} role="region"
    aria-label={t('Project collection, scroll horizontally','Koleksi proyek, geser ke samping')}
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
    {showAll?t('Hide project index','Tutup indeks'):t('View all projects','Lihat semua proyek')} <span aria-hidden="true">{showAll?'↑':'↓'}</span>
  </button>
  {showAll && <div className="allIndex" aria-label={t('All projects index','Indeks proyek')}>
   {projects.map(p=><button key={p.n} type="button" aria-haspopup="dialog"
     onClick={e=>setSelected(p,e.currentTarget)}>
    <small>{p.n}</small><strong>{p.title}</strong><span className="indexMeta">{stackIcons(p.stack)}{p.meta}</span><i aria-hidden="true">↗</i>
   </button>)}
   <div>
    <small>+</small><strong>Puskesmas Reminder</strong>
    <span className="indexMeta">{stackIcons('Node.js · Baileys · SQLite · cron')}{t('WhatsApp automation · Private','Otomasi WhatsApp · Privat')}</span></div>
  </div>}
 </section>
 <section id="process" className="roomWall">
  <header data-enter><small>02&ensp;/&ensp;{t('Process','Proses')}</small>
    <h2>{t('How I Work','Cara Kerja')}</h2>
    <p>{t('Four decisions behind the screens in this collection.','Empat langkah yang saya terapkan saat mengembangkan produk.')}</p>
  </header>
  <div className="steps">{phases.map(([title,body,label],i)=>{const PhaseIcon=phaseIcons[i];return <article data-enter key={title}><small>{t('Phase','Tahap')}&ensp;/&ensp;0{i+1}</small><span className="phaseIcon"><PhaseIcon aria-hidden="true"/></span><em>0{i+1}</em><h3>{title}</h3><p>{body}</p><span className="phaseRule" aria-hidden="true"/><small>{label}</small></article>})}</div>
  <Expertise open={setSelected}/>
  <div className="practice"><small>{t('Tools & disciplines','Perangkat dan keahlian')}</small><div className="toolViewport"><div className="toolTrack">{[...tools,...tools].map(([t,Icon,color],i)=><strong className="tool" key={t+i} aria-hidden={i>=tools.length || undefined} style={{'--tool':color}}><Icon aria-hidden="true"/><span>{t}</span></strong>)}</div></div></div>
 </section>
 <section id="about" className="roomWall">
  <header data-enter><small>03&ensp;/&ensp;{t('About','Profil')}</small><h2>{id?<>Di Balik <em>Karya</em></>:<>Behind <em>the</em> Work</>}</h2></header>
  <div className="profile" data-enter>
   <figure><div className="mount">{signature()}</div><figcaption>AKM&ensp;/&ensp;{t('Personal monogram','Monogram pribadi')}</figcaption></figure>
   <div className="identity">
    <h3>Ardli Kafi<br/>Murobby</h3>
    <p>Frontend &amp; UI Engineer<br/>Surabaya, Indonesia</p>
    <a href="#contact">{t('Get in touch','Hubungi saya')}&ensp;↘</a><div className="resumeLinks"><a href={requestCV('ID')}>Minta CV ID ↗</a><a href={requestCV('EN')}>Request CV EN ↗</a></div>
   </div>
   <div className="bioNote">
    <p>{t('I stay with a problem from the first sketch to the last bug.','Saya mengawal produk dari sketsa awal sampai kendala terakhir teratasi.')}</p>
    <p>{t('I work across web and mobile and learn what each product needs. For StressSight, that meant studying how a phone camera picks up a pulse, then building a Flutter interface that shows how the signals fit together.','Saya bekerja di web dan seluler, serta mempelajari hal baru sesuai kebutuhan produk. Untuk StressSight, saya mempelajari cara kamera ponsel menangkap denyut, lalu membangun antarmuka Flutter yang menjelaskan hubungan antarsinyal.')}</p>
    <p>{t('I ask questions early, test the difficult parts first and follow through after launch. Feedback from people using the product shapes what I improve next.','Saya aktif bertanya, menguji bagian tersulit lebih dulu, dan tetap bertanggung jawab setelah peluncuran. Masukan pengguna membantu saya menentukan perbaikan berikutnya.')}</p>
    <div>{[projects[0],projects[2]].map(p=><button key={p.n} aria-haspopup="dialog" onClick={e=>setSelected(p,e.currentTarget)}>{p.title} ↗</button>)}</div>
   </div>
  </div>
 </section>
 <section id="experience" className="roomWall">
  <header data-enter><small>04&ensp;/&ensp;{t('Roles & contributions','Peran dan kontribusi')}</small><h2>{t('Experience','Pengalaman')}</h2></header>
  <div className="careerFeature">
    <div className="awardPrint">
     <div className="awardPaper">
      <small>Google Skills Arcade <span>2026</span></small>
      <div className="rank"><em>#</em>1</div>
      <strong>{t('Facilitator','Fasilitator')}</strong>
      <small>{t('Program leaderboard','Peringkat program')}</small>
     </div>
    </div>
    <div className="careerStory">
     <small>Jul – Sep 2026&ensp; / &ensp;{t('Remote, Indonesia','Daring, Indonesia')}</small>
     <h3>Google Skills Arcade</h3>
     <p>{t('I helped learners across Indonesia get through their first cloud labs. When the same questions came up in our channel of over 10,000 members, I built a guide for lab steps, points and rewards.','Saya mendampingi peserta dari berbagai daerah saat memulai praktik cloud. Melihat pertanyaan yang berulang di kanal beranggotakan lebih dari 10.000 orang, saya membuat panduan praktik, poin, dan hadiah.')}</p>
     <dl>{[[t('5,400+','5.400+'),t('Registrants onboarded','Pendaftar ikut orientasi')],['480',t('Learners with 5+ badges','Peserta dengan 5+ badge')],[t('20,776','20.776'),t('Skill badges completed','Skill badge diraih')]].map(([n,title])=><div key={n}><dt>{title}</dt><dd>{n}</dd></div>)}</dl>
     <a href={projects[10].url} target="_blank" rel="noreferrer">{t('Visit the guide','Buka panduan')} ↗</a>
     <details className="awardDetails"><summary>{t('Program recognition','Penghargaan')}</summary><p>{t('I finished first on the facilitator leaderboard and received a MacBook as the top facilitator award.','Saya menempati peringkat pertama dan menerima MacBook sebagai penghargaan fasilitator terbaik.')}</p></details>
    </div>
  </div>
  <div className="careerIndex">
   {experience.slice(1).map((item,i)=><details className="careerRow" key={item.n}>
    <summary>
     <time>{id?rolesID[i][1]:item.period==='Program completed'?item.year:item.period}</time>
     <span className="careerOrg">{item.org}</span>
     <span className="careerRole">{id?rolesID[i][0]:item.role}</span><i aria-hidden="true"/>
    </summary>
    <div className="careerBody">
     <div>{experienceLogos[item.logo]}</div>
     <div><small>{id?rolesID[i][2]:item.place}</small><p>{id?rolesID[i][3]:item.did}</p><p>{id?rolesID[i][4]:item.achievement}</p></div>
    </div>
   </details>)}
  </div>
 </section>
 <section id="contact" className="roomWall">
  <header data-enter><small>05&ensp;/&ensp;{t('Contact','Kontak')}</small></header>
  <div className="closeout" data-enter>
   <div><h2><span>{t('Let’s work','Mari')}</span> <span><em>{t('together.','berkarya.')}</em></span></h2>
    <p>{t('Building a web product or mobile app? Tell me who it’s for, what they need and when you want to launch. I’m also open to frontend roles.','Punya rencana membuat situs atau aplikasi? Ceritakan siapa penggunanya, kebutuhan mereka, dan target peluncurannya. Saya juga terbuka untuk posisi frontend.')}</p>
    <a className="invite" href="https://www.linkedin.com/in/ardli-kafi-murobby-a89a8a19b" target="_blank" rel="noreferrer">{t('Start a conversation','Mulai percakapan')} ↗</a>
   </div>
   <Ticket/>
  </div>
  <footer><span>© 2027 Ardli Kafi Murobby</span><span>Surabaya, Indonesia</span><a href="#top">{t('Back to top','Ke atas')}&ensp;↑</a></footer>
 </section>
 {selected && <dialog className="exhibit" ref={ref} aria-labelledby="exhibit-name"
    onCancel={e=>{e.preventDefault();dismiss()}} onClick={e => {if(e.target === ref.current) dismiss()}}>
    <div data-lenis-prevent="">
     <div className="exhibitBar">
      <small>{selected.n} / {selected.meta}</small>
      <button autoFocus onClick={dismiss}>{t('Close','Tutup')} ×</button>
     </div>
     <ProjectBody key={selected.n} project={selected} Motion={Motion}/>
     <div className="filmNav">
      <button onClick={()=>stepProject(-1)}>← {t('Previous','Sebelumnya')}</button>
      <span>{selected.n} / {projects.length}</span>
      <button onClick={()=>stepProject(1)}>{t('Next project','Berikutnya')} →</button>
     </div>
    </div>
  </dialog>}
 </main>
}
