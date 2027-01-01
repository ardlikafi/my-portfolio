import {useState} from 'react'
import {t} from './language'
import {FiArrowUpRight,FiCheck,FiClock,FiRefreshCw,FiPlus} from 'react-icons/fi'
import {FaChessKnight} from 'react-icons/fa'
import {Scan} from './Scan'
import {pulse} from './WorkArt'
import './samples.css'

function Markets(){
 const [version,refresh]=useState(0)
 const [read,toggle]=useState(false)
 const tick=[['7,215','7,232','7,194'],['7,228','7,240','7,187'],['7,222','7,231','7,203']][version]
 return <><h3>{t('Market snapshot','Ringkasan pasar')}</h3>
 <div className="tickerDemo"><b>IDX</b><strong>{tick[0]}</strong><button onClick={()=>refresh((version+1)%3)}><FiRefreshCw/> {t('Refresh','Perbarui')}</button></div>
 <svg viewBox="0 0 300 54" className="lineDemo"><polyline points={'0,46 21,38 45,42 65,24 102,35 132,14 140,17 160,14 190,27 '+['214,15 238,30 270,16 300,21','214,31 238,12 270,19 300,3','214,18 238,31 270,26 300,12'][version]} fill="none" stroke="currentColor" strokeWidth="2"/></svg>
 <button aria-expanded={read} onClick={()=>toggle(!read)}>LCC Mentorship {read?'−':'+'}</button>
 {read&&<p>{t('Explore the mentoring program while the feed updates. Try refreshing the quote above.','Baca program sambil memantau pasar. Coba perbarui harga di atas.')}</p>}</>
}
function Planner(){
 const [when,plan]=useState('')
 return <><h3>{t('Saved opportunity','Peluang tersimpan')}</h3>
 <div className="sampleRow"><strong>Frontend Engineer</strong> <FiCheck/></div>
 <p>{t('Schedule a portfolio review','Jadwalkan tinjauan portofolio')}</p>
 <div className="sampleChoices">{['10:00','13:30','16:00'].map(v=><button key={v} aria-pressed={v===when} onClick={()=>plan(v)}>{v}</button>)}</div>
 <output><FiClock/> {when?when+' · '+t('Added to today’s plan','Masuk agenda hari ini'):t('Choose a time','Pilih waktu')}</output></>
}
function Research(){
 const [step,next]=useState(0)
 const labels=[t('Locate forehead and eyes','Tandai dahi dan mata'),t('Combine both signals','Gabungkan kedua sinyal'),t('Show scores','Lihat skor'),t('Start over','Ulangi')]
 return <><h3>StressSight</h3><div className="sensor">
 {step<2?<div className="meshView"><Scan frame={step?26:8}/></div>:<div className="nine">{[2,6,8,1,4,7,3,5,9].map(c=><span key={c} className={c===1?'chosen':''}>{c}</span>)}</div>}
 <div>{[t('One video captures two signals. No camera access.','Satu video, dua sinyal. Tanpa mengakses kamera.'),<>rPPG CHROM<br/><b>72 BPM</b>{pulse()}Eye Aspect Ratio<br/><b>16 {t('blinks/min','kedip/menit')}</b></>,<>C2 × O1<br/>72 BPM<br/>16 {t('blinks/min','kedip/menit')}<br/>{t('Case 1','Kasus 1')}</>,<>{t('Stress','Stres')} <b>15%</b><br/>{t('Readiness','Kesiapan')} <b>95%</b></>][step]}</div>
 </div><button onClick={()=>next((step+1)%4)}>{labels[step]} →</button>
 <p>{t('Simulated research data only. No medical interpretation.','Simulasi riset. Skor ini tidak memiliki makna klinis.')}</p></>
}
function Leads(){
 const [rank,setRank]=useState(false)
 const scores=[['A',64],['B',35],['C',98]]
 if(rank)scores.sort((a,b)=>b[1]-a[1])
 return <><h3>{t('Call list','Daftar panggilan')}</h3>{scores.map(([label,score])=><div className="sampleRow" key={label}><b>{label}</b><meter aria-label={label} max="100" value={score}/>{score}%</div>)}
 <button onClick={()=>setRank(!rank)}>{rank?t('Original order','Urutan awal'):t('Rank by probability','Urutkan menurut peluang')}</button></>
}
function Ledger(){
 const [entries,log]=useState([])
 const sum=entries.reduce((a,b)=>a+b,0)
 const rp=v=>'Rp '+v.toLocaleString('id-ID')
 return <><span>{t('Available balance','Saldo tersedia')}</span><h3>{rp(100000-sum)}</h3>
 <div className="ledgerMeter"><i style={{width:sum/1000+'%'}}/></div>
 {[[15000,'Transport'],[25000,t('Lunch','Makan siang')]].map(([cost,label])=><div key={cost} className="sampleRow">
 <span>{label} × {entries.filter(v=>v===cost).length}</span>
 <button aria-label={t("Add ","Tambah ")+label+" "+rp(cost)} disabled={sum+cost>100000} onClick={()=>log([...entries,cost])}><FiPlus/>{rp(cost)}</button></div>)}
 <output>{t('Spent','Total')} {rp(sum)}</output>
 <button disabled={!sum} onClick={()=>log([])}>{t('Reset','Atur ulang')}</button></>
}
function Knight(){
 const [pos,move]=useState(14)
 const valid=n=>Math.abs(n%5-pos%5)*Math.abs(Math.floor(n/5)-Math.floor(pos/5))===2
 return <><h3>{t('Knight practice','Latihan kuda')}</h3>
 <div className="miniBoard">{Array.from({length:25},(_,i)=><button key={i} disabled={!valid(i)} aria-label={'ABCDE'[i%5]+(5-Math.floor(i/5))+(i===pos?t(' knight',' kuda'):'')} onClick={()=>move(i)}>{i===pos?<FaChessKnight/>:valid(i)?'•':''}</button>)}</div>
 <p>{t('Pick a dot to move the knight in an L shape.','Pilih titik untuk melangkahkan kuda membentuk huruf L.')}</p></>
}
function Jobs(){
 const [city,choose]=useState('Surabaya')
 const [min,filter]=useState(false)
 const jobs=[['Surabaya','UI Designer',7],['Surabaya','Developer',10],['Jakarta','UI Designer',11]]
 return <><h3>{t('Open roles','Lowongan')}</h3><div className="sampleChoices">{['Surabaya','Jakarta'].map(v=><button key={v} aria-pressed={city===v} onClick={()=>choose(v)}>{v}</button>)}</div>
 <label><input type="checkbox" checked={min} onChange={()=>filter(!min)}/> ≥ Rp 9.000.000</label>
 {jobs.filter(([town,,pay])=>town===city&&(!min||pay>=9)).map(([,name,pay])=><div key={name} className="sampleRow">{name}<b>Rp {pay}.000.000</b></div>)}</>
}
function Journal(){
 const [journal,select]=useState(null)
 return <><h3>{t('Journal shortlist','Pilihan jurnal')}</h3>
 {['Data Science','Informatics'].map((name,i)=><div className="sampleRow" key={name}><span>{name}<br/>{i?'Rp 500.000':'Rp 750.000'}</span><button aria-label={t("Draft for ","Draf untuk ")+name} aria-pressed={name===journal} onClick={()=>select(name)}>{t('Draft','Draf')} <FiArrowUpRight/></button></div>)}
 {journal&&<output>{t('Dear editor, could you confirm the publication fee for','Yth. Editor, berapa biaya publikasi di')} {journal}?</output>}</>
}
function Stock(){
 const [platform,set]=useState(0)
 const fields=[['Keywords','orange, citrus, fresh'],['Category','Food'],['Description','Fresh orange against a warm backdrop'],['Title','Fresh orange']]
 return <><h3>{t('One image, four forms','Satu foto, empat formulir')}</h3>
 <div className="sampleChoices">{['Shutterstock','Adobe Stock','Pond5','123RF'].map((name,i)=><button key={name} aria-pressed={i===platform} onClick={()=>set(i)}>{name}</button>)}</div>
 <output><b>{fields[platform][0]}</b><br/>{fields[platform][1]}</output>
 <p>{t('Sample output. No API call or upload.','Contoh hasil tanpa panggilan API atau unggahan.')}</p></>
}
function SiteReport(){
 const [screen,setScreen]=useState('splash')
 const [name,setName]=useState('')
 const [email,setEmail]=useState('')
 const [role,setRole]=useState('Supervisor')
 const [done,setDone]=useState([true,true,false,true])
 const [tag,setTag]=useState('Crew')
 const [photos,setPhotos]=useState(12)
 const [note,setNote]=useState('Column C4 ready for pour.')
 const [sent,setSent]=useState(false)
 const modules=[[t('Crew','Pekerja'),'18/20'],[t('Materials','Material'),'6 '+t('records','catatan')],[t('Safety','Keamanan'),done[2]?t('Complete','Selesai'):'2 '+t('checks left','cek tersisa')],[t('Photos','Foto'),photos+' evidence']]
 const pct=Math.round(done.filter(Boolean).length/4*100)
 const toggle=i=>setDone(done.map((v,j)=>j===i?!v:v))
 return <div className="constraaDemo">
  <div className="constraaHead"><span className="constraaLogo"><svg viewBox="0 0 64 48" aria-hidden="true"><path d="M14 30a18 18 0 0 1 12-17v-5h12v5a18 18 0 0 1 12 17H14Z" fill="currentColor"/><path d="M8 34h48l-4 7H12Z" fill="#f97316"/><path d="M18 45 32 18l14 27h-9l-5-10-5 10Z" fill="currentColor"/></svg>Constr<b>AA</b>Reports</span><span>{t('Redesign concept','Konsep redesign')}</span></div>
  <div className="constraaTabs">{[['splash','Splash'],['signup','Sign up'],['today',t('Today','Hari ini')],['capture','Capture'],['handoff','Handoff']].map(([id,label])=><button key={id} aria-pressed={screen===id} onClick={()=>setScreen(id)}>{label}</button>)}</div>
  {screen==='splash'&&<div className="constraaSplash"><span className="constraaLogo"><svg viewBox="0 0 64 48" aria-hidden="true"><path d="M14 30a18 18 0 0 1 12-17v-5h12v5a18 18 0 0 1 12 17H14Z" fill="currentColor"/><path d="M8 34h48l-4 7H12Z" fill="#f97316"/><path d="M18 45 32 18l14 27h-9l-5-10-5 10Z" fill="currentColor"/></svg>Constr<b>AA</b>Reports</span><h3>Built<br/>on site.</h3><p>{t('Daily reporting for supervisors. Clear status, verified evidence, ready to hand off.','Laporan harian untuk supervisor. Status jelas, bukti terverifikasi, siap serah terima.')}</p><button className="constraaCta" onClick={()=>setScreen('signup')}>{t('Get started','Mulai')} →</button><button onClick={()=>setScreen('today')}>{t('I already have an account','Saya sudah punya akun')}</button></div>}
  {screen==='signup'&&<form className="constraaScreen constraaForm" onSubmit={e=>{e.preventDefault();if(name.trim()&&email.includes('@'))setScreen('today')}}><span className="constraaMeta">{t('Create supervisor account','Buat akun supervisor')}</span><h3>Sign up</h3>
   <label>{t('Full name','Nama lengkap')}<input value={name} onChange={e=>setName(e.target.value)} placeholder="M. Keller" autoComplete="name"/></label>
   <label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="supervisor@company.com" autoComplete="email"/></label>
   <label>{t('Role','Peran')}<select value={role} onChange={e=>setRole(e.target.value)}><option>Supervisor</option><option>Project Manager</option><option>Safety Officer</option></select></label>
   <button className="constraaCta" disabled={!name.trim()||!email.includes('@')}>{t('Create account','Buat akun')} →</button>
   <div className="constraaDivider"><span>{t('or continue with','atau lanjut dengan')}</span></div>
   <button type="button" className="constraaGoogle" onClick={()=>{setName('Alex Morgan');setEmail('alex.morgan@buildco.com');setScreen('today')}}><b>G</b> Google</button>
   <output>{name&&email?role+' · '+name:t('Fill name and valid email to continue','Isi nama dan email valid untuk lanjut')}</output></form>}
  {screen==='today'&&<div className="constraaScreen"><span className="constraaMeta">Block A · North Wing · Level 02</span><h3>Block A</h3><div className="constraaProgress"><strong>{pct}%</strong><span>{t('complete','selesai')}</span><i><b style={{width:pct+'%'}}/></i></div>
   {modules.map(([label,value],i)=><button className="constraaRow" key={label} onClick={()=>toggle(i)}><span><b>{label}</b><small>{done[i]?t('Complete','Selesai'):t('Needs review','Perlu dicek')}</small></span><strong>{value}</strong></button>)}
   <button className="constraaCta" onClick={()=>setScreen('handoff')}>{t('Review handoff','Tinjau serah terima')} →</button></div>}
  {screen==='capture'&&<div className="constraaScreen"><div className="constraaPhoto"><span>Block A · Grid B3</span><b>{photos} evidence</b></div>
   <div className="constraaTags">{['Crew','Materials','Safety'].map(v=><button key={v} aria-pressed={tag===v} onClick={()=>setTag(v)}>{v}</button>)}</div>
   <textarea aria-label={t('Capture note','Catatan foto')} value={note} onChange={e=>setNote(e.target.value)} rows="2"/>
   <button className="constraaShutter" aria-label={t('Capture evidence','Ambil bukti foto')} onClick={()=>{setPhotos(photos+1);setDone(done.map((v,i)=>i===3?true:v))}}>●</button>
   <output>{tag} · {note}</output></div>}
  {screen==='handoff'&&<div className="constraaScreen"><span className="constraaMeta">Block A · {pct}%</span><h3>Handoff</h3>
   {modules.map(([label,value],i)=><button className="constraaRow" key={label} onClick={()=>toggle(i)}><span><b>{label}</b><small>{value}</small></span><strong>{done[i]?'✓ Done':'Pending'}</strong></button>)}
   <div className="constraaSign">M. Keller<span>Site supervisor</span></div>
   <button className="constraaCta" disabled={pct<100||sent} onClick={()=>setSent(true)}>{sent?t('Sent to project manager','Terkirim ke manajer proyek'):pct<100?t('Complete safety first','Selesaikan keamanan dulu'):t('Sign and send','Tanda tangan dan kirim')}</button>
   {sent&&<button onClick={()=>{setSent(false);setDone([true,true,false,true]);setPhotos(12);setScreen('splash')}}>{t('Reset demo','Ulangi demo')}</button>}</div>}
 </div>
}
function Guide(){
 const [topic,go]=useState(0)
 return <><h3>Google Cloud Arcade</h3>
 <div className="sampleChoices">{['Lab',t('Points','Poin'),t('Rewards','Hadiah')].map((name,i)=><button key={name} aria-pressed={i===topic} onClick={()=>go(i)}>{name}</button>)}</div>
 <output>{[t('Choose a lab and read the instructions before starting the timer.','Pilih praktik dan baca petunjuk sebelum menjalankan timer.'),t('Check which activities count in your season before planning a badge.','Periksa aktivitas yang dihitung pada periode ini sebelum memilih badge.'),t('Browse previous seasons. Rewards can change between seasons.','Lihat hadiah periode sebelumnya. Hadiah dapat berubah tiap periode.')][topic]}</output></>
}
const samples=[Markets,Planner,Research,Leads,Ledger,Knight,Jobs,Journal,Stock,SiteReport,Guide]
export default function TryProject({number}){
 const Sample=samples[Number(number)-1]
 return <div className={'sample sample'+number}>
  <div className="sampleGlass"><small>{t('Interactive example · Sample data','Simulasi interaktif · Data contoh')}</small><div className="sampleBody"><Sample/></div></div>
 </div>
}
TryProject.propTypes={number:()=>null}
