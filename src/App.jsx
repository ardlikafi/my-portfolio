import {capture,restore,switchLanguage,restorePage,roomURL} from './navigation'
import {FiArrowUpRight,FiArrowDown,FiArrowUp,FiChevronLeft,FiChevronRight,FiChevronDown,FiFileText,FiMail,FiPlus,FiX,FiMenu} from 'react-icons/fi'
import CareerIndex from './CareerIndex'
import {projects,phasesID} from './locale'
import {id,t,home,downloadCV,email} from './language'
import {Expertise,Ticket,ProjectBody} from './Extras'
import {flushSync} from 'react-dom'
import { useLayoutEffect, useCallback, useEffect, useRef, useState } from 'react'
import { workArt } from './WorkArt'
import { signature } from './Prints'
import { FaReact, FaAws } from 'react-icons/fa'
import { SiGooglecloud, SiFlutter, SiJavascript, SiTypescript, SiPython, SiScikitlearn, SiPandas, SiDart, SiSupabase, SiTailwindcss, SiVite, SiGreensock, SiGit } from 'react-icons/si'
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
 ['Tailwind CSS',SiTailwindcss,'#06b6d4'],['Vite',SiVite,'#646cff'],['GSAP',SiGreensock,'#88ce02'],
 ['Git',SiGit,'#f05032'],
 ['Google Cloud',SiGooglecloud,'#4285f4'],['AWS',FaAws,'#ff9900']
]
export default function App(){
 const readPath=()=>projects.find(p=>p.path===location.pathname.replace(/\/$/,''))||null
 const [selected,show]=useState(readPath)
 const [room,setRoom]=useState('')
 const [tryIt,setTry]=useState(!!history.state?.demo)
 const origin=useRef(history.state?.view)
 const ref=useRef(null)
 useLayoutEffect(restorePage,[])
 const setSelected=(p,source)=>{
   if(!selected){
     const view=capture(source || document.activeElement)
     origin.current=view
     history.replaceState({view},'',roomURL(view))
     history.pushState({view,from:home},'',p.path)
   }else history.replaceState({...history.state,demo:false,panelTop:0},'',p.path)
   setTry(false)
   const frame=(source||document.activeElement)?.querySelector('.mount,.hallFrame')
   if(!selected&&frame&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
     frame.style.viewTransitionName='artwork'
     const transition=document.startViewTransition(()=>{
       frame.style.removeProperty('view-transition-name')
       flushSync(()=>show(p))
     })
     transition.ready.catch(()=>{})
   }else show(p)
 }
 useEffect(()=>{
   history.scrollRestoration='manual'
   const sync=()=>{
     const project=readPath()
     const closing=!!ref.current?.open&&!project
     const view=history.state?.view
     flushSync(()=>{show(project);setTry(!!history.state?.demo)})
     if(closing)restore(origin.current,true)
     else if(view)restore(view)
   }
   window.addEventListener('popstate',sync)
   return ()=>window.removeEventListener('popstate',sync)
 },[])
 useEffect(()=>{
   document.title=selected?selected.title+' — Ardli Kafi Murobby':'Ardli Kafi Murobby — Web & Mobile Developer'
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
   const media=matchMedia('(min-width:901px) and (prefers-reduced-motion:no-preference)')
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
 const dismiss=()=>{
   if(history.state?.from===home){history.back();return}
   const view=origin.current
   history.replaceState({view},'',view?roomURL(view):home+'#works')
   flushSync(()=>show(null))
   if(view)restore(view,true)
   else{
     document.getElementById('works').scrollIntoView({behavior:'instant'})
     document.querySelector('.featuredWork button').focus({preventScroll:true})
   }
 }
 const stepProject=dir=>setSelected(projects[(Number(selected.n)-1+dir+projects.length)%projects.length])
 useLayoutEffect(()=>{
   if(!open)return
   const node=ref.current
   node.showModal()
   node.querySelector('.exhibitBar button').focus({preventScroll:true})
   return ()=>node.close()
 },[open])
 useLayoutEffect(()=>{
   if(!selected)return
   const panel=ref.current.querySelector('.study')
   const y=history.state?.panelTop || 0
   panel.scrollTop=y
   if(!y || !tryIt || panel.querySelector('.sample'))return
   const observer=new MutationObserver(()=>{
     if(panel.querySelector('.sample')){panel.scrollTop=y;observer.disconnect()}
   })
   observer.observe(panel,{subtree:true,childList:true})
   return ()=>observer.disconnect()
 },[selected,tryIt])
 const chooseTab=value=>{
   history.replaceState({...history.state,demo:value,panelTop:0},'')
   setTry(value)
   ref.current.querySelector('.study').scrollTop=0
 }
 const trap=e=>{
   if(e.key!=='Tab')return
   const stops=[...e.currentTarget.querySelectorAll('a[href],button:enabled,input:enabled,[tabindex="0"]')].filter(el=>el.getClientRects().length&&!el.closest('[inert]'))
   const edge=e.shiftKey?stops[0]:stops.at(-1)
   if(document.activeElement===edge){
     e.preventDefault()
     ;(e.shiftKey?stops.at(-1):stops[0]).focus()
   }
 }
 const [menu, setMenu] = useState(false)
 const featuredProjects=projects.slice(0,3)
 const collectionProjects=projects.slice(3)
 const [showAll,setShowAll]=useState(!!history.state?.view?.index)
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
    <strong>{p.title}<i aria-hidden="true"><FiPlus/></i></strong><span className="benefit">{p.value}</span></span>
 </button>
 const menuButton = useRef(null)
 return <main>
 <a className="skip" href="#works">{t('Skip to projects','Langsung ke proyek')}</a>
 <nav className="mast" aria-label={t('Main','Utama')} onKeyDown={e=>{
   if(e.key==='Escape'){setMenu(false);menuButton.current.focus()}
 }} onClick={e=>{if(e.target.closest('a'))setMenu(false)}}>
  <a className="logo" href="#top" aria-label="AKM. Ardli Kafi Murobby">AKM<span>.</span></a>
  <button ref={menuButton} aria-expanded={menu} aria-controls="links" onClick={()=>setMenu(!menu)}>{menu?<>{t('Close','Tutup')} <FiX aria-hidden="true"/></>:<>Menu <FiMenu aria-hidden="true"/></>}</button>
  <div id="links" className={menu?'visible':''}>
   <a href="#works">{t('Work','Karya')}</a>
   <a href="#process">{t('Process','Proses')}</a><a href="#about">{t('About','Profil')}</a><a href="#experience">{t('Experience','Pengalaman')}</a><a href="#contact">{t('Contact','Kontak')}</a>
  </div>
  <p className="availability"><span className="availabilityCapsule"><i className="dot" aria-hidden="true"/>{t('Open to work','Siap bekerja')}</span><a className="lang" onClick={switchLanguage} href={(id?'/':'/id')+(room?'#'+room:'')} hrefLang={id?'en':'id'} lang={id?'en':'id'} aria-label={t('EN / ID — Bahasa Indonesia','EN / ID — English')}><b>EN</b> / <b>ID</b></a></p>
 </nav>
 <section id="top" className="entrance">
   <div className="intro">
     <p className="eyebrow"><span/>Web &amp; Mobile Developer</p>
     <h1><span>Ardli</span> <span>Kafi</span> <span>Murobby</span></h1>
     <p className="bio">{t('I build websites and mobile apps, from live market feeds to camera-based research tools.','Saya membuat situs dan aplikasi seluler, dari pemantau pasar saham hingga alat riset berbasis kamera.')}</p>
     <div className="actions">
      <a href="#works">{t('Explore projects','Lihat proyek')} <FiArrowDown aria-hidden="true"/></a>
      <a href="#contact">{t('Get in touch','Hubungi saya')}</a>
     </div>
   </div>
   <div className="hall" role="group" aria-label={t('Selected projects','Proyek pilihan')}>
     <div className="lighting" aria-hidden="true">{[1,2,3].map(i=><span key={i}><i/></span>)}</div>
     {projects.slice(0,3).map((p,i)=><button data-enter key={p.n} aria-haspopup="dialog" onClick={e=>setSelected(p,e.currentTarget)}>
       <span className="hallFrame">{i===0?<img src="/calm.webp" alt={t('Calm Trading market chart','Grafik harga Calm Trading')}/>:workArt(p.n,null,true)}</span>
       <span className="hallCaption"><b>{p.title}</b><em>{p.meta}</em></span>
     </button>)}

   </div>
   <div className="galleryFloor" aria-hidden="true">
     <div/><div><img src="/bench.webp" alt="" width="1536" height="1024"/></div><div/>
   </div>
 </section>
 <section id="works" tabIndex={-1} className="roomWall">
  <header className="worksHeader" data-enter><small>01&ensp;/&ensp;{t('Project gallery','Galeri proyek')}</small>
   <h2><span>{t('Selected','Karya')}</span> <span>{t('Works','Pilihan')}</span></h2>
   <p>{t('11 case studies with interactive demos.','11 studi kasus dengan demo interaktif.')}</p>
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
      disabled={edges[0]}><FiChevronLeft aria-hidden="true"/></button>
    <button type="button" aria-label={t('Next projects','Proyek berikutnya')} onClick={()=>moveRail(1)}
      disabled={edges[1]}><FiChevronRight aria-hidden="true"/></button>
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
    {showAll?t('Hide project index','Tutup indeks'):t('View all projects','Lihat semua proyek')} <FiChevronDown aria-hidden="true"/>
  </button>
  {showAll && <><div className="allIndex" aria-label={t('All projects index','Indeks proyek')}>
   {projects.map(p=><button key={p.n} type="button" aria-haspopup="dialog"
     onClick={e=>setSelected(p,e.currentTarget)}>
    <small>{p.n}</small><strong>{p.title}</strong><span className="indexMeta">{stackIcons(p.stack)}{p.meta}</span><i aria-hidden="true"><FiPlus/></i>
   </button>)}
  </div>
  <aside className="privateWork">
    <small>{t('Additional private work','Proyek privat tambahan')}</small>
    <strong>Puskesmas Reminder</strong>
    <span className="indexMeta">{stackIcons('Node.js · Baileys · SQLite · cron')}{t('WhatsApp automation · No public demo','Otomasi WhatsApp · Tanpa demo publik')}</span>
  </aside></>}
 </section>
 <section id="process" className="roomWall">
  <header data-enter><small>02&ensp;/&ensp;{t('Process','Proses')}</small>
    <h2>{t('How I Work','Cara Kerja')}</h2>
  </header>
  <div className="steps">{phases.map(([title,body,label],i)=>{const PhaseIcon=phaseIcons[i];return <article data-enter key={title}><small>{t('Phase','Tahap')}&ensp;/&ensp;0{i+1}</small><span className="phaseIcon"><PhaseIcon aria-hidden="true"/></span><em>0{i+1}</em><h3>{title}</h3><p>{body}</p><span className="phaseRule" aria-hidden="true"/><small>{label}</small></article>})}</div>
  <Expertise open={setSelected}/>
  <div className="practice"><small>{t('Tools & disciplines','Perangkat dan keahlian')}</small><div className="toolViewport"><div className="toolTrack">{[...tools,...tools].map(([t,Icon,color],i)=><strong className="tool" key={t+i} aria-hidden={i>=tools.length || undefined} style={{'--tool':color}}><Icon aria-hidden="true"/><span>{t}</span></strong>)}</div></div></div>
 </section>
 <section id="about" className="roomWall">
  <header data-enter><small>03&ensp;/&ensp;{t('About','Profil')}</small><h2>{id?<>Di Balik <em>Karya</em></>:<>Behind <em>the</em> Work</>}</h2></header>
  <div className="profile" data-enter>
   <figure><div className="mount">{signature()}</div></figure>
   <div className="identity">
    <h3>Ardli Kafi<br/>Murobby</h3>
    <p>Web &amp; Mobile Developer<br/>Surabaya, Indonesia</p>
    <a href={downloadCV(id?'ID':'EN')} download><FiFileText aria-hidden="true"/> {t('Download CV (EN)','Unduh CV (ID)')}</a>
   </div>
   <div className="bioNote">
    <p>{t('I test the riskiest part of a project first.','Saya menguji bagian yang paling berisiko sejak awal.')}</p>
    <p>{t('For StressSight, I learned to estimate a pulse from changes in skin color. I then combined that signal with blink measurements in a Flutter research app.','Saat membuat StressSight, saya belajar memperkirakan denyut nadi dari perubahan warna kulit. Lalu saya menggabungkan sinyal itu dengan data kedipan mata dalam aplikasi riset berbasis Flutter.')}</p>
    <p>{t('For Calm Trading, the challenge was keeping prices current without interrupting readers. I made the market feed update independently of the rest of the page.','Di Calm Trading, tantangannya adalah menjaga harga saham tetap terkini tanpa mengganggu pembaca. Saya membuat data pasar diperbarui secara terpisah dari isi halaman lainnya.')}</p>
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
     <h3><span className="archiveMark"><img src="/organizations/google.svg" alt="" width="60" height="60" loading="lazy"/></span>Google Skills Arcade</h3>
     <p className="recognition">{t('I ranked first among facilitators after guiding more than 5,400 learners through Google Cloud labs.','Saya meraih peringkat pertama di klasemen fasilitator setelah mendampingi lebih dari 5.400 peserta dalam praktik Google Cloud.')}</p>
     <p>{t('In a community of over 10,000 members, learners often got stuck on the same lab steps. I turned those questions into a web guide covering lab instructions, points and rewards.','Di komunitas dengan lebih dari 10.000 anggota, peserta sering menemui kendala yang sama saat praktik. Saya menyusun panduan web berisi langkah praktik, aturan poin, dan jawaban atas pertanyaan yang sering muncul.')}</p>
     <dl>{[[t('5,400+','5.400+'),t('Learners supported','Peserta yang didampingi')],['480',t('Verified learners with 5+ badges','Peserta terverifikasi dengan 5+ badge')],[t('20,776','20.776'),t('Badges earned by learners','Badge yang diraih peserta')]].map(([n,title])=><div key={n}><dt>{title}</dt><dd>{n}</dd></div>)}</dl>
     <a href={projects[10].url} target="_blank" rel="noreferrer">{t('View the lab guide','Lihat panduan praktik')} <FiArrowUpRight aria-hidden="true"/></a>
    </div>
  </div>
  <CareerIndex/>
 </section>
 <section id="contact" className="roomWall">
  <header data-enter><small>05&ensp;/&ensp;{t('Contact','Kontak')}</small></header>
  <div className="closeout" data-enter>
   <div><h2><span>{t('Let’s work','Mari')}</span> <span><em>{t('together.','berkarya.')}</em></span></h2>
    <p>{t('I’m open to web and mobile development roles and freelance projects. What are you building?','Saya terbuka untuk posisi pengembang web dan aplikasi seluler serta proyek lepas. Apa yang ingin Anda bangun?')}</p>
    <a className="invite" href={'mailto:'+email}><FiMail aria-hidden="true"/> {t('Email me','Kirim email')}</a>
   </div>
   <Ticket/>
  </div>
  <footer><span>© 2027 Ardli Kafi Murobby</span><span>Surabaya, Indonesia</span><a href="#top">{t('Back to top','Ke atas')} <FiArrowUp aria-hidden="true"/></a></footer>
 </section>
 {selected && <dialog className="exhibit" ref={ref} aria-labelledby="exhibit-name" onKeyDown={trap}
    onCancel={e=>{e.preventDefault();dismiss()}} onClick={e => {if(e.target === ref.current) dismiss()}}>
    <div data-lenis-prevent="">
     <div className="exhibitBar">
      <small>{selected.n} / {selected.meta}</small>
      <a className="studyLang" onClick={switchLanguage} href={(id?'':'/id')+'/work/'+selected.slug} hrefLang={id?'en':'id'} aria-label={t('ID — Bahasa Indonesia','EN — English')}>{t('ID','EN')}</a>
      <button onClick={dismiss}>{t('Close','Tutup')} <FiX aria-hidden="true"/></button>
     </div>
     <div className="switcher" role="group" aria-label={t('Preview mode','Mode pratinjau')}>
      <button aria-pressed={!tryIt} onClick={()=>chooseTab(false)}>{t('Overview','Ringkasan')}</button>
      <button aria-pressed={tryIt} onClick={()=>chooseTab(true)}>{t('Try demo','Coba demo')}</button>
     </div>
     <ProjectBody tryIt={tryIt} key={selected.n} project={selected} Motion={Motion}/>
     <div className="filmNav">
      <button onClick={()=>stepProject(-1)}><FiChevronLeft aria-hidden="true"/> {t('Previous','Sebelumnya')}</button>
      <span>{selected.n} / {projects.length}</span>
      <button onClick={()=>stepProject(1)}>{t('Next project','Berikutnya')} <FiChevronRight aria-hidden="true"/></button>
     </div>
    </div>
  </dialog>}
 </main>
}
