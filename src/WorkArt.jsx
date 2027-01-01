import {t as tr,id as indo} from './language'
import {Scan} from './Scan'
import {FiArrowUpRight,FiCheck,FiBookmark,FiBriefcase,FiCalendar,FiClock,FiSearch,FiPlay,FiMail,FiCopy,FiCamera,FiAward,FiLayers,FiMapPin,FiArrowDownLeft,FiFileText} from 'react-icons/fi'
import {FaChessKnight} from 'react-icons/fa'

export const ramp=(f,a,b)=>{
 const t=Math.max(0,Math.min(1,(f-a)/(b-a)))
 return t*t*(3-2*t)
}
const map=(items,fn)=>items.map((label,i)=><span key={label}>{fn(label,i)}</span>)
const num=n=>Math.round(n).toLocaleString('id-ID')
export function pulse(t=1){
 return <svg className="pulse" viewBox="0 0 180 40" fill="none">
  <path stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-t}
   d="M1 21h10q4 0 7-7l5 12 5-23 6 33 5-15h12q6-12 11 0h9q4 0 7-7l5 12 5-23 6 33 5-15h12q6-12 11 0h9q4 0 7-7l5 12 5-23 6 33 5-15h20"/>
 </svg>
}

function market(f){
 const step=ramp(f,30,108),join=ramp(f,147,184)
 return <>
  <span className="marketScene" />
  <span className="glaze quotes" style={{transform:'translateY('+(-15*join)+'%) rotate(-4deg)'}}>
   <span className="ticker"><span className="live" />{tr('Market watch','Pantau pasar')} <FiArrowUpRight/></span>
   <svg viewBox="0 0 300 95" fill="none">
    {[20,48,76].map(y=><path key={y} d={'M1 '+y+'h298'} stroke="#173d2b22"/>)}
    <path d="M2 81L19 73 31 74 46 58 57 62 68 53 80 65 91 56 102 58 118 37 130 29 140 35 151 25 160 28 172 40 184 37 196 49 215 35 233 32 245 17 251 21 272 14 279 20 296 4" stroke="#185b3d" strokeWidth="3" pathLength="1" strokeDasharray="1" strokeDashoffset={.75*(1-step)}/>
   </svg>
   <span className="between">IDX <span>{step===1?tr('Just updated','Terkini'):tr('Updating…','Memuat…')}</span></span>
  </span>
  <span className="glaze join" style={{transform:'translateY('+((1-join)*185)+'%) rotate(2deg)'}}>{tr('Explore mentorship','Lihat mentoring')} <FiArrowUpRight/></span>
 </>
}

function desk(f,poster=false){
 const planned=poster?0:ramp(f,187,228)
 const notes=poster?1:ramp(f,57,89),today=poster?1:ramp(f,129,165)
 return <>
  <span className="deskLight"/>
  {poster&&<span className="royal">King Ardli<br/><em>Room</em></span>}
  <span className="agenda">
   <span className="sheet backSheet"><FiBookmark/> {tr('Saved opportunities','Peluang tersimpan')}</span>
   <span className="sheet midSheet" style={{opacity:notes,translate:(1-notes)*22+"% 0"}}><FiFileText/> {tr('Personal notes','Catatan pribadi')}</span>
   <span className="sheet topSheet" style={{opacity:today,transform:'translateY('+((1-today)*80-8*planned)+'%)'}}>
    <span><FiCalendar/> {tr('Today','Hari ini')}</span>
    <span className="taskName">{tr('Portfolio review','Tinjau portofolio')}</span>
    <span className="between"><span><FiClock/> 10:00</span><span className="done" style={{opacity:planned}}><FiCheck/></span></span>
   </span>
  </span>
 </>
}
export function mobileScan(f,poster=false,still=false){
 return <>
  {poster&&<span className="signalBrand">StressSight</span>}
  <span className="device">
   <span className="lens"/><span className="scanText">{tr('Face scan','Pindai wajah')}</span>
   <Scan frame={f} still={still}/>
   <span className="phonePulse">{pulse()}</span>
   <span className="scanDot"/>
  </span>
  <span className="glaze reading"><span>{tr('Pulse','Denyut')}</span><strong>72 <em>BPM</em></strong>{pulse()}</span>
 </>
}

function leads(f){
 const s=ramp(f,53,120)
 return <span className="glaze leadSheet">
  <span className="between"><b>{tr('Call priority','Prioritas')}</b><FiBriefcase/></span>
  <span className="ranking">{map(['Lead A','Lead B','Lead C'],(label,i)=>
   <span className="lead" style={{transform:'translateY('+([1,1,-2][i]*s*100)+'%)'}}>
    <span>{label}</span><span className="bar"><span style={{width:([64,35,98][i])+'%'}}/></span><b>{['02','03','01'][i]}</b>
   </span>)}</span>
 </span>
}
function cash(f){
 const spend=ramp(f,70,105)
 return <>
  <span className="device ledger"><span className="lens"/><b>J-Cash</b><span>{tr('Balance','Saldo')}</span>
   <strong>Rp {num(100000-15000*spend)}</strong>
   <span className="bars">{[63,37,95,50,72,62,78,48].map((h,i)=><span key={i} style={{height:h*(.24+.76*ramp(f,26+i*5,68+i*5))+'%'}}/>)}</span>
   <span>{tr('Expenses','Pengeluaran')}</span>
  </span>
  <span className="glaze charge" style={{translate:'0 '+60*(1-ramp(f,15,53))+'%'}}><FiArrowDownLeft/> Transport <b>−15.000</b></span>
 </>
}
function course(f){
 return <>
  <span className="board"><FaChessKnight style={{translate:(-38+38*ramp(f,112,155))+'% '+(80-80*ramp(f,112,155))+'%'}}/></span>
  <span className="glaze lesson"><FiPlay/><b>{tr('Chess lessons','Kelas catur')}</b><span className="timebar"><span style={{width:100*ramp(f,0,200)+'%'}}/></span></span>
 </>
}
function jobs(f){
 const q=ramp(f,14,80),v=ramp(f,93,135)
 return <>
  <span className="jobSearch glaze"><FiSearch/> {'UI Designer'.slice(0,Math.ceil(q*11))}</span>
  <span className="vacancy" style={{translate:'0 '+(1-q)*13+'%'}}>
   <span className="between"><b>UI Designer</b><FiBookmark/></span>
   <span><FiMapPin/> Surabaya</span>
   <span style={{opacity:v}}>{tr('View company','Lihat perusahaan')} <FiArrowUpRight/></span>
  </span>
 </>
}
function journal(f){
 return <><span className="paperStack"><span>SINTA</span><b>{tr('Journal index','Indeks jurnal')}</b>
  {map(indo?['Cakupan','Kontak editor','Biaya publikasi']:['Scope','Editorial contact','Publication fee'],(label,i)=><span>{label}<FiCheck style={{opacity:ramp(f,24+i*32,45+i*32)}}/></span>)}</span>
  <span className="glaze mail" style={{opacity:ramp(f,125,165)}}><FiMail/> {tr('Prepare email','Buat email')}</span></>
}
function stock(f){
 const fill=ramp(f,118,140)
 return <>
  <span className="photo"><span className="fruit"/></span>
  <span className="glaze tags" style={{opacity:1-fill,translate:-35*fill+"% 0"}}><span className="between"><b>OpenAI API</b><FiCopy/></span>
   <span className="stockTitle">Fresh orange</span><span>{['orange','citrus','fresh'].map((t,i)=><span key={t} style={{opacity:ramp(f,28+22*i,44+22*i)}}>{t}</span>)}</span>
  </span>
  {fill>0&&<span className="glaze destinations" style={{opacity:fill,translate:(1-fill)*20+"% 0"}}>
   <b>{tr('Contributor forms','Formulir')}</b>
   {map(['Shutterstock','Adobe Stock','Pond5','123RF'],(name,i)=><>{name}<FiCheck style={{opacity:ramp(f,137+i*11,149+i*11)}}/></>)}
  </span>}
 </>
}
function report(f){
 return <>
  <span className="blueprint"/>
  <span className="glaze report">
   <span className="between"><b>{tr('Site diary','Jurnal proyek')}</b><FiCamera/></span>
   {map(indo?['Pekerja','Bahan','Keamanan','Foto']:['Crew','Materials','Safety','Photos'],(label,i)=><span><FiCheck style={{opacity:ramp(f,16+i*34,42+i*34)}}/>{label}</span>)}
  </span>
 </>
}
function portal(f){
 const i=f<66?0:f<125?1:2
 return <>
  <span className="guide"><b>Arcade</b><span>{tr('Facilitator guide','Panduan peserta')}</span>
   {map(indo?['Panduan','Aturan poin','Hadiah']:['Lab tutorials','Points guide','Rewards'],(label,j)=><span className={i===j?'chosen':''}>{[<FiLayers key="a"/>,<FiFileText key="b"/>,<FiAward key="c"/>][j]}{label}</span>)}
  </span>
  <span className="medal"><FiAward/></span>
 </>
}
const scenes=[market,desk,mobileScan,leads,cash,course,jobs,journal,stock,report,portal]
export function workArt(id,frame=null,poster=false){
 const f=frame??[111,182,27,145,115,93,150,175,105,157,151][+id-1]
 return <span className={'studio s'+id+(poster?' poster':'')} aria-hidden="true">
  <span className="set">{scenes[+id-1](f,poster,frame==null)}</span>
 </span>
}
