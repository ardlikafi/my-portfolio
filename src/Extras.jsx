import {useState,lazy,Suspense} from 'react'
import {t,email} from './language'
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
 [FiLayers,'Frontend',0,'Next.js · TypeScript · Framer Motion','#38604e',t('I made stock prices refresh every minute without reloading the page or moving the reader’s place.','Saya mengatur agar harga saham diperbarui tiap menit tanpa menggeser halaman yang sedang dibaca.')],
 [FiSmartphone,'Mobile',4,'Flutter · Cloud Firestore · Provider · fl_chart','#126951',t('I used the same transaction records for the balance and spending chart. Logging a purchase updates both.','Saldo dan grafik pengeluaran memakai data transaksi yang sama. Begitu pengguna mencatat belanja, keduanya langsung berubah.')],
 [FiCpu,t('AI & automation','AI dan otomatisasi'),8,'JavaScript · OpenAI API · GPT-4o mini · Chrome Manifest V3','#953e19',t('I adapted the OpenAI output to four different forms and added a button to stop a batch for review.','Saya menyesuaikan hasil dari API OpenAI dengan formulir di empat platform. Pengguna bisa menghentikan proses untuk memeriksa isinya.')],
 [FiEye,t('Computer vision','Visi komputer'),2,'Flutter · Dart · MediaPipe Face Mesh','#205466',t('I tracked changes in forehead color and eyelid movement, then combined the two signals in a 3 × 3 matrix.','Saya melacak perubahan warna kulit di dahi dan gerakan kelopak mata, lalu menggabungkan kedua sinyal dalam matriks 3 × 3.')],
 [FiDatabase,t('Data integration','Integrasi data'),1,'React · TypeScript · Supabase Realtime','#413275',t('I used Supabase Realtime to keep notes, opportunities and daily tasks in sync across devices.','Dengan Supabase Realtime, perubahan pada catatan, peluang, dan tugas harian langsung terlihat di perangkat lain.')],
 [FiFilm,t('Motion design','Animasi UI'),2,'Remotion · React · GSAP','#6b2531',t('I used Remotion to show how StressSight goes from a face scan to two signals and a pair of research scores.','Saya membuat animasi dengan Remotion untuk menjelaskan cara StressSight mengolah rekaman wajah hingga menghasilkan dua skor penelitian.')]
]
export function Expertise({open}){
 const [active,select]=useState(history.state?.view?.skill ?? 0)
 const [Icon,name,index,stack,accent,copy]=disciplines[active],p=projects[index]
 return <div className="skillsRoom" id="skills">
  <h3>{t('Inside the','Di Balik')} <em>{t('Projects','Proyek')}</em></h3>
  <div className="skillLayout">
   <div className="skillList">{disciplines.map(([,title],i)=><button aria-pressed={active===i} onClick={()=>select(i)} key={title}><small>0{i+1}</small>{title}<span aria-hidden="true"><FiChevronRight/></span></button>)}</div>
   <div className="skillFrame" style={{'--tone':accent}}>
    <div className="skillSample" key={active} aria-live="polite">
     <div className="glassModel" aria-hidden="true"><i/><i/><i><Icon/></i></div>
     <div><small>0{active+1} / {name}</small>{stackIcons(stack)}<p>{copy}</p>
      <button aria-haspopup="dialog" onClick={e=>open(p,e.currentTarget)}>{p.title} <FiPlus aria-hidden="true"/></button></div>
    </div>
   </div>
  </div>
 </div>
}
Expertise.propTypes={open:()=>null}

export function ProjectBody({project:p,Motion,tryIt}){
 return <div className="study" tabIndex={0} role="region" aria-label={t('Project details','Detail proyek')}>
   <div className="exhibitBody">
    <div className="demoCol">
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
    {[[t('Challenge','Tantangan'),p.challenge],[t('My contribution','Kontribusi saya'),p.detail],[t('Outcome','Hasil'),p.result]].map(([k,v],i)=><div key={k}><h3><span>0{i+1}</span>{k}</h3><p>{v}</p></div>)}
   </div>
   <div className="shareStudy"><Copy value={location.origin+p.path} label={t('Copy project link','Salin tautan proyek')}/></div>
 </div>
}
ProjectBody.propTypes={tryIt:()=>null,project:()=>null,Motion:()=>null}
