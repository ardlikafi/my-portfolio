import {t as tr,id as indo} from './language'
import {workArt,ramp} from './WorkArt'
import {stressPrint} from './StressFilm'
import {FiArrowUpRight,FiCheck,FiCalendar,FiMail,FiCamera,FiLayers,FiMapPin,FiClock} from 'react-icons/fi'
import {FaChessKnight} from 'react-icons/fa'
import './sequences.css'

const stories=indo?[
 ['Pantau pasar','Harga diperbarui otomatis','Lihat program','Baca sambil memantau','Buka program mentoring'],
 ['Simpan peluang','Siapkan tindak lanjut','Atur jadwal','Buka di perangkat lain','Agenda tersinkron'],
 null,
 ['Sebelum menelepon','Hitung peluang deposito','Urutkan prospek','Periksa masukan model','Tanpa data pascapanggilan'],
 ['Catat pengeluaran','Hitung ulang saldo','Lihat grafik kategori','Periksa rincian kategori','Temukan transaksi asal'],
 ['Cari kelas','Tonton materi','Latih langkah kuda','Temukan acara','Dari kelas ke komunitas'],
 ['Cari posisi','Saring hasil','Periksa lowongan','Cek lokasi dan gaji','Lihat perusahaan'],
 ['Cari jurnal','Bandingkan biaya','Pilih jurnal','Hubungi editor','Periksa draf email'],
 ['Analisis via OpenAI API','Buat metadata','Petakan ke formulir','Isi secara massal','Hentikan bila perlu'],
 ['Buat laporan','Catat pekerja dan material','Cek keamanan dan foto','Tinjau kegiatan','Serahkan laporan'],
 ['Ikuti panduan','Simak aturan poin','Lihat hadiah','Cari jawaban','Kembali ke praktik']
]:[
 ['Track the market','Prices refresh in place','Explore the program','Read while prices update','A direct path to mentorship'],
 ['Save an opportunity','Prepare a follow-up','Schedule the review','Pick up on another screen','One plan, synced in real time'],
 null,
 ['Before the first call','Rank by deposit likelihood','Prioritize outreach','Check the model inputs','No post-call data needed'],
 ['Log an expense','Recalculate the balance','Track spending by category','See the category breakdown','Trace a cost to its source'],
 ['Find a course','Watch a lesson','Practice a knight move','Discover community events','From lessons to live play'],
 ['Search by role','Narrow the search','Inspect the vacancy','Check location and pay','Explore the employer'],
 ['Find journals','Compare scope and fees','Select a journal','Use the editorial contact','Review before sending'],
 ['Analyze with the OpenAI API','Generate stock metadata','Match contributor forms','Auto-fill the batch','Stop when you need to'],
 ['Start a daily report','Record crew and materials','Add safety checks and photos','Review the day on site','One record for the team'],
 ['Follow a lab tutorial','Check the points rules','Explore past rewards','Find a common question','Get back to the lab']
]
// The original sequence keeps its timing relationships. The second act
// demonstrates the consequence of the interaction, then returns to frame 0.
const intro=[270,270,360,240,210,225,210,255,210,255,240]
export const frames=[540,540,600,510,480,510,480,525,510,525,510]
const enter=(t,start=0)=>{
 const progress=ramp(t,start,start+.13)
 return {opacity:progress,translate:'0 '+(1-progress)*22+'px'}
}
function detail(id,t){
 const a=ramp(t,.12,.48),b=ramp(t,.48,.72)
 switch(id){
 case '01':return <>
  <span className="tape"><i/> IDX <svg viewBox="0 0 132 34"><path d="M1 30L14 20 25 24 37 16 51 19 66 10 87 21 103 12 114 16 130 3" pathLength="1" strokeDasharray="1" strokeDashoffset={1-a} fill="none" stroke="currentColor" strokeWidth="3"/></svg>{a===1?tr('Updated','Terkini'):tr('Refreshing','Memuat')}</span>
  <span className="pane program"><span>Calm Trading</span><strong>LCC Mentorship</strong><span className="actionLine" style={enter(t,.44)}>{tr('View program','Lihat program')} <FiArrowUpRight/></span></span>
 </>
 case '02':return <>{[tr('Workspace','Ruang kerja'),tr('Planner','Agenda')].map((title,j)=><span key={title} className={'pane sync sync'+j}>
  <FiCalendar/> {title}<strong>{tr('Portfolio','Tinjau')}<br/>{tr('review','portofolio')}</strong><span style={enter(t,j*.31+.08)}><FiClock/> 10:00</span>
 </span>)}<span className="seal" style={enter(t,.54)}><FiCheck/> {tr('Changes synced','Tersinkron')}</span></>
 case '04':return <span className="pane inputs"><strong>{tr('Before outreach','Sebelum menelepon')}</strong>
  {[tr('Customer profile','Profil nasabah'),tr('Campaign history','Riwayat promosi'),tr('Call duration','Durasi telepon')].map((label,i)=><span className="actionLine" key={label} style={enter(t,i*.15+.06)}>{label}<b className={i===2?'excluded':''}>{i===2?tr('Excluded','Dihapus'):tr('Available','Ada')}</b></span>)}
 </span>
 case '05':return <span className="pane expenses">
   <span className="wheel" style={{background:'conic-gradient(#07624b '+a*100+'%,#188d6c33 0)'}}><b>Rp<br/>15.000</b></span>
   <span><span>{tr('Today','Hari ini')}</span><strong>Transport</strong><span style={enter(t,.44)}>{tr('1 transaction','1 transaksi')}</span></span>
 </span>
 case '06':return <><span className="eventPiece"><FaChessKnight/></span><span className="pane event"><span>{tr('Community','Komunitas')}</span><strong>{tr('Chess events','Acara catur')}</strong>
 <span className="actionLine" style={enter(t,.41)}><FiCalendar/> {tr('Event details','Detail acara')} <FiArrowUpRight/></span></span></>
 case '07':return <span className="pane listing"><span>{tr('Job search','Lowongan')}</span><strong>UI Designer</strong><span className="where" style={enter(t,.1)}><FiMapPin/> Surabaya <b style={enter(t,.26)}>{tr('Salary filter','Filter gaji')} ✓</b></span>
  <span className="actionLine" style={enter(t,.5)}>{tr('Company profile','Profil perusahaan')} <FiArrowUpRight/></span></span>
 case '08':return <span className="pane draft"><span><FiMail/> {tr('Email draft','Draf email')}</span><strong>{tr('Publication inquiry','Biaya publikasi')}</strong>
  <span>{tr('To the editorial team,','Yth. Tim Editor,')}</span><span>{tr('Could you confirm the publication fee?','Berapa biaya publikasinya?').slice(0,Math.round(38*ramp(t,.06,.61)))}<i/></span></span>
 case '09':return <span className="pane batch"><span>Adobe Stock Contributor</span><strong>{t<.61?tr('Filling metadata','Isi metadata'):tr('Batch stopped','Proses berhenti')}</strong>
  <span className="files">{['01','02','03','04'].map((key,i)=><span key={key}>{t>.12+i*.19&&i<3?<FiCheck/>:key}</span>)}</span>
  <span className="betweenLine"><span>{Math.min(3,Math.max(0,1+Math.floor((t-.12)/.19)))}{tr(' of 4 files',' dari 4 file')}</span><b>{t<.61?tr('Stop','Stop'):tr('Stopped','Berhenti')}</b></span>
 </span>
 case '10':return <><span className="pane record"><FiLayers/> {tr('Site diary','Jurnal proyek')}<strong>{tr('Daily report','Laporan harian')}</strong>
  {[tr('Crew & materials','Pekerja & bahan'),tr('Safety checks','Keamanan'),tr('Site photos','Foto lokasi')].map((label,i)=><span key={label} style={enter(t,.08+i*.16)}><FiCheck/> {label}</span>)}</span>
  <span className="pane snapshot" style={enter(t,.42)}><FiCamera/>{tr('Site photos','Foto lokasi')}</span></>
 case '11':return <span className="pane guidePage"><span>Arcade / FAQ</span><strong>{tr('Where do I start?','Mulai dari mana?')}</strong>
   <span className="answer" style={{clipPath:'inset(0 0 '+(1-a)*100+'% 0)'}}>{tr('Open the lab tutorial and follow the steps in order.','Buka panduan praktik dan ikuti langkahnya.')}</span>
   <span className="actionLine" style={{opacity:b}}>{tr('Lab tutorials','Panduan praktik')} <FiArrowUpRight/></span></span>
 }
}

export function film(id,f){
 const i=Number(id)-1,t=f/(frames[i]-1)
 if(id==='03')return stressPrint(f)
 const phase=t<.17?0:t<.37?1:t<.59?2:t<.77?3:4
 const lift=ramp(t,[0,.17,.37,.59,.77][phase],[.03,.2,.4,.62,.8][phase])
 const turn=ramp(t,.548,.616),reset=ramp(t,.943,1)
 const progress=Math.min(1,t/.59)
 const second=(t-.57)/.42
 return <span className={'walk walk'+id}>
  {(turn<1||reset>0)&&<span className="scene" style={{
   transform:reset>0?'perspective(840px) rotateY(-9deg) scale(1.07)':`perspective(840px) rotateY(${-9+12*ramp(progress,0,.7)}deg) scale(${1.07+.04*Math.sin(progress*5)})`
  }}>{workArt(id,reset>0?0:Math.round((intro[i]-1)*progress))}</span>}
  {turn>0&&<span className={'outcome s'+id} style={{opacity:turn*(1-reset)}}>
   <span className="outcomeBody" style={{transform:`perspective(950px) translateY(${(1-turn)*70}px) rotateX(${(1-turn)*14}deg) rotateY(${8-12*second}deg) scale(${.94+.07*second})`}}>
    {detail(id,second)}
   </span>
  </span>}
  <span className="filmLabel">
   <span>0{phase+1}</span><span style={{opacity:(.35+.65*lift)*(1-reset),translate:'0 '+(1-lift)*10+'px'}}>{stories[i][phase]}</span>
  </span>
 </span>
}
