import {useState,lazy,Suspense} from 'react'
import {id,t,email} from './language'
import {projects} from './locale'
import {stackIcons,stackLogos} from './Stack'
import {workArt} from './WorkArt'
import {FiPlus,FiChevronRight,FiArrowUpRight,FiCheck,FiCopy,FiMail,FiLayers,FiSmartphone,FiCpu,FiEye,FiDatabase,FiFilm} from 'react-icons/fi'
import {FaLinkedin,FaGithub} from 'react-icons/fa'
const TryProject=lazy(()=>import('./TryProject'))

function Copy({value,label}){
 const [status,update]=useState('')
 async function copy(){
  try{await navigator.clipboard.writeText(value);update('ok')}
  catch{update('manual')}
  setTimeout(()=>update(''),status==='manual'?12000:4000)
 }
 return <span className="copyWrap"><button type="button" className="copyBtn" onClick={copy} aria-live="polite">{status==='ok'?<><FiCheck/>{t('Copied','Tersalin')}</>:<><FiCopy/>{label}</>}</button>
  {status==='manual'&&<input aria-label={label} onFocus={e=>e.target.select()} readOnly value={value}/>}</span>
}
Copy.propTypes={value:()=>null,label:()=>null}
export function Ticket(){
 function tilt(e){
  if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion:reduce)').matches)return
  const r=e.currentTarget.getBoundingClientRect()
  const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
  e.currentTarget.style.setProperty('--tilt','perspective(900px) rotateX('+(y-.5)*-10+'deg) rotateY('+(x-.5)*12+'deg)')
  e.currentTarget.style.setProperty('--glint',x*100+'%')
 }
 return <div className="pass" onPointerMove={tilt} onPointerLeave={e=>e.currentTarget.removeAttribute('style')}>
  <div><small>Ardli Kafi Murobby&ensp; / &ensp;{t('Contact','Kontak')}</small>
   <a href={'mailto:'+email}><FiMail aria-hidden="true"/>Email <span/></a>
   <div className="address"><span>{email}</span><Copy value={email} label={t('Copy email','Salin email')}/></div>
   <a href="https://www.linkedin.com/in/ardli-kafi-murobby-a89a8a19b" target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true"/>LinkedIn <span><FiArrowUpRight aria-hidden="true"/></span></a>
   <a href="https://github.com/ardlikafi" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true"/>GitHub <span><FiArrowUpRight aria-hidden="true"/></span></a>
   <small>Web &amp; Mobile Developer</small></div>
   <aside aria-hidden="true">AKM<div/>01</aside>
 </div>
}

const disciplines=[
 [FiLayers,'Frontend',0,'Next.js · TypeScript · Framer Motion','#38604e',t('I refreshed market data independently so the rest of the page stays still.','Saya memperbarui data pasar secara terpisah agar isi halaman tetap stabil.')],
 [FiSmartphone,'Mobile',4,'Flutter · Firestore · fl_chart','#126951',t('I built the balance and category charts around the same ledger. One expense changes both.','Saya memakai satu sumber transaksi untuk saldo dan grafik kategori. Satu pengeluaran mengubah keduanya.')],
 [FiCpu,t('AI & automation','AI & otomasi'),8,'OpenAI API · Chrome Manifest V3','#953e19',t('I mapped one generated description to four different contributor forms and added a stop control for batch runs.','Saya memetakan hasil API ke empat formulir dan menambahkan kontrol untuk menghentikan pengisian massal.')],
 [FiEye,t('Computer vision','Visi komputer'),2,'Flutter · Dart · ML Kit Face Mesh','#205466',t('I used facial landmarks to locate the forehead and eyelids, then traced both signals through a decision matrix.','Saya melacak dahi dan kelopak mata melalui titik wajah, lalu memadukan sinyalnya dalam matriks keputusan.')],
 [FiDatabase,t('Data integration','Integrasi data'),1,'React · TypeScript · Supabase Realtime','#413275',t('I connected notes, opportunities and daily tasks across open sessions with Supabase Realtime.','Saya menghubungkan catatan, peluang, dan tugas lintas sesi dengan Supabase Realtime.')],
 [FiFilm,t('Motion design','Animasi UI'),2,'Remotion · React · GSAP','#6b2531',t('For this portfolio, I choreographed a 3D scan, two signal traces and a 3 × 3 matrix into a 20-second explanation.','Untuk portofolio ini, saya merangkai pemindaian 3D, dua grafik sinyal, dan matriks 3 × 3 dalam animasi 20 detik.')]
]
export function Expertise({open}){
 const [active,select]=useState(0)
 const [Icon,name,index,stack,accent,copy]=disciplines[active],p=projects[index]
 return <div className="skillsRoom" id="skills">
  <h3>{t('Beyond the','Di Balik')} <em>{t('Interface','Antarmuka')}</em></h3>
  <div className="skillLayout">
   <div className="skillList">{disciplines.map(([,title],i)=><button aria-pressed={active===i} onClick={()=>select(i)} key={title}><small>0{i+1}</small>{title}<span aria-hidden="true"><FiChevronRight/></span></button>)}</div>
   <div className="skillFrame" style={{'--tone':accent}}>
    <div className="skillSample" key={active} aria-live="polite">
     <div className="glassModel" aria-hidden="true"><i/><i/><i><Icon/></i></div>
     <div><small>0{active+1} / {name}</small>{stackIcons(stack)}<p>{copy}</p>
      <button aria-haspopup="dialog" onClick={()=>open(p)}>{p.title} <FiPlus aria-hidden="true"/></button></div>
    </div>
   </div>
  </div>
 </div>
}
Expertise.propTypes={open:()=>null}

export function ProjectBody({project:p,Motion}){
 const [tryIt,setTry]=useState(false)
 const other=(id?'':'/id')+'/work/'+p.slug
 return <div className="study">
   <div className="exhibitBody">
    <div className="demoCol">
     <div className="switcher" role="group" aria-label={t('Preview mode','Mode pratinjau')}>
      <button aria-pressed={!tryIt} onClick={()=>setTry(false)}>{t('Overview','Ringkasan')}</button>
      <button aria-pressed={tryIt} onClick={()=>setTry(true)}>{t('Try demo','Coba demo')}</button>
     </div>
     {tryIt?<Suspense fallback={<p>{t('Loading demo…','Memuat demo…')}</p>}><TryProject number={p.n}/></Suspense>:<div className="cinema">
       {workArt(p.n)}{Motion&&<Motion project={p.n}/>}
     </div>}
    </div>
    <div className="projectText">
     <h2 id="exhibit-name">{p.title}</h2>
     <p className="valueLine">{p.value}</p>
     {stackLogos(p.stack)}
     {p.url&&<a href={p.url} target="_blank" rel="noreferrer">{p.linkLabel} <FiArrowUpRight aria-hidden="true"/></a>}
     {p.n==='04'&&<a href="https://github.com/ardlikafi/predictive-lead-scoring-for-banking-sales-machine-learning" target="_blank" rel="noreferrer">Model <FiArrowUpRight aria-hidden="true"/></a>}
    </div>
   </div>
   <div className="caseText">
    {[[t('Challenge','Tantangan'),p.challenge],[t('What I built','Kontribusi saya'),p.detail],[t('Outcome','Hasil'),p.result]].map(([k,v],i)=><div key={k}><h3><span>0{i+1}</span>{k}</h3><p>{v}</p></div>)}
   </div>
   <div className="shareStudy"><Copy value={location.origin+p.path} label={t('Copy project link','Salin tautan proyek')}/><a href={other} hrefLang={id?'en':'id'}>{t('Bahasa Indonesia','English')}</a></div>
 </div>
}
ProjectBody.propTypes={project:()=>null,Motion:()=>null}
