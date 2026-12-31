export const stressFrames=360
export const calmFrames=420
export const kingFrames=420
export const salesFrames=420
export const jcashFrames=420
export const sentientFrames=420
export const pasaFrames=420
export const sintaFrames=420
export const metaFrames=420
export const constrFrames=420
export const arcadeFrames=420
const stories = {
 '01': {
  steps:[
   ['The website, on stage','Hero and live ticker, large and clear'],
   ['Kenapa Harus Saham?','A journey path turns reasons into a story'],
   ['Kisah Perjalanan Mas Jo','Timeline dots carry the founder story'],
   ['Mari Tumbuh Bersama Kami','The chart closes with proof, not promises'],
   ['Calm Trading','Keep calm and grow together']
  ]
 },
 '02': {
  steps:[
   ['Home, at a glance','The whole workspace opens in one view'],
   ['Opportunities','Roles worth pursuing, kept current'],
   ['Daily System','Body, mind, skill and life in one rhythm'],
   ['Catatan & synced','Notes and autosave keep every device in step'],
   ['King Ardli Room','One room for the whole day']
  ]
 },
 '04': {steps:[
   ['41,188 customers, scored','UCI Bank Marketing becomes a priority queue'],
   ['SalesLead portal','Next.js dashboard for banking sales teams'],
   ['API + ML service','Express, PostgreSQL, Redis and FastAPI'],
   ['Call smarter','Gemini guides, call logs and bulk assignment'],
   ['Predictive SalesLead','From model score to sales action']]},
 '05': {steps:[
   ['J-Cash','Personal finance, realtime in your pocket'],
   ['Balance that updates itself','Transactions, categories and savings in Firestore'],
   ['See the pattern','Trend, pie chart and custom filters'],
   ['Notes and reminders','Every transaction keeps its story'],
   ['J-Cash','Flutter finance with Firestore realtime']]},
 '06': {steps:[
   ['Sentient Chess','A modern chess community in one app'],
   ['Learn between games','Courses, video lessons and articles'],
   ['Event, course, article, shop','Everything around the board, organised'],
   ['Your chess profile','Firebase login, Google Sign-In and subscriptions'],
   ['Sentient Chess','Flutter chess, built for community']]},
 '07': {steps:[
   ['Platform Skill dan Jasa','Find skills, services and work in one place'],
   ['Lowongan, terkurasi','Companies and roles with salary ranges'],
   ['Layanan terbaik','Professional services for every project'],
   ['Masuk dan mulai','Login, register and explore companies'],
   ['PASA','Skill dan jasa, satu platform']]},
 '08': {steps:[
   ['SINTA journals, harvested','Scrape journals, contacts and APC fees'],
   ['From pages to a table','Pandas cleans what BeautifulSoup finds'],
   ['Email, ready to send','SMTP mailer for journal outreach'],
   ['Built for journal hunting','Streamlit app, deployable to the cloud'],
   ['SINTA Journal Scrapper','Find journals. Contact editors.']]},
 '09': {steps:[
   ['Metadata, generated','For Shutterstock, Adobe Stock and more'],
   ['One popup, every field','Title, description and keywords filled'],
   ['Tags that sell the asset','Stock-ready metadata in seconds'],
   ['Built into the browser','Chrome extension: popup, content, background'],
   ['Metadata Extension','Upload more. Type less.']]},
 '10': {steps:[
   ['ConstrAAReports','Construction project records, structured'],
   ['Laporan harian lapangan','Progress, weather, obstacles, materials'],
   ['Analisis Kurva-S','Planned versus actual, at a glance'],
   ['Redirect page, secure auth','Supabase email confirmation handled'],
   ['ConstrAAReports','Catat proyek. Pantau deviasi.']]},
 '11': {steps:[
   ['Web Arcade Fasil','Portal fasilitator Google Cloud Arcade'],
   ['Cara main, jelas','Labs, points and milestones explained'],
   ['Cek poin dan strategi','Scoreboard thinking for every player'],
   ['Galeri swag dan QnA','Rewards, answers and community'],
   ['Web Arcade Fasil','Belajar cloud. Klaim swag.']]},
 '03': {
  steps:[
   ['Frame your face','Use the front camera'],
   ['Read two signals','Forehead color changes and eyelid motion'],
   ['3 × 3 decision matrix','Match the pulse row to the eye column'],
   ['Stress estimate · 15%','Demo result · Readiness 95% · Research only']
  ]
 }
}

const stressFace='data:image/webp;base64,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'
const ease = x=>1-(1-Math.max(0,Math.min(1,x)))**3
// Safe-grid stage: browser owns the upper zone, caption owns the lower
// band, nothing shares space. No floor type, no corner overlays.
function stage({f,poster,chapter,t,cuts,total,title,detail,bg,glow,accent,word,url,children,closing,premium}){
 const end=chapter===4
 const pop=poster?1:.96+.04*ease(t/18)
 const show=poster?1:ease(t/12)*(end?1:ease((cuts[chapter+1]-f)/10))
 const browserFade=end?1-ease(t/18):1
 const cardIn=end?ease((t-10)/18):0
 const veil=poster?0:Math.max(1-ease(f/14),end?ease((t-66)/18):0)
 const idw=word.replace(/\W/g,'')
 return <svg viewBox="0 0 480 360" aria-hidden="true" fontFamily="Inter,Arial,sans-serif">
  <defs>
   <radialGradient id={`stg${idw}`} cx=".5" cy=".28" r=".95"><stop offset="0" stopColor={glow}/><stop offset=".55" stopColor={bg}/><stop offset="1" stopColor="#020604"/></radialGradient>
   <linearGradient id={`gld${idw}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2447f9"/><stop offset=".5" stopColor="#7ea0ff"/><stop offset="1" stopColor="#2447f9"/></linearGradient>
   <filter id={`blr${idw}`} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="8"/></filter>
  </defs>
  <rect width="480" height="360" fill={`url(#stg${idw})`}/>
  {premium && <rect x="18" y="14" width="444" height="332" rx="22" fill="none" stroke={`url(#gld${idw})`} strokeOpacity=".55"/>}
  <ellipse cx="240" cy="248" rx="150" ry="10" fill="#000000" opacity={.45*browserFade} filter={`url(#blr${idw})`}/>
  <g opacity={browserFade} transform={`translate(240 ${126-(end?10*ease(t/20):0)}) scale(${pop*.95*(end?1-.18*ease(t/20):1)})`}>
   <rect x="-172" y="-120" width="344" height="240" rx="18" fill="#0b0f14" stroke={premium?`url(#gld${idw})`:'#ffffff'} strokeOpacity={premium?.9:.35}/>
   <rect x="-164" y="-112" width="328" height="224" rx="12" fill="#ffffff"/>
   <rect x="-164" y="-112" width="328" height="26" rx="12" fill="#111827"/>
   {[-150,-136,-122].map((x,i)=><circle key={x} cx={x} cy="-99" r="4" fill={['#f87171','#fbbf24','#34d399'][i]}/>)}
   <rect x="-98" y="-107" width="196" height="16" rx="8" fill="#ffffff" opacity=".14"/>
   <text x="0" y="-96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff" opacity=".85">{url}</text>
   <g>{children}</g>
  </g>
  {end && <g opacity={cardIn} transform={`translate(240 ${112+(1-cardIn)*14}) scale(${.94+.06*cardIn})`}>
   <rect x="-32" y="-70" width="64" height="64" rx="19" fill={premium?`url(#gld${idw})`:accent}/>
   <rect x="-32" y="-70" width="64" height="28" rx="19" fill="#ffffff" opacity=".22"/>
   <text y="-26" textAnchor="middle" fontSize={closing.mark.length>1?25:33} fontWeight="950" fill="#0b0f14">{closing.mark}</text>
   <text y="32" textAnchor="middle" fontSize="36" fontWeight="950" letterSpacing="-1.2" fill="#ffffff" fontFamily={premium?'Georgia,serif':'Inter,Arial,sans-serif'}>{closing.name}</text>
   <text y="56" textAnchor="middle" fontSize="14.5" fontWeight="600" fill="#ffffff" opacity=".8">{closing.tag}</text>
   <g opacity={ease((t-28)/16)}>
    <rect x="-90" y="72" width="180" height="34" rx="17" fill="#ffffff"/>
    <text y="94" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0b0f14">{closing.cta}</text>
   </g>
  </g>}
  <path d="M28 272H452" stroke={premium?`url(#gld${idw})`:'#ffffff'} strokeOpacity={premium?.8:.18}/>
  {!poster && <>
   <g opacity={show}>
    <text x="28" y="302" fontSize="22" fontWeight="900" letterSpacing="-.6" fill="#ffffff">{title}</text>
    <text x="28" y="326" fontSize="13" fontWeight="600" fill="#ffffff" opacity=".78">{detail}</text>
   </g>
   <path d="M376 320H452" stroke="#ffffff" strokeOpacity=".25" strokeWidth="3" strokeLinecap="round"/>
   <path d={`M376 320h${76*f/(total-1)}`} stroke={accent} strokeWidth="3" strokeLinecap="round"/>
  </>}
  {veil>0 && <rect width="480" height="360" fill={bg} opacity={veil}/>}
 </svg>
}

function calmPrint(frame){
 const poster=frame==null, f=poster?40:frame
 const cuts=[0,84,168,252,336], chapter=cuts.findLastIndex(x=>x<=f), t=f-cuts[chapter]
 const [title,detail]=stories['01'].steps[chapter]
 const scenes=[
  {bg:'#0a2e12',glow:'#65a30d',accent:'#a3e635',word:'MERAPAT'},
  {bg:'#03231b',glow:'#059669',accent:'#34d399',word:'KENAPA'},
  {bg:'#2a1602',glow:'#b45309',accent:'#f59e0b',word:'MAS JO'},
  {bg:'#041e2e',glow:'#0284c7',accent:'#38bdf8',word:'TUMBUH'},
  {bg:'#0a2e12',glow:'#65a30d',accent:'#a3e635',word:'CALMEND'}
 ]
 const s=scenes[chapter]
 const ticker=(y)=>{const off=-((f*1.6)%96);return <g>
  <rect x="-160" y={y} width="320" height="15" fill="#a3e635"/>
  <defs><clipPath id={`tick${chapter}${y}`}><rect x="-160" y={y} width="320" height="15"/></clipPath></defs>
  <g clipPath={`url(#tick${chapter}${y})`}><text x={-156+off} y={y+11} fontSize="8.5" fontWeight="900" letterSpacing="1" fill="#1a2e05">IDX LIVE · SAHAM SUROBOYO · LCC MENTORSHIP · IDX LIVE · SAHAM SUROBOYO · LCC MENTORSHIP ·</text></g></g>}
 const nav=<g>
  <rect x="-160" y="-84" width="320" height="22" fill="#ffffff"/>
  <rect x="-150" y="-78" width="12" height="12" rx="3" fill="#111827"/>
  <text x="-134" y="-68" fontSize="8.5" fontWeight="950" letterSpacing="1" fill="#111827">CALM TRADING</text>
  {['Kenapa','Kisah','LCC'].map((w,i)=><text key={w} x={6+i*40} y="-68" fontSize="8" fontWeight="700" fill="#374151">{w}</text>)}
  <rect x="112" y="-80" width="38" height="15" rx="7.5" fill="#111827"/>
  <text x="131" y="-69.5" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#ffffff">Join →</text>
 </g>
 const web=()=>{
  if(chapter===0) return <g>{nav}
   {Array.from({length:26},(_,i)=><circle key={i} cx={-140+(i*53)%280} cy={-44+(i*29)%110} r={i%5===0?2.4:1.3} fill="#a3e635" opacity={.35+.45*Math.abs(Math.sin((f+i*13)/16))}/>)}
   <text x="0" y="-34" textAnchor="middle" fontSize="8" fontWeight="900" letterSpacing="2" fill="#65a30d">KEEP CALM AND TRADING</text>
   <text x="0" y="-2" textAnchor="middle" fontSize="27" fontWeight="950" letterSpacing="-1" fill="#111827" opacity={poster?1:ease(t/14)}>Semua Trader Saham,</text>
   <text x="0" y="28" textAnchor="middle" fontSize="27" fontWeight="950" letterSpacing="-1" fill="#111827" opacity={poster?1:ease((t-10)/14)}>Merapat!</text>
   <text x="0" y="48" textAnchor="middle" fontSize="9" fill="#6b7280">Rumahnya investor dan trader Indonesia ngobrolin dunia saham</text>
   <rect x="-118" y="58" width="72" height="20" rx="10" fill="#111827"/>
   <text x="-82" y="71.5" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#ffffff">Gas Merapat</text>
   <text x="48" y="71.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#374151">Perjalanan Mas Jo →</text>
   {ticker(95)}
  </g>
  if(chapter===1){const labels=[['Mental Upgrade',-104,2],['Jadi Owner',-18,26],['Auto Melek',82,2],['Duit Produktif',-84,62],['Modal Receh',36,72]]
   return <g>{nav}
   <text x="0" y="-34" textAnchor="middle" fontSize="21" fontWeight="950" letterSpacing="-.6" fill="#111827">Kenapa Harus Saham?</text>
   <text x="0" y="-18" textAnchor="middle" fontSize="8.5" fill="#6b7280">Bukan sekadar cari cuan, tapi cara paling masuk akal membangun aset</text>
   <path d="M-120 88C-70 60 -88 22 -30 18C28 14 8 -8 66 -4C112 0 96 44 128 62" fill="none" stroke="#111827" strokeWidth="2" strokeDasharray="5 5" pathLength="1" strokeDashoffset={1-ease(t/52)}/>
   {labels.map(([w,x,y],i)=><g key={w} opacity={poster?1:ease((t-8-i*9)/12)}>
     <circle cx={x} cy={y+14} r="4" fill="#65a30d"/><circle cx={x} cy={y+14} r="9" fill="#a3e635" opacity=".3"/>
     <text x={x} y={y} textAnchor="middle" fontSize="11.5" fontWeight="850" fill="#111827">{w}</text></g>)}
   <g transform={`translate(${-120+248*ease(t/52)} ${88-26*ease(t/52)})`}><rect x="-11" y="-9" width="22" height="13" rx="3" fill="#111827"/><text y="1" textAnchor="middle" fontSize="7" fontWeight="950" fill="#a3e635">YOU</text></g>
  </g>}
  if(chapter===2) return <g>{nav}
   <text x="0" y="-34" textAnchor="middle" fontSize="20" fontWeight="950" letterSpacing="-.6" fill="#111827">Kisah Perjalanan Mas Jo</text>
   <text x="0" y="-18" textAnchor="middle" fontSize="8.5" fill="#6b7280">Dari modal pas-pasan saat kuliah sampai membangun ekosistem Calm Trading</text>
   {Array.from({length:40},(_,i)=><circle key={i} cx={-148+(i*37)%296} cy={6+(i*23)%84} r="1.2" fill="#9ca3af" opacity=".55"/>)}
   <path d="M-132 92C-80 92 -92 40 -36 44C20 48 4 16 58 20C104 24 108 58 136 66" fill="none" stroke="#111827" strokeWidth="2.2" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(t/52)}/>
   {[['Kuliah',-112,72],['Modal kecil',-56,34],['Belajar pasar',6,66],['Komunitas',66,30],['Calm Trading',118,70]].map(([w,x,y],i)=><g key={w} opacity={poster?1:ease((t-6-i*10)/12)}>
     <circle cx={x} cy={y+16} r="5" fill="#f59e0b"/><circle cx={x} cy={y+16} r="11" fill="#f59e0b" opacity=".25"/>
     <text x={x} y={y} textAnchor="middle" fontSize="10.5" fontWeight="850" fill="#111827">{w}</text></g>)}
  </g>
  return <g>{nav}
   <text x="0" y="-34" textAnchor="middle" fontSize="20" fontWeight="950" letterSpacing="-.6" fill="#111827">Mari Tumbuh Bersama Kami</text>
   <text x="0" y="-18" textAnchor="middle" fontSize="8.5" fill="#6b7280">Manfaatkan riset gratis kami serta gabung diskusi ekosistem Calm Trading</text>
   <rect x="-86" y="-8" width="82" height="17" rx="8.5" fill="#111827"/>
   <text x="-45" y="3.5" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#ffffff">Gabung Komunitas</text>
   <rect x="4" y="-8" width="82" height="17" rx="8.5" fill="#2563eb"/>
   <text x="45" y="3.5" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#ffffff">Konsultasi Portofolio</text>
   {[['+29,64%','#16a34a',-92],['-25,56%','#dc2626',0],['+55,20 poin','#111827',92]].map(([w,c,x],i)=><text key={w} x={x} y="34" textAnchor="middle" fontSize="15" fontWeight="950" fill={c} opacity={poster?1:ease((t-10-i*9)/12)}>{w}</text>)}
   <path d="M-140 92L-104 78L-76 86L-44 64L-12 74L22 52L56 62L92 44L140 50" fill="none" stroke="#111827" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(t/48)}/>
   <path d="M-140 100L-100 94L-60 98L-18 86L26 92L70 78L140 84" fill="none" stroke="#f87171" strokeWidth="1.6" strokeDasharray="4 4" opacity=".8"/>
  </g>
 }
 return stage({f,poster,chapter,t,cuts,total:calmFrames,title,detail,bg:s.bg,glow:s.glow,accent:s.accent,word:s.word,url:'web-masjo.vercel.app',children:web(),closing:{mark:'CT',name:'Calm Trading',tag:'Keep calm and grow together',cta:'Visit live website ↗'}})
}

function kingPrint(frame){
 const poster=frame==null, f=poster?40:frame
 const cuts=[0,84,168,252,336], chapter=cuts.findLastIndex(x=>x<=f), t=f-cuts[chapter]
 const [title,detail]=stories['02'].steps[chapter]
 const end=chapter===4
 const pop=poster?1:.965+.035*ease(t/18)
 const show=poster?1:ease(t/12)*(end?1:ease((cuts[chapter+1]-f)/10))
 const browserFade=end?1-ease(t/18):1
 const cardIn=end?ease((t-10)/18):0
 const veil=poster?0:Math.max(1-ease(f/14),end?ease((t-66)/18):0)
 const crown=(x,y,s,fill)=><g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
  <path d="M-17 9L-21-11L-7-1L0-15L7-1L21-11L17 9Z"/>
  <rect x="-17" y="12" width="34" height="4.5" rx="2.25"/>
 </g>
 const navItems=['Home','Opportunities','Daily','Notes']
 const side=<g>
  <rect x="-188" y="-88" width="74" height="204" fill="url(#kingSide)"/>
  {crown(-151,-66,.82,'#ffffff')}
  <text x="-151" y="-40" textAnchor="middle" fontSize="8.5" fontWeight="900" letterSpacing="2" fill="#ffffff">KING</text>
  <text x="-151" y="-29" textAnchor="middle" fontSize="8.5" fontWeight="900" letterSpacing="2" fill="#ffffff" opacity=".75">ARDLI</text>
  {navItems.map((w,i)=>{
   const active=i===chapter||(chapter===3&&i===3)
   return <g key={w}>
    <rect x="-180" y={-14+i*34} width="58" height="26" rx="9" fill="#ffffff" opacity={active?1:.16}/>
    <text x="-151" y={2+i*34} textAnchor="middle" fontSize={w.length>6?7:8.5} fontWeight="850" fill={active?'#2447f9':'#ffffff'}>{w}</text>
   </g>})}
 </g>
 const head=(eyebrow,heading,sub)=><g>
  <text x="-96" y="-62" fontSize="8.5" fontWeight="900" letterSpacing="2.2" fill="#2447f9">{eyebrow}</text>
  <text x="-96" y="-38" fontSize="23" fontWeight="950" letterSpacing="-.7" fill="#141a33">{heading}</text>
  <text x="-96" y="-22" fontSize="9.5" fill="#62687e">{sub}</text>
 </g>
 const web=()=>{
  if(chapter===0) return <g>{side}
   <text x="-96" y="-64" fontSize="8.5" fontWeight="900" letterSpacing="2.2" fill="#2447f9">KING ARDLI ROOM</text>
   <text x="-96" y="-38" fontSize="24" fontWeight="950" letterSpacing="-.8" fill="#141a33" opacity={poster?1:ease(t/14)}>Semua urusan,</text>
   <text x="-96" y="-12" fontSize="24" fontWeight="950" letterSpacing="-.8" fill="#141a33" opacity={poster?1:ease((t-8)/14)}>satu ruangan.</text>
   <text x="-96" y="6" fontSize="9.5" fill="#62687e">Karier, peluang, konten, dan hari ini, rapi di satu tempat.</text>
   {[['Opportunities','139 resources','#2447f9'],['Daily System','4 area hari ini','#159a73'],['Catatan','Catatan AI','#6d28d9']].map(([w,sub,c],i)=><g key={w} opacity={poster?1:ease((t-10-i*9)/12)} transform={`translate(0 ${10*(1-ease((t-10-i*9)/16))})`}>
     <rect x={-96+i*94} y="18" width="86" height="62" rx="13" fill="#ffffff" stroke="#e5e9f2"/>
     <circle cx={-78+i*94} cy="38" r="11" fill={c}/>
     <circle cx={-78+i*94} cy="38" r="4.5" fill="#ffffff"/>
     <text x={-86+i*94} y="62" fontSize="10" fontWeight="900" fill="#141a33">{w}</text>
     <text x={-86+i*94} y="74" fontSize="8" fill="#62687e">{sub}</text></g>)}
   <text x="-96" y="100" fontSize="9.5" fontWeight="900" fill="#141a33">Today focus</text>
   <text x="178" y="100" textAnchor="end" fontSize="9.5" fontWeight="900" fill="#2447f9">{Math.round(72*ease(t/46))}%</text>
   <rect x="-96" y="106" width="274" height="7" rx="3.5" fill="#e5e9f2"/>
   <rect x="-96" y="106" width={274*.72*ease(t/46)} height="7" rx="3.5" fill="#2447f9"/>
  </g>
  if(chapter===1) return <g>{side}
   {head('PELUANG TERKURASI','Opportunities','Peran terverifikasi, sumber, dan langkah berikutnya')}
   {[['Frontend freelance','Remote · siap apply'],['UI reference library','139 situs komponen dan hero'],['Affiliate test','Satu produk dulu, terukur hasilnya']].map(([w,sub],i)=><g key={w} opacity={poster?1:ease((t-8-i*11)/12)} transform={`translate(${16*(1-ease((t-8-i*11)/16))} 0)`}>
     <rect x="-96" y={-14+i*44} width="274" height="36" rx="12" fill="#ffffff" stroke="#e5e9f2"/>
     <rect x="-88" y={-8+i*44} width="38" height="24" rx="7" fill="url(#kingThumb)"/>
     <path d={`M-84 ${12+i*44}l9-9 7 6 8-11 12 14`} fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
     <text x="-40" y={1+i*44} fontSize="11" fontWeight="900" fill="#141a33">{w}</text>
     <text x="-40" y={14+i*44} fontSize="8.5" fill="#62687e">{sub}</text>
     <rect x="126" y={-5+i*44} width="42" height="18" rx="9" fill="#2447f9"/>
     <text x="147" y={7+i*44} textAnchor="middle" fontSize="8" fontWeight="900" fill="#ffffff">Open</text></g>)}
  </g>
  if(chapter===2) return <g>{side}
   {head('SISTEM HARIAN','Daily System','Minimum, standar, bonus. Baseline sebelum target')}
   {[['Badan','#159a73',.8],['Pikiran','#2447f9',.62],['Skill','#6d28d9',.72],['Hidup','#e05252',.54]].map(([w,c,v],i)=><g key={w} opacity={poster?1:ease((t-8-i*9)/12)}>
     <rect x={-96+i*70} y="-12" width="64" height="84" rx="13" fill="#ffffff" stroke="#e5e9f2"/>
     <circle cx={-64+i*70} cy="20" r="18" fill="none" stroke="#e5e9f2" strokeWidth="7"/>
     <circle cx={-64+i*70} cy="20" r="18" fill="none" stroke={c} strokeWidth="7" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-v*ease(t/44)} transform={`rotate(-90 ${-64+i*70} 20)`}/>
     <text x={-64+i*70} y="56" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#141a33">{w}</text>
     <text x={-64+i*70} y="68" textAnchor="middle" fontSize="7.5" fill="#62687e">{Math.round(v*100)}% hari ini</text></g>)}
   <rect x="-96" y="82" width="274" height="28" rx="12" fill="#ffffff" stroke="#e5e9f2"/>
   <text x="-82" y="100" fontSize="10" fontWeight="850" fill="#141a33">✓ Gym&ensp;·&ensp;✓ Portofolio&ensp;·&ensp;○ Konten</text>
  </g>
  return <g>{side}
   {head('CATATAN AI','Catatan & synced','Autosave Supabase, realtime antar perangkat')}
   <g opacity={poster?1:ease(t/14)} transform={`translate(0 ${8*(1-ease(t/16))})`}>
    <rect x="-96" y="-14" width="176" height="92" rx="16" fill="#ffffff" stroke="#dbe4ff"/>
    <rect x="-96" y="-14" width="176" height="30" rx="16" fill="#eef2ff"/>
    <circle cx="-78" cy="1" r="4" fill="#2447f9"/><circle cx="-78" cy="1" r="8" fill="#2447f9" opacity=".14"/>
    <text x="-66" y="5" fontSize="9" fontWeight="900" letterSpacing="1.4" fill="#2447f9">CATATAN AI</text>
    <text x="-82" y="38" fontSize="12.5" fontWeight="950" letterSpacing="-.3" fill="#141a33">Fokus minggu ini</text>
    <text x="-82" y="55" fontSize="8.8" fill="#62687e">Portofolio, peluang, dan ritme harian</text>
    <text x="-82" y="68" fontSize="8.8" fill="#62687e">tetap rapi di satu ruangan.</text>
   </g>
   <g opacity={poster?1:ease((t-12)/14)}>
    <rect x="92" y="-14" width="86" height="92" rx="16" fill="#141a33"/>
    <text x="106" y="8" fontSize="8" fontWeight="900" letterSpacing="1.5" fill="#7ea0ff">DEVICES</text>
    {['Mac','Phone','Pad'].map((w,i)=><g key={w} opacity={poster?1:ease((t-16-i*9)/10)}>
      <circle cx="108" cy={28+i*20} r="3.5" fill="#34d399"/>
      <text x="119" y={32+i*20} fontSize="9.5" fontWeight="850" fill="#ffffff">{w}</text>
      <text x="164" y={32+i*20} textAnchor="end" fontSize="9" fontWeight="900" fill="#34d399">✓</text>
    </g>)}
   </g>
   <g opacity={poster?1:ease((t-24)/14)}>
    <rect x="-96" y="88" width="274" height="24" rx="12" fill="#ffffff" stroke="#dbe4ff"/>
    <circle cx="-78" cy="100" r="4" fill="#159a73"/>
    <text x="-66" y="104" fontSize="9" fontWeight="900" fill="#141a33">Tersinkron</text>
    <rect x="6" y="97" width="104" height="6" rx="3" fill="#e5e9f2"/>
    <rect x="6" y="97" width={104*ease((t-28)/30)} height="6" rx="3" fill="#2447f9"/>
    <text x="164" y="104" textAnchor="end" fontSize="8.5" fontWeight="850" fill="#62687e">realtime</text>
   </g>
  </g>
 }
 return <svg viewBox="0 0 480 360" aria-hidden="true" fontFamily="Inter,Arial,sans-serif">
  <defs>
   <linearGradient id="kingBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6f8fd"/><stop offset=".55" stopColor="#e8eefc"/><stop offset="1" stopColor="#dce7ff"/></linearGradient>
   <linearGradient id="kingSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f55f5"/><stop offset="1" stopColor="#1d38c7"/></linearGradient>
   <linearGradient id="kingThumb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6d28d9"/><stop offset="1" stopColor="#2447f9"/></linearGradient>
   <linearGradient id="kingTile" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f55f5"/><stop offset="1" stopColor="#1d38c7"/></linearGradient>
   <filter id="kingBlur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>
   <clipPath id="kingClip"><path d="M-188-88h376v184a20 20 0 0 1-20 20h-336a20 20 0 0 1-20-20Z"/></clipPath>
  </defs>
  <rect width="480" height="360" fill="url(#kingBg)"/>
  <circle cx="418" cy="18" r="150" fill="#2447f9" opacity=".14" filter="url(#kingBlur)"/>
  <circle cx="26" cy="252" r="118" fill="#6d28d9" opacity=".10" filter="url(#kingBlur)"/>
  <ellipse cx="240" cy="258" rx="162" ry="10" fill="#1d38c7" opacity={.22*browserFade} filter="url(#kingBlur)"/>
  <g opacity={browserFade} transform={`translate(240 ${138-(end?10*ease(t/20):0)}) scale(${pop*(end?1-.16*ease(t/20):1)})`}>
   <rect x="-188" y="-116" width="376" height="232" rx="20" fill="#ffffff" stroke="#c9d4ff"/>
   <path d="M-188-96v-4a16 16 0 0 1 16-16h344a16 16 0 0 1 16 16v4Z" fill="#111827"/>
   {[-168,-154,-140].map((x,i)=><circle key={x} cx={x} cy="-102" r="4" fill={['#f87171','#fbbf24','#34d399'][i]}/>)}
   <rect x="-110" y="-110" width="220" height="16" rx="8" fill="#ffffff" opacity=".14"/>
   <text x="0" y="-99" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff" opacity=".88">self-management-website.vercel.app</text>
   <g clipPath="url(#kingClip)">
    <rect x="-188" y="-88" width="376" height="204" fill="#f6f8fd"/>
    {web()}
   </g>
   <rect x="-188" y="-116" width="376" height="232" rx="20" fill="none" stroke="#c9d4ff"/>
  </g>
  {end && <g opacity={cardIn} transform={`translate(240 ${112+(1-cardIn)*14}) scale(${.94+.06*cardIn})`}>
   <rect x="-34" y="-72" width="68" height="68" rx="20" fill="url(#kingTile)"/>
   <rect x="-34" y="-72" width="68" height="30" rx="20" fill="#ffffff" opacity=".18"/>
   {crown(0,-40,1.05,'#ffffff')}
   <text y="34" textAnchor="middle" fontSize="36" fontWeight="950" letterSpacing="-1.2" fill="#141a33">King Ardli Room</text>
   <text y="58" textAnchor="middle" fontSize="14.5" fontWeight="600" fill="#62687e">One room for the whole day</text>
   <g opacity={ease((t-28)/16)}>
    <rect x="-92" y="74" width="184" height="34" rx="17" fill="#2447f9"/>
    <text y="96" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">Open the room ↗</text>
   </g>
  </g>}
  <path d="M28 272H452" stroke="#c9d4ff"/>
  {!poster && <>
   <g opacity={show}>
    <text x="28" y="302" fontSize="22" fontWeight="900" letterSpacing="-.6" fill="#141a33">{title}</text>
    <text x="28" y="326" fontSize="13" fontWeight="600" fill="#62687e">{detail}</text>
   </g>
   <path d="M376 320H452" stroke="#c9d4ff" strokeWidth="3" strokeLinecap="round"/>
   <path d={`M376 320h${76*f/(kingFrames-1)}`} stroke="#2447f9" strokeWidth="3" strokeLinecap="round"/>
  </>}
  {veil>0 && <rect width="480" height="360" fill="#eef2ff" opacity={veil}/>}
 </svg>
}

// A single moving portrait keeps the two signals tied to their source.
// The traces are schematic, with no simulated readings or diagnostic score.
function stressPrint(frame){
 const poster=frame==null, f=poster?300:frame
 const cuts=[0,72,168,252], chapter=cuts.findLastIndex(x=>x<=f), t=f-cuts[chapter]
 const [title,detail]=stories['03'].steps[chapter]
 const scenes=[
  {bg:'#04231c',stage:'#0a4a38',glow:'#2ee6a8',accent:'#ffd166',word:'SCAN'},
  {bg:'#2b0a2e',stage:'#5b1454',glow:'#ff5da2',accent:'#7ef0d4',word:'SIGNALS'},
  {bg:'#3a1402',stage:'#8a3403',glow:'#ffb703',accent:'#8ecae6',word:'MATRIX'},
  {bg:'#032b16',stage:'#067a3d',glow:'#b6ff5e',accent:'#ffffff',word:'15%'}
 ]
 const s=scenes[chapter]
 const pop=poster?1:.82+.18*ease(t/16)
 const tilt=[-9,7,-6,5][chapter]+Math.sin(f/22)*1.6
 const bob=Math.sin(f/14)*5
 const blink=poster?0:Math.max(0,1-Math.abs((f%54)-27)/5)
 const scan=poster?.5:(f%72)/72
 const pulse=72+Math.round(Math.sin(f/9)*2)
 const show=poster?1:ease(t/12)*(chapter===3?1:ease((cuts[chapter+1]-f)/10))
 const chip=(x,y,label,sub,delay,fill)=>{const dy=Math.sin((f+delay)/13)*5,dx=Math.cos((f+delay)/19)*3;return <g transform={`translate(${x+dx} ${y+dy}) rotate(${Math.sin((f+delay)/24)*2.5})`} opacity={poster?1:ease((t-delay/3)/14)}>
  <rect x="-60" y="-26" width="120" height="52" rx="18" fill="#ffffff" fillOpacity=".14" stroke="#ffffff" strokeOpacity=".55" strokeWidth="1.2"/>
  <rect x="-59" y="-25" width="118" height="24" rx="16" fill="#ffffff" opacity=".18"/>
  <path d="M-44-25H44" stroke="#ffffff" strokeOpacity=".9" strokeWidth="1.4" strokeLinecap="round"/>
  <circle cx="-42" cy="0" r="5" fill={s.glow}/><circle cx="-42" cy="0" r="10" fill={s.glow} opacity=".22"/>
  <text x="8" textAnchor="middle" y="-2" fontSize="17" fontWeight="900" fill="#ffffff">{label}</text>
  <text x="8" textAnchor="middle" y="15" fontSize="9.5" fontWeight="700" letterSpacing="1.2" fill="#ffffff" opacity=".78">{sub}</text></g>}
 const screen=()=>{
  if(chapter===0) return <g>
   <defs><clipPath id="stressFaceClip"><rect x="-62" y="-132" width="124" height="264" rx="23"/></clipPath></defs>
   <g clipPath="url(#stressFaceClip)">
    <image href={stressFace} x="-72" y="-142" width="144" height="284" preserveAspectRatio="xMidYMid slice" transform={`translate(${-13+Math.sin(f/28)*1.5} ${Math.cos(f/34)*1.5})`}/>
    <rect x="-62" y="-132" width="124" height="264" fill="#02150f" opacity=".18"/>
    <rect x="-62" y="58" width="124" height="74" fill="#02150f" opacity=".55"/>
   </g>
   {Array.from({length:28},(_,i)=>{const a=i/28*Math.PI*2;return <circle key={i} cx={Math.cos(a)*34} cy={-2+Math.sin(a)*60} r="1.35" fill={s.glow} opacity=".85"/>})}
   {[-24,-12,0,12,24].map(x=><circle key={x} cx={x} cy="-38" r="1.6" fill="#ffffff"/>)}
   <rect x="-28" y="-48" width="56" height="20" rx="7" fill="#ffffff" fillOpacity=".12" stroke={s.glow} strokeWidth="1.6"/>
   <path d="M-28-41h10M28-41H18M-28-35h10M28-35H18" stroke="#ffffff" strokeWidth="1.6"/>
   <path d={`M-52 ${-92+scan*178}H52`} stroke={s.glow} strokeWidth="2.5" strokeLinecap="round"/>
   <rect x="-52" y={-98+scan*178} width="104" height="12" fill={s.glow} opacity=".16"/>
   <rect x="-48" y="82" width="96" height="38" rx="14" fill="#ffffff" fillOpacity=".16" stroke="#ffffff" strokeOpacity=".55"/>
   <path d="M-34 82h68" stroke="#ffffff" strokeOpacity=".9" strokeLinecap="round"/>
   <text y="99" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">StressSight</text>
   <text y="114" textAnchor="middle" fontSize="7.5" letterSpacing="1.5" fill="#ffffff" opacity=".82">FOREHEAD ROI · FACE MESH</text>
  </g>
  if(chapter===1) return <g>
   <rect x="-58" y="-124" width="116" height="118" rx="20" fill="#ffffff" fillOpacity=".13" stroke="#ffffff" strokeOpacity=".5"/>
   <path d="M-42-124h84" stroke="#ffffff" strokeOpacity=".9" strokeLinecap="round"/>
   <rect x="-58" y="2" width="116" height="126" rx="20" fill="#ffffff" fillOpacity=".11" stroke="#ffffff" strokeOpacity=".45"/>
   <path d="M-42 2h84" stroke="#ffffff" strokeOpacity=".85" strokeLinecap="round"/>
   <text x="-52" y="-104" fontSize="11" fontWeight="900" letterSpacing="1.6" fill={s.accent}>rPPG · CHROM</text>
   <path d="M-52-66q8 0 12-18t14 8q4 6 10 3t14 9q8 0 12-20t14 8q4 6 10 3t14 9h16" fill="none" stroke={s.glow} strokeWidth="7" strokeOpacity=".28" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(t/42)}/>
   <text x="-52" y="-34" fontSize="30" fontWeight="950" fill="#ffffff">{pulse} BPM</text>
   <text x="-52" y="-14" fontSize="10" fill="#ffffff" opacity=".7">demo pulse signal</text>
   <path d="M-52 8H56" stroke="#ffffff" strokeOpacity=".25"/>
   <text x="-52" y="36" fontSize="11" fontWeight="900" letterSpacing="1.6" fill={s.accent}>EYE ASPECT RATIO</text>
   <path d="M-52 66h34c10 0 8 20 18 20s8-20 20-20h36" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease((t-18)/42)}/>
   <text x="-50" y="122" fontSize="24" fontWeight="950" fill="#ffffff">16 / min</text>
   
  </g>
  if(chapter===2) return <g>
   <rect x="-58" y="-128" width="116" height="256" rx="20" fill="#ffffff" fillOpacity=".12" stroke="#ffffff" strokeOpacity=".5"/><path d="M-42-128h84" stroke="#ffffff" strokeOpacity=".9" strokeLinecap="round"/>
   <text x="-52" y="-112" fontSize="11" fontWeight="900" letterSpacing="1.6" fill="#ffffff">3 × 3 DECISION</text>
   {['O1','O2','O3'].map((l,i)=><text key={l} x={-32+i*36} y="-88" textAnchor="middle" fontSize="12" fontWeight="900" fill={i===0?s.glow:'#ffffff'} opacity={i===0?1:.65}>{l}</text>)}
   {[0,1,2].map(row=><g key={row}><text x="-56" y={-48+row*38} fontSize="12" fontWeight="900" fill={row===1?s.glow:'#ffffff'} opacity={row===1?1:.65}>{'C'+(row+1)}</text>
    {[0,1,2].map(col=>{const hit=row===1&&col===0;return <rect key={col} x={-48+col*36} y={-76+row*38} width="32" height="32" rx="8" fill={hit&&t>44?s.glow:row===1||col===0?'#ffffff':'#ffffff'} opacity={hit?1:row===1||col===0?.42:.16} stroke="#ffffff" strokeOpacity=".5"/>})}</g>)}
   <text x="-50" y="72" fontSize="15" fontWeight="900" fill="#ffffff">72 BPM → C2</text>
   <text x="-50" y="98" fontSize="15" fontWeight="900" fill="#ffffff">16 blinks → O1</text>
   <rect x="-52" y="112" width="108" height="24" rx="12" fill={s.glow}/>
   <text y="128" textAnchor="middle" fontSize="12" fontWeight="950" fill="#231303">C2 × O1</text>
  </g>
  return <g>
   <rect x="-58" y="-128" width="116" height="256" rx="20" fill="#ffffff" fillOpacity=".13" stroke="#ffffff" strokeOpacity=".5"/><path d="M-42-128h84" stroke="#ffffff" strokeOpacity=".9" strokeLinecap="round"/>
   <text x="-52" y="-108" fontSize="11" fontWeight="900" letterSpacing="2" fill={s.glow}>DEMO ESTIMATE</text>
   <text x="-54" y="-28" fontSize="64" fontWeight="950" letterSpacing="-3" fill="#ffffff">15%</text>
   <text x="-52" y="2" fontSize="16" fontWeight="800" fill="#ffffff">Low stress</text>
   <text x="-52" y="24" fontSize="16" fontWeight="800" fill="#ffffff">indication</text>
   <rect x="-52" y="44" width="108" height="10" rx="5" fill="#ffffff" opacity=".25"/>
   <rect x="-52" y="44" width={108*.15*ease(t/34)} height="10" rx="5" fill={s.glow}/>
   <text x="-52" y="86" fontSize="10.5" fill="#ffffff" opacity=".8">Research screening only</text>
   <text x="-50" y="106" fontSize="10" fontWeight="800" fill={s.glow}>Not a medical diagnosis</text>
  </g>
 }
 return <svg viewBox="0 0 480 360" aria-hidden="true" fontFamily="Inter,Arial,sans-serif">
  <defs>
   <radialGradient id="stressStage" cx=".5" cy=".38" r=".85"><stop offset="0" stopColor={s.stage}/><stop offset=".62" stopColor={s.bg}/><stop offset="1" stopColor="#020604"/></radialGradient>
   <linearGradient id="stressPhone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3c4652"/><stop offset=".35" stopColor="#0b0f14"/><stop offset=".72" stopColor="#232b35"/><stop offset="1" stopColor="#05070a"/></linearGradient>
   <linearGradient id="stressScreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={s.stage}/><stop offset="1" stopColor="#07110d"/></linearGradient>
   <radialGradient id="stressChrome" cx=".32" cy=".25" r=".9"><stop offset="0" stopColor="#ffffff"/><stop offset=".38" stopColor="#9fe8c8"/><stop offset=".72" stopColor="#2e7d68"/><stop offset="1" stopColor="#123c33"/></radialGradient>
   <filter id="stressBlur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="10"/></filter>
   <filter id="stressSoft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5"/></filter>
  </defs>
  <rect width="480" height="360" fill="url(#stressStage)"/>
  <text x={240+Math.sin(f/30)*10} y="118" textAnchor="middle" fontSize={chapter===3?118:82} fontWeight="950" letterSpacing="-4" fill="none" stroke="#ffffff" strokeOpacity=".16" strokeWidth="2">{s.word}</text>
  <rect x="34" y="24" width="412" height="272" rx="34" fill="none" stroke={s.glow} strokeOpacity=".75" strokeWidth="2"/>
  <rect x="52" y="40" width="376" height="240" rx="28" fill="#ffffff" opacity=".05" stroke="#ffffff" strokeOpacity=".18"/>
  <path d="M110 280V150Q110 58 240 58Q370 58 370 150V280" fill="none" stroke={s.glow} strokeOpacity=".38" strokeWidth="14" filter="url(#stressSoft)"/>
  {Array.from({length:18},(_,i)=><circle key={i} cx={48+(i*67)%384} cy={44+(i*41+f*.35)%232} r={i%4===0?3:1.7} fill={s.glow} opacity={.28+.5*Math.abs(Math.sin((f+i*17)/18))}/>)}
  <ellipse cx="240" cy="292" rx="128" ry="20" fill="#000000" opacity=".5" filter="url(#stressBlur)"/>
  <g transform={`translate(240 ${154+bob}) rotate(${tilt}) scale(${pop*.9})`}>
   <rect x="-72" y="-142" width="144" height="284" rx="30" fill="url(#stressPhone)" stroke="#ffffff" strokeOpacity=".35"/>
   <rect x="-62" y="-132" width="124" height="264" rx="23" fill="url(#stressScreen)"/>
   <rect x="-24" y="-126" width="48" height="13" rx="6.5" fill="#05070a"/>
   <g transform="translate(0 2)">{screen()}</g>
   <path d="M-58-128L8-128L-42 128L-60 128Z" fill="#ffffff" opacity=".13"/>
   <path d="M28-128L48-128L-4 128L-18 128Z" fill="#ffffff" opacity=".07"/>
   <rect x="-72" y="-142" width="144" height="284" rx="30" fill="none" stroke={s.glow} strokeOpacity=".55" strokeWidth="2"/>
  </g>
  {chip(96,92,chapter===3?'15%':'72 BPM',chapter===3?'DEMO RESULT':'PULSE · CHROM',0,'#fff3c4')}
  {chip(384,104,'16 / min','EAR BLINKS',18,'#d8ffe9')}
  {chip(94,238,'C2 × O1','MATRIX HIT',36,'#ffe0ec')}
  {chip(386,242,'ROI','FOREHEAD',54,'#e2e8ff')}
  <ellipse cx="72" cy="330" rx="130" ry="34" fill={s.glow} opacity=".24" filter="url(#stressBlur)"/>
  <ellipse cx="414" cy="326" rx="140" ry="38" fill="#ffffff" opacity=".16" filter="url(#stressBlur)"/>
  <circle cx="28" cy="300" r="34" fill={s.accent} opacity=".34" filter="url(#stressBlur)"/>
  <circle cx="456" cy="286" r="42" fill={s.glow} opacity=".3" filter="url(#stressBlur)"/>
  {!poster && <>
   <g opacity={show} transform={`translate(0 ${(1-show)*10})`}>
    <text x="28" y="326" fontSize="27" fontWeight="950" letterSpacing="-.8" fill="#ffffff">{title}</text>
    <text x="28" y="348" fontSize="14.5" fontWeight="650" fill="#ffffff" opacity=".82">{detail}</text>
   </g>
   <path d="M360 342H452" stroke="#ffffff" strokeOpacity=".28" strokeWidth="3" strokeLinecap="round"/>
   <path d={`M360 342h${92*f/(stressFrames-1)}`} stroke={s.glow} strokeWidth="3" strokeLinecap="round"/>
  </>}
 </svg>
}


function salesPrint(frame){
 const poster=frame==null,f=poster?40:frame,cuts=[0,84,168,252,336],chapter=cuts.findLastIndex(x=>x<=f),t=f-cuts[chapter]
 const [title,detail]=stories['04'].steps[chapter]
 const scenes=[{bg:'#07182e',glow:'#0ea5e9',accent:'#38bdf8',word:'SALES1'},{bg:'#06251d',glow:'#059669',accent:'#34d399',word:'SALES2'},{bg:'#1e1b4b',glow:'#6366f1',accent:'#a5b4fc',word:'SALES3'},{bg:'#2a1602',glow:'#d97706',accent:'#fbbf24',word:'SALES4'},{bg:'#07182e',glow:'#0ea5e9',accent:'#38bdf8',word:'SALESEND'}]
 const sc=scenes[chapter]
 const side=<g><rect x="-164" y="-86" width="64" height="198" fill="#0f2440"/>
  <rect x="-152" y="-72" width="18" height="18" rx="5" fill="#38bdf8"/><text x="-143" y="-59" textAnchor="middle" fontSize="10" fontWeight="950" fill="#082f49">S</text>
  <text x="-130" y="-59" fontSize="7" fontWeight="950" fill="#ffffff">SalesLead</text>
  {['Dashboard','Customers','Call logs','AI guide'].map((w,i)=><g key={w}><rect x="-154" y={-38+i*30} width="44" height="20" rx="7" fill="#ffffff" opacity={i===chapter%4?1:.14}/><text x="-132" y={-24+i*30} textAnchor="middle" fontSize="7" fontWeight="850" fill={i===chapter%4?'#0f2440':'#ffffff'}>{w}</text></g>)}
 </g>
 const head=(e,h,sub)=><g><text x="-84" y="-64" fontSize="8" fontWeight="950" letterSpacing="2" fill="#0284c7">{e}</text><text x="-84" y="-40" fontSize="21" fontWeight="950" letterSpacing="-.6" fill="#111827">{h}</text><text x="-84" y="-24" fontSize="8.5" fill="#64748b">{sub}</text></g>
 const web=()=>{
  if(chapter===0) return <g>{side}{head('PREDICTIVE LEAD SCORING','Hot leads, ranked first.','41,188 customers · ROC AUC 0.7817 · accuracy 89.57%')}
   {[['Lead #1','1.00',100],['Lead #2','0.98',98],['Lead #3','priority',82]].map(([w,v,n],i)=><g key={w} opacity={poster?1:ease((t-8-i*10)/12)}>
    <rect x="-84" y={-12+i*38} width="232" height="30" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>
    <text x="-70" y={7+i*38} fontSize="10" fontWeight="900" fill="#111827">{w}</text>
    <rect x="-18" y={-2+i*38} width="104" height="7" rx="3.5" fill="#e2e8f0"/><rect x="-18" y={-2+i*38} width={104*n/100*ease(t/48)} height="7" rx="3.5" fill="#0ea5e9"/>
    <text x="136" y={7+i*38} textAnchor="end" fontSize="10" fontWeight="950" fill="#047857">{v}</text></g>)}
  </g>
  if(chapter===1) return <g>{side}{head('BANKING PORTAL','Customer management','Search, filters, probability scores and pagination')}
   {[['41,188','customers'],['3','roles'],['Redis','cache']].map(([v,w],i)=><g key={w} opacity={poster?1:ease((t-8-i*10)/12)}><rect x={-84+i*80} y="-12" width="70" height="54" rx="13" fill="#0f2440"/><text x={-49+i*80} y="14" textAnchor="middle" fontSize="15" fontWeight="950" fill="#ffffff">{v}</text><text x={-49+i*80} y="30" textAnchor="middle" fontSize="7.5" fill="#bae6fd">{w}</text></g>)}
   <rect x="-84" y="56" width="232" height="42" rx="13" fill="#f0f9ff" stroke="#bae6fd"/>
   <path d="M-66 86C-34 82 -22 66 8 70C38 74 52 62 82 64C106 66 118 70 134 68" fill="none" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(t/48)}/>
   <text x="-70" y="72" fontSize="8" fontWeight="900" fill="#0369a1">PROBABILITY SCORE</text>
  </g>
  if(chapter===2) return <g>{side}{head('FULL-STACK SYSTEM','Frontend to ML service','Docker Compose runs the whole stack')}
   {[['Next.js','frontend'],['Express','API + JWT'],['PostgreSQL','Prisma'],['FastAPI','ML service']].map(([w,sub],i)=><g key={w} opacity={poster?1:ease((t-6-i*9)/12)}>
    <rect x={-84+(i%2)*120} y={-12+Math.floor(i/2)*58} width="112" height="48" rx="13" fill={i===3?'#ecfdf5':'#f8fafc'} stroke="#e2e8f0"/>
    <circle cx={-64+(i%2)*120} cy={8+Math.floor(i/2)*58} r="7" fill={['#111827','#0ea5e9','#336791','#059669'][i]}/>
    <text x={-50+(i%2)*120} y={12+Math.floor(i/2)*58} fontSize="11" fontWeight="950" fill="#111827">{w}</text>
    <text x={-70+(i%2)*120} y={28+Math.floor(i/2)*58} fontSize="8" fill="#64748b">{sub}</text></g>)}
  </g>
  return <g>{side}{head('SALES ACTION','Call smarter, not louder','Bulk assignment, call logs and Gemini conversation guides')}
   <rect x="-84" y="-12" width="142" height="84" rx="15" fill="#fffbeb" stroke="#fde68a"/>
   <text x="-68" y="10" fontSize="9" fontWeight="950" fill="#92400e">AI CONVERSATION GUIDE</text>
   <text x="-68" y="30" fontSize="10" fontWeight="850" fill="#111827">Open with the goal,</text>
   <text x="-68" y="46" fontSize="10" fontWeight="850" fill="#111827">then offer the deposit.</text>
   <rect x="-68" y="56" width="74" height="7" rx="3.5" fill="#f59e0b"/>
   <g opacity={poster?1:ease((t-14)/14)}><rect x="72" y="-12" width="76" height="84" rx="15" fill="#0f2440"/>
   <text x="110" y="14" textAnchor="middle" fontSize="20" fontWeight="950" fill="#ffffff">0.7817</text>
   <text x="110" y="30" textAnchor="middle" fontSize="7.5" fill="#bae6fd">ROC AUC</text>
   <path d="M86 62C98 60 102 46 114 42C124 39 130 38 136 37" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round"/></g>
  </g>
 }
 return stage({f,poster,chapter,t,cuts,total:salesFrames,title,detail,bg:sc.bg,glow:sc.glow,accent:sc.accent,word:sc.word,url:'github.com/Yogapmana/SalesLead',children:web(),closing:{mark:'S',name:'SalesLead',tag:'From model score to sales action',cta:'View repository ↗'}})
}

function jcashPrint(frame){
 const poster=frame==null,f=poster?40:frame,cuts=[0,84,168,252,336],chapter=cuts.findLastIndex(x=>x<=f),t=f-cuts[chapter]
 const [title,detail]=stories['05'].steps[chapter]
 const scenes=[{bg:'#06251d',glow:'#059669',accent:'#34d399',word:'JCASH1'},{bg:'#07182e',glow:'#0284c7',accent:'#38bdf8',word:'JCASH2'},{bg:'#2e1065',glow:'#7c3aed',accent:'#c4b5fd',word:'JCASH3'},{bg:'#3a1402',glow:'#d97706',accent:'#fbbf24',word:'JCASH4'},{bg:'#06251d',glow:'#059669',accent:'#34d399',word:'JCASHEND'}]
 const sc=scenes[chapter]
 const phone=(children)=><g transform={`translate(0 ${Math.sin(f/18)*3}) rotate(${[-4,3,-3,4][chapter%4]})`}>
  <rect x="-62" y="-92" width="124" height="196" rx="24" fill="#0b1220"/>
  <rect x="-54" y="-84" width="108" height="180" rx="18" fill="#f8fafc"/>
  <rect x="-18" y="-80" width="36" height="6" rx="3" fill="#0b1220"/>
  {children}
 </g>
 const side=(e,h,sub,items)=><g>
  <text x="-150" y="-58" fontSize="8" fontWeight="950" letterSpacing="2" fill={sc.accent}>{e}</text>
  <text x="-150" y="-30" fontSize="21" fontWeight="950" letterSpacing="-.6" fill="#ffffff">{h}</text>
  <text x="-150" y="-12" fontSize="8.5" fill="#ffffff" opacity=".75">{sub}</text>
  {items.map((w,i)=><g key={w} opacity={poster?1:ease((t-10-i*10)/12)}><circle cx="-142" cy={18+i*28} r="4" fill={sc.accent}/><text x="-130" y={22+i*28} fontSize="9.5" fontWeight="800" fill="#ffffff">{w}</text></g>)}
 </g>
 const web=()=>{
  if(chapter===0) return <g>{side('FLUTTER · FIRESTORE','J-Cash','Keuangan pribadi realtime',['Saldo otomatis','Kategori dinamis','Statistik lengkap'])}
   <g transform="translate(88 8)">{phone(<g>
    <text x="-38" y="-52" fontSize="9" fontWeight="900" fill="#64748b">SALDO</text>
    <text x="-38" y="-28" fontSize="19" fontWeight="950" fill="#0f172a">Rp 4,82 jt</text>
    <rect x="-38" y="-14" width="76" height="34" rx="11" fill="#059669"/>
    <text x="0" y="2" textAnchor="middle" fontSize="8" fontWeight="900" fill="#ffffff">Firestore realtime</text>
    <text x="0" y="14" textAnchor="middle" fontSize="7" fill="#d1fae5">tersinkron sekarang</text>
    {[['Masuk','+'],['Keluar','−'],['Tabungan','◎']].map(([w,s],i)=><g key={w}><rect x={-38+i*27} y="32" width="23" height="23" rx="8" fill="#ecfdf5"/><text x={-26+i*27} y="47" textAnchor="middle" fontSize="11" fontWeight="950" fill="#047857">{s}</text><text x={-26+i*27} y="66" textAnchor="middle" fontSize="5.5" fill="#64748b">{w}</text></g>)}
   </g>)}</g></g>
  if(chapter===1) return <g>{side('TRANSAKSI','Saldo bergerak','Setiap catatan langsung terasa',['Edit manual bisa','Catatan per transaksi','Pull to refresh'])}
   <g transform="translate(88 8)">{phone(<g>
    <text x="-38" y="-54" fontSize="11" fontWeight="950" fill="#0f172a">Riwayat</text>
    {[['Gaji','+3.500.000','#059669'],['Makan','−45.000','#dc2626'],['Tabungan','−500.000','#2563eb']].map(([w,v,c],i)=><g key={w} opacity={poster?1:ease((t-8-i*10)/12)}>
     <rect x="-40" y={-40+i*38} width="80" height="30" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
     <circle cx="-28" cy={-25+i*38} r="6" fill={c}/><text x="-18" y={-21+i*38} fontSize="7.5" fontWeight="900" fill="#0f172a">{w}</text>
     <text x="34" y={-21+i*38} textAnchor="end" fontSize="6.5" fontWeight="900" fill={c}>{v}</text></g>)}
   </g>)}</g></g>
  if(chapter===2) return <g>{side('STATISTIK','Lihat polanya','Grafik tren dan pie chart',['Filter custom','Ringkasan keseluruhan','fl_chart'])}
   <g transform="translate(88 8)">{phone(<g>
    <text x="-38" y="-54" fontSize="11" fontWeight="950" fill="#0f172a">Statistik</text>
    <circle cx="0" cy="-8" r="27" fill="none" stroke="#e2e8f0" strokeWidth="11"/>
    <circle cx="0" cy="-8" r="27" fill="none" stroke="#7c3aed" strokeWidth="11" pathLength="1" strokeDasharray="1" strokeDashoffset={1-.62*ease(t/48)} transform="rotate(-90 0 -8)"/>
    <text x="0" y="-4" textAnchor="middle" fontSize="13" fontWeight="950" fill="#0f172a">62%</text>
    <path d="M-38 62L-20 48L-4 54L14 36L38 42" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(t/48)}/>
   </g>)}</g></g>
  return <g>{side('PENGINGAT','Tetap tercatat','Notifikasi dan detail transaksi',['Google Sign-In','Firebase Auth','Provider state'])}
   <g transform="translate(88 8)">{phone(<g>
    <rect x="-40" y="-58" width="80" height="52" rx="13" fill="#fffbeb" stroke="#fde68a"/>
    <text x="-30" y="-38" fontSize="8" fontWeight="950" fill="#92400e">NOTIFIKASI</text>
    <text x="-30" y="-22" fontSize="8" fontWeight="800" fill="#0f172a">Tabungan bulan ini</text>
    <text x="-30" y="-10" fontSize="8" fill="#64748b">sudah tercatat rapi.</text>
    <rect x="-40" y="8" width="80" height="58" rx="13" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="-30" y="28" fontSize="8" fontWeight="950" fill="#0f172a">Catatan transaksi</text>
    <text x="-30" y="44" fontSize="7.5" fill="#64748b">detailnya ikut tersimpan</text>
   </g>)}</g></g>
 }
 return stage({f,poster,chapter,t,cuts,total:jcashFrames,title,detail,bg:sc.bg,glow:sc.glow,accent:sc.accent,word:sc.word,url:'github.com/ardlikafi/J-cash',children:<g><rect x="-164" y="-86" width="328" height="198" fill={sc.bg}/>{web()}</g>,closing:{mark:'J',name:'J-Cash',tag:'Flutter finance, Firestore realtime',cta:'View repository ↗'}})
}

function sentientPrint(frame){
 const poster=frame==null,f=poster?40:frame,cuts=[0,84,168,252,336],chapter=cuts.findLastIndex(x=>x<=f),t=f-cuts[chapter]
 const [title,detail]=stories['06'].steps[chapter]
 const scenes=[{bg:'#000a26',glow:'#1d4ed8',accent:'#93c5fd',word:'SENT1'},{bg:'#1a1207',glow:'#b45309',accent:'#fbbf24',word:'SENT2'},{bg:'#06251d',glow:'#059669',accent:'#34d399',word:'SENT3'},{bg:'#2e1065',glow:'#7c3aed',accent:'#c4b5fd',word:'SENT4'},{bg:'#000a26',glow:'#1d4ed8',accent:'#93c5fd',word:'SENTEND'}]
 const sc=scenes[chapter]
 const board=(x,y,cell)=>{const sq=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)sq.push(<rect key={r+'-'+c} x={x+c*cell} y={y+r*cell} width={cell} height={cell} fill={(r+c)%2?'#7c4a21':'#ecd7b0'}/>)
  const mv=ease(t/52)
  return <g>{sq}<rect x={x-4} y={y-4} width={cell*8+8} height={cell*8+8} rx="8" fill="none" stroke="#3b2410" strokeWidth="5"/>
   <text x={x+cell*4.5} y={y+cell*7.78} textAnchor="middle" fontSize={cell*.92} fill="#111827">♟</text>
   <text x={x+cell*3.5} y={y+cell*.82} textAnchor="middle" fontSize={cell*.92} fill="#f8fafc">♞</text>
   <text x={x+cell*(1.5+mv)} y={y+cell*(6.82-mv*2)} textAnchor="middle" fontSize={cell*1.05} fill="#ffffff" stroke="#111827" strokeWidth=".6">♞</text>
   <circle cx={x+cell*2.5} cy={y+cell*4.5} r={cell*.16} fill="#2563eb" opacity={.35+.65*mv}/>
   <text x={x+cell*.5} y={y+cell*7.82} textAnchor="middle" fontSize={cell*.95} fill="#f8fafc">♜</text>
   <text x={x+cell*7.5} y={y+cell*.82} textAnchor="middle" fontSize={cell*.95} fill="#111827">♜</text></g>}
 const side=(e,h,sub,items)=><g>
  <text x="-150" y="-58" fontSize="8" fontWeight="950" letterSpacing="2" fill={sc.accent}>{e}</text>
  <text x="-150" y="-30" fontSize="20" fontWeight="950" letterSpacing="-.6" fill="#ffffff">{h}</text>
  <text x="-150" y="-12" fontSize="8.5" fill="#ffffff" opacity=".75">{sub}</text>
  {items.map((w,i)=><g key={w} opacity={poster?1:ease((t-10-i*10)/12)}><circle cx="-142" cy={18+i*28} r="4" fill={sc.accent}/><text x="-130" y={22+i*28} fontSize="9.5" fontWeight="800" fill="#ffffff">{w}</text></g>)}
 </g>
 const web=()=>{
  if(chapter===0) return <g><rect x="-164" y="-86" width="328" height="198" fill="#000a26"/>
   <g transform={`translate(${-150+30*ease(t/50)} -80) scale(${1.06-.06*ease(t/50)})`}>{board(0,0,23)}</g>
   <rect x="52" y="-86" width="112" height="198" fill="#000a26" opacity=".88"/>
   <text x="66" y="-44" fontSize="30" fill="#ffffff">♞</text>
   <text x="66" y="-8" fontSize="17" fontWeight="950" fill="#ffffff">Sentient</text>
   <text x="66" y="12" fontSize="17" fontWeight="950" fill="#93c5fd">Chess</text>
   <text x="66" y="34" fontSize="7.5" fill="#d6e5f2">Komunitas catur,</text>
   <text x="66" y="46" fontSize="7.5" fill="#d6e5f2">bukan sekadar papan.</text>
   <text x="66" y="78" fontSize="7" fontWeight="900" letterSpacing="1.5" fill="#93c5fd">FLUTTER · DART</text></g>
  if(chapter===1) return <g><rect x="-164" y="-86" width="328" height="198" fill="#171006"/>
   <g opacity=".5" transform="translate(-164 -86) scale(.92)">{board(0,0,21)}</g>
   <g transform={`translate(${30+40*ease(t/40)} -64)`}>
    <rect x="0" y="0" width="150" height="168" rx="14" fill="#fffaf0"/>
    <text x="14" y="26" fontSize="7" fontWeight="950" letterSpacing="2" fill="#b45309">COURSE · ARTICLE</text>
    <text x="14" y="48" fontSize="15" fontWeight="950" fill="#1c1207">Belajar di sela</text>
    <text x="14" y="66" fontSize="15" fontWeight="950" fill="#1c1207">bermain</text>
    {[['♞','Course video'],['♟','Article strategi'],['♜','Puzzle taktik']].map(([g,w],i)=><g key={w} opacity={poster?1:ease((t-10-i*10)/12)}>
     <text x="16" y={96+i*26} fontSize="15" fill="#7c4a21">{g}</text>
     <text x="38" y={95+i*26} fontSize="9" fontWeight="850" fill="#1c1207">{w}</text></g>)}
   </g></g>
  if(chapter===2) return <g><rect x="-164" y="-86" width="328" height="198" fill="#f4f1e8"/>
   {[['01','Event','Turnamen komunitas'],['02','Course','Belajar dari master'],['03','Article','Tips dan strategi'],['04','Shop','Perlengkapan catur']].map(([n,w,sub],i)=><g key={w} opacity={poster?1:ease((t-6-i*9)/12)}>
    <text x="-148" y={-38+i*42} fontSize="26" fontWeight="950" fill={i===1?'#059669':'#d6cdb8'}>{n}</text>
    <text x="-92" y={-44+i*42} fontSize="15" fontWeight="950" fill="#14231a">{w}</text>
    <text x="-92" y={-28+i*42} fontSize="8" fill="#6b7280">{sub}</text>
    <path d={`M-148 ${-20+i*42}H148`} stroke="#ddd5c0"/></g>)}
  </g>
  return <g><rect x="-164" y="-86" width="328" height="198" fill="#12082e"/>
   <rect x="-148" y="-70" width="150" height="150" rx="16" fill="#1d4ed8"/>
   <text x="-73" y="6" textAnchor="middle" fontSize="64" fill="#ffffff">♞</text>
   <text x="-73" y="36" textAnchor="middle" fontSize="10" fontWeight="950" fill="#ffffff">Sentient Player</text>
   <text x="-73" y="52" textAnchor="middle" fontSize="7.5" fill="#bfdbfe">Firebase Auth · Firestore</text>
   {[['Google Sign-In','Masuk sekali ketuk'],['Foto profil','Image picker'],['Subscription','Liked items tersimpan']].map(([w,sub],i)=><g key={w} opacity={poster?1:ease((t-8-i*10)/12)}>
    <rect x="16" y={-70+i*52} width="132" height="42" rx="12" fill="#ffffff" opacity=".08" stroke="#ffffff" strokeOpacity=".22"/>
    <text x="30" y={-46+i*52} fontSize="10" fontWeight="950" fill="#ffffff">{w}</text>
    <text x="30" y={-32+i*52} fontSize="7.5" fill="#c4b5fd">{sub}</text></g>)}
  </g>
 }
 return stage({f,poster,chapter,t,cuts,total:sentientFrames,title,detail,bg:sc.bg,glow:sc.glow,accent:sc.accent,word:sc.word,url:'github.com/ardlikafi/Sentient-Apps-New',children:<g><rect x="-164" y="-86" width="328" height="198" fill={sc.bg}/>{web()}</g>,closing:{mark:'♞',name:'Sentient Chess',tag:'Flutter chess, built for community',cta:'View repository ↗'}})
}

function pasaPrint(frame){
 const poster=frame==null,f=poster?40:frame,cuts=[0,84,168,252,336],chapter=cuts.findLastIndex(x=>x<=f),t=f-cuts[chapter]
 const [title,detail]=stories['07'].steps[chapter]
 const scenes=[{bg:'#162938',glow:'#59a5d6',accent:'#7cc4ea',word:'PASA1'},{bg:'#0b2e2a',glow:'#0d9488',accent:'#2dd4bf',word:'PASA2'},{bg:'#2a1602',glow:'#d97706',accent:'#fbbf24',word:'PASA3'},{bg:'#1e1b4b',glow:'#6366f1',accent:'#a5b4fc',word:'PASA4'},{bg:'#162938',glow:'#59a5d6',accent:'#7cc4ea',word:'PASAEND'}]
 const sc=scenes[chapter]
 const nav=<g><rect x="-164" y="-86" width="328" height="26" fill="#162938"/>
  <rect x="-152" y="-80" width="15" height="15" rx="4" fill="#59a5d6"/><text x="-144" y="-68" textAnchor="middle" fontSize="9" fontWeight="950" fill="#ffffff">P</text>
  <text x="-132" y="-68" fontSize="9" fontWeight="950" letterSpacing="1.5" fill="#ffffff">PASA</text>
  {['Beranda','Lowongan','Perusahaan','Tentang'].map((w,i)=><text key={w} x={-38+i*52} y="-68" fontSize="7.5" fontWeight={i===chapter%4?'950':'650'} fill={i===chapter%4?'#7cc4ea':'#ffffff'} opacity={i===chapter%4?1:.75}>{w}</text>)}
 </g>
 const head=(e,h,sub)=><g><text x="-148" y="-38" fontSize="8" fontWeight="950" letterSpacing="2" fill="#2f7fb3">{e}</text>
  <text x="-148" y="-14" fontSize="21" fontWeight="950" letterSpacing="-.6" fill="#162938">{h}</text>
  <text x="-148" y="2" fontSize="8.5" fill="#64748b">{sub}</text></g>
 const index=(active)=><g><rect x="-164" y="-86" width="104" height="198" fill="#162938"/>
  <text x="-148" y="-58" fontSize="20" fontWeight="950" fill="#ffffff">PASA</text>
  {['Beranda','Lowongan','Layanan','Tentang'].map((w,i)=><g key={w}>
   <text x="-148" y={-18+i*34} fontSize="9" fontWeight="950" fill={i===active?'#7cc4ea':'#5b7a90'}>0{i+1}</text>
   <text x="-124" y={-18+i*34} fontSize="10" fontWeight={i===active?'950':'650'} fill={i===active?'#ffffff':'#9db8c9'}>{w}</text>
   {i===active && <rect x="-148" y={-10+i*34} width="72" height="3" fill="#59a5d6"/>}</g>)}
 </g>
 const web=()=>{
  if(chapter===0) return <g>{index(0)}<rect x="-60" y="-86" width="224" height="198" fill="#eef6fc"/>
   <text x="-40" y="-48" fontSize="7.5" fontWeight="950" letterSpacing="2" fill="#2f7fb3">PLATFORM SKILL DAN JASA</text>
   <text x="-40" y="-8" fontSize="30" fontWeight="950" letterSpacing="-1" fill="#162938">Skill ketemu</text>
   <text x="-40" y="26" fontSize="30" fontWeight="950" letterSpacing="-1" fill="#59a5d6">kebutuhan.</text>
   <text x="-40" y="50" fontSize="8.5" fill="#475569">Fitur gratis untuk pengguna baru.</text>
   <rect x="-40" y="66" width="70" height="24" fill="#162938"/><text x="-5" y="82" textAnchor="middle" fontSize="8.5" fontWeight="950" fill="#ffffff">DAFTAR</text>
   <text x="44" y="82" fontSize="8.5" fontWeight="950" fill="#162938">MASUK →</text>
   <text x="128" y="96" textAnchor="middle" fontSize="86" fontWeight="950" fill="#bee2f9">P</text></g>
  if(chapter===1) return <g>{index(1)}<rect x="-60" y="-86" width="224" height="198" fill="#ffffff"/>
   <text x="-40" y="-54" fontSize="16" fontWeight="950" fill="#162938">Kerja yang jelas gajinya</text>
   {[['PixelCraft Studios','Game Programmer','Rp 10–15 jt'],['ByteBridge Solutions','Cloud Engineer','Rp 12–18 jt'],['TrendLoom Inc','Web Developer','Rp 10–15 jt']].map(([w,role,pay],i)=><g key={w} opacity={poster?1:ease((t-8-i*10)/12)}>
    <path d={`M-40 ${-34+i*44}H148`} stroke="#e2e8f0"/>
    <text x="-40" y={-14+i*44} fontSize="10" fontWeight="950" fill="#162938">{w}</text>
    <text x="-40" y={0+i*44} fontSize="8" fill="#64748b">{role}</text>
    <text x="148" y={-14+i*44} textAnchor="end" fontSize="10" fontWeight="950" fill="#047857">{pay}</text></g>)}
  </g>
  if(chapter===2) return <g>{index(2)}<rect x="-60" y="-86" width="224" height="198" fill="#162938"/>
   {[['Platform','Inovatif'],['Fitur Skill','Gratis'],['Jasa','Profesional']].map(([a,b],i)=><g key={a} opacity={poster?1:ease((t-8-i*10)/12)}>
    <text x={-40+i*8} y={-30+i*52} fontSize="24" fontWeight="950" fill={i===1?'#59a5d6':'#ffffff'}>{a}</text>
    <text x={-40+i*8} y={-6+i*52} fontSize="24" fontWeight="950" fill={i===1?'#ffffff':'#7cc4ea'}>{b}</text></g>)}
  </g>
  return <g>{index(3)}<rect x="-60" y="-86" width="224" height="198" fill="#eef6fc"/>
   <text x="-40" y="-48" fontSize="20" fontWeight="950" fill="#162938">Masuk, lalu mulai</text>
   <rect x="-40" y="-30" width="188" height="30" fill="#ffffff" stroke="#bee2f9"/><text x="-26" y="-11" fontSize="9" fill="#64748b">Email</text>
   <rect x="-40" y="10" width="188" height="30" fill="#ffffff" stroke="#bee2f9"/><text x="-26" y="29" fontSize="9" fill="#64748b">Password</text>
   <rect x="-40" y="52" width="188" height="32" fill="#59a5d6"/><text x="54" y="73" textAnchor="middle" fontSize="10" fontWeight="950" fill="#ffffff">Login</text>
   <text x="-40" y="102" fontSize="8" fill="#475569">Belum punya akun? Register · Lihat Perusahaan</text></g>
 }
 return stage({f,poster,chapter,t,cuts,total:pasaFrames,title,detail,bg:sc.bg,glow:sc.glow,accent:sc.accent,word:sc.word,url:'github.com/ardlikafi/PASA',children:web(),closing:{mark:'P',name:'PASA',tag:'Skill dan jasa, satu platform',cta:'View repository ↗'}})
}


function sintaPrint(frame){
 const poster=frame==null,f=poster?40:frame,cuts=[0,84,168,252,336],chapter=cuts.findLastIndex(x=>x<=f),t=f-cuts[chapter]
 const [title,detail]=stories['08'].steps[chapter]
 const scenes=[{bg:'#0b1026',glow:'#4f46e5',accent:'#818cf8',word:'SINTA1'},{bg:'#04202b',glow:'#06b6d4',accent:'#22d3ee',word:'SINTA2'},{bg:'#2a1602',glow:'#d97706',accent:'#fbbf24',word:'SINTA3'},{bg:'#06251d',glow:'#059669',accent:'#34d399',word:'SINTA4'},{bg:'#0b1026',glow:'#4f46e5',accent:'#818cf8',word:'SINTAEND'}]
 const sc=scenes[chapter]
 const rows=[['Jurnal A','S2','editor@…','APC ✓'],['Jurnal B','S3','redaksi@…','APC ✓'],['Jurnal C','S2','contact@…','—'],['Jurnal D','S4','admin@…','APC ✓']]
 const web=()=>{
  if(chapter===0) return <g><rect x="-164" y="-86" width="328" height="198" fill="#0f1633"/>
   <text x="-148" y="-52" fontSize="8" fontWeight="950" letterSpacing="2" fill="#818cf8">STREAMLIT · PYTHON</text>
   <text x="-148" y="-20" fontSize="25" fontWeight="950" fill="#ffffff">SINTA journals,</text>
   <text x="-148" y="8" fontSize="25" fontWeight="950" fill="#22d3ee">harvested.</text>
   <text x="-148" y="32" fontSize="8.5" fill="#c7d2fe">Kontak editor dan biaya APC, terkumpul otomatis.</text>
   <g transform={`translate(0 ${-30+60*ease(t/52)})`}><rect x="-148" y="44" width="296" height="26" fill="#4f46e5" opacity=".35"/><rect x="-148" y="44" width="296" height="2" fill="#22d3ee"/></g>
   {[['Scrape','BeautifulSoup'],['Clean','Pandas'],['Mail','SMTP Gmail']].map(([w,sub],i)=><g key={w}><text x={-148+i*104} y="96" fontSize="11" fontWeight="950" fill="#ffffff">{w}</text><text x={-148+i*104} y="108" fontSize="7" fill="#a5b4fc">{sub}</text></g>)}
  </g>
  if(chapter===1) return <g><rect x="-164" y="-86" width="328" height="198" fill="#ffffff"/>
   <rect x="-164" y="-86" width="328" height="30" fill="#0f1633"/>
   {['JURNAL','AKREDITASI','KONTAK','APC'].map((w,i)=><text key={w} x={-148+i*82} y="-66" fontSize="8" fontWeight="950" letterSpacing="1" fill="#a5b4fc">{w}</text>)}
   {rows.map((r,i)=><g key={r[0]} opacity={poster?1:ease((t-6-i*9)/12)}>
    <rect x="-164" y={-48+i*38} width="328" height="38" fill={i%2?'#f5f7ff':'#ffffff'}/>
    {r.map((c,j)=><text key={j} x={-148+j*82} y={-24+i*38} fontSize="10" fontWeight={j===0?'950':'700'} fill={j===3?'#047857':'#1e293b'}>{c}</text>)}</g>)}
   <rect x="-164" y={-48+38*Math.min(3,Math.floor(t/16))} width="4" height="38" fill="#06b6d4"/>
  </g>
  if(chapter===2) return <g><rect x="-164" y="-86" width="328" height="198" fill="#fffaf0"/>
   <text x="-148" y="-52" fontSize="8" fontWeight="950" letterSpacing="2" fill="#b45309">MAILER · SMTP GMAIL</text>
   <text x="-148" y="-22" fontSize="22" fontWeight="950" fill="#1c1207">Dari tabel ke inbox editor</text>
   {[0,1,2].map(i=><g key={i} opacity={poster?1:ease((t-8-i*12)/14)} transform={`translate(${-120+i*96+18*ease(t/50)} ${6-i*8}) rotate(${-4+i*4})`}>
    <rect x="0" y="0" width="118" height="76" rx="8" fill="#ffffff" stroke="#ead9bd"/>
    <path d="M0 8L59 44L118 8" fill="none" stroke="#d97706" strokeWidth="3"/>
    <text x="12" y="66" fontSize="7.5" fontWeight="900" fill="#92400e">editor@jurnal…</text></g>)}
  </g>
  return <g><rect x="-164" y="-86" width="328" height="198" fill="#06251d"/>
   <text x="-148" y="-40" fontSize="34" fontWeight="950" fill="#ffffff">Cari jurnal</text>
   <text x="-148" y="-2" fontSize="34" fontWeight="950" fill="#34d399">tanpa scroll</text>
   <text x="-148" y="36" fontSize="34" fontWeight="950" fill="#ffffff">manual.</text>
   <text x="-148" y="66" fontSize="9" fill="#a7f3d0">Streamlit · Requests · BeautifulSoup · Pandas · lxml</text>
   <text x="118" y="92" textAnchor="middle" fontSize="52" fontWeight="950" fill="#064e3b">S</text></g>
 }
 return stage({f,poster,chapter,t,cuts,total:sintaFrames,title,detail,bg:sc.bg,glow:sc.glow,accent:sc.accent,word:sc.word,url:'github.com/ardlikafi/Sinta-Journal-Scrapper',children:web(),closing:{mark:'S',name:'SINTA Scrapper',tag:'Find journals. Contact editors.',cta:'View repository ↗'}})
}

function metaPrint(frame){
 const poster=frame==null,f=poster?40:frame,cuts=[0,84,168,252,336],chapter=cuts.findLastIndex(x=>x<=f),t=f-cuts[chapter]
 const [title,detail]=stories['09'].steps[chapter]
 const scenes=[{bg:'#1a0b2e',glow:'#7c3aed',accent:'#c4b5fd',word:'META1'},{bg:'#2b0a1e',glow:'#db2777',accent:'#f9a8d4',word:'META2'},{bg:'#04202b',glow:'#0891b2',accent:'#22d3ee',word:'META3'},{bg:'#1a1207',glow:'#d97706',accent:'#fbbf24',word:'META4'},{bg:'#1a0b2e',glow:'#7c3aed',accent:'#c4b5fd',word:'METAEND'}]
 const sc=scenes[chapter]
 const photoGrid=<g>{['#f59e0b','#06b6d4','#ec4899','#22c55e','#6366f1','#f97316'].map((c,i)=><g key={c}>
   <rect x={-164+(i%3)*110} y={-86+Math.floor(i/3)*99} width="110" height="99" fill={c}/>
   <circle cx={-128+(i%3)*110} cy={-52+Math.floor(i/3)*99} r="17" fill="#ffffff" opacity=".55"/>
   <path d={`M${-164+(i%3)*110} ${13+Math.floor(i/3)*99}L${-118+(i%3)*110} ${-34+Math.floor(i/3)*99}L${-54+(i%3)*110} ${13+Math.floor(i/3)*99}Z`} fill="#000000" opacity=".22"/></g>)}</g>
 const popup=(x,y)=><g transform={`translate(${x} ${y})`}>
   <rect x="0" y="0" width="168" height="150" rx="14" fill="#ffffff"/>
   <rect x="0" y="0" width="168" height="34" rx="14" fill="#17102b"/>
   <text x="14" y="22" fontSize="10" fontWeight="950" fill="#ffffff">Metadata Generator</text>
   <text x="14" y="54" fontSize="7" fontWeight="950" letterSpacing="1.5" fill="#7c3aed">TITLE</text>
   <rect x="14" y="60" width="140" height="9" rx="4.5" fill="#e9e4ff"/><rect x="14" y="60" width={140*ease(t/44)} height="9" rx="4.5" fill="#7c3aed"/>
   <text x="14" y="88" fontSize="7" fontWeight="950" letterSpacing="1.5" fill="#7c3aed">KEYWORDS</text>
   {['sunset','mountain','travel','nature'].map((w,i)=><g key={w} opacity={poster?1:ease((t-14-i*8)/10)}>
    <rect x={14+(i%2)*72} y={96+Math.floor(i/2)*24} width="64" height="18" rx="9" fill="#f3efff"/>
    <text x={46+(i%2)*72} y={108+Math.floor(i/2)*24} textAnchor="middle" fontSize="8" fontWeight="850" fill="#4c1d95">{w}</text></g>)}
  </g>
 const web=()=>{
  if(chapter===0) return <g>{photoGrid}<rect x="-164" y="52" width="328" height="60" fill="#17102b" opacity=".92"/>
   <text x="-148" y="82" fontSize="19" fontWeight="950" fill="#ffffff">Metadata, generated.</text>
   <text x="-148" y="100" fontSize="8.5" fill="#c4b5fd">Shutterstock · Adobe Stock · dan lainnya</text></g>
  if(chapter===1) return <g>{photoGrid}<rect x="-164" y="-86" width="328" height="198" fill="#17102b" opacity=".45"/>{popup(-84,-76)}</g>
  if(chapter===2) return <g><rect x="-164" y="-86" width="328" height="198" fill="#04202b"/>
   <text x="-148" y="-46" fontSize="22" fontWeight="950" fill="#ffffff">Tags yang menjual aset</text>
   {['golden hour','alpine lake','wanderlust','landscape','serene','adventure','reflection','dusk'].map((w,i)=><g key={w} opacity={poster?1:ease((t-6-i*7)/10)}>
    <rect x={-148+(i%4)*76} y={-24+Math.floor(i/4)*44} width="68" height="30" rx="15" fill={i%3?'#0e3a4a':'#22d3ee'}/>
    <text x={-114+(i%4)*76} y={-5+Math.floor(i/4)*44} textAnchor="middle" fontSize="8" fontWeight="900" fill={i%3?'#a5f3fc':'#083344'}>{w}</text></g>)}
   <text x="-148" y="92" fontSize="9" fill="#a5f3fc">Title, description, keywords — siap upload.</text></g>
  return <g><rect x="-164" y="-86" width="328" height="198" fill="#171006"/>
   {[['popup','UI ekstensi'],['content','Isi form otomatis'],['background','Proses di belakang']].map(([w,sub],i)=><g key={w} opacity={poster?1:ease((t-8-i*10)/12)}>
    <text x="-148" y={-34+i*48} fontSize="20" fontWeight="950" fill={i===1?'#fbbf24':'#ffffff'}>{w}.js</text>
    <text x="20" y={-34+i*48} fontSize="9" fill="#d6cdb8">{sub}</text>
    <path d={`M-148 ${-18+i*48}H148`} stroke="#3a2c14"/></g>)}
   <text x="-148" y="102" fontSize="8" fontWeight="900" letterSpacing="1.5" fill="#fbbf24">CHROME EXTENSION · JAVASCRIPT</text></g>
 }
 return stage({f,poster,chapter,t,cuts,total:metaFrames,title,detail,bg:sc.bg,glow:sc.glow,accent:sc.accent,word:sc.word,url:'github.com/ardlikafi/metadata_extension',children:web(),closing:{mark:'M',name:'Metadata Extension',tag:'Upload more. Type less.',cta:'View repository ↗'}})
}

function constrPrint(frame){
 const poster=frame==null,f=poster?40:frame,cuts=[0,84,168,252,336],chapter=cuts.findLastIndex(x=>x<=f),t=f-cuts[chapter]
 const [title,detail]=stories['10'].steps[chapter]
 const scenes=[{bg:'#0b1220',glow:'#f59e0b',accent:'#fbbf24',word:'CONSTR1'},{bg:'#0a1f2e',glow:'#0284c7',accent:'#38bdf8',word:'CONSTR2'},{bg:'#06251d',glow:'#059669',accent:'#34d399',word:'CONSTR3'},{bg:'#1e1b4b',glow:'#6366f1',accent:'#a5b4fc',word:'CONSTR4'},{bg:'#0b1220',glow:'#f59e0b',accent:'#fbbf24',word:'CONSTREND'}]
 const sc=scenes[chapter]
 const blueprint=<g>{Array.from({length:9},(_,i)=><path key={'v'+i} d={`M${-164+i*41} -86V112`} stroke="#1e293b"/>)}
  {Array.from({length:6},(_,i)=><path key={'h'+i} d={`M-164 ${-86+i*40}H164`} stroke="#1e293b"/>)}</g>
 const web=()=>{
  if(chapter===0) return <g><rect x="-164" y="-86" width="328" height="198" fill="#0b1220"/>{blueprint}
   <rect x="-148" y="-66" width="34" height="34" rx="8" fill="#f59e0b"/><text x="-131" y="-42" textAnchor="middle" fontSize="19">⛑</text>
   <text x="-102" y="-42" fontSize="19" fontWeight="950" fill="#ffffff">ConstrAA<tspan fill="#f59e0b">Reports</tspan></text>
   <text x="-148" y="2" fontSize="24" fontWeight="950" fill="#ffffff">Manajemen proyek</text>
   <text x="-148" y="32" fontSize="24" fontWeight="950" fill="#fbbf24">konstruksi sipil</text>
   <text x="-148" y="58" fontSize="8.5" fill="#94a3b8">Untuk mahasiswa teknik sipil, kontraktor, praktisi lapangan.</text>
   <path d="M-148 92H148" stroke="#f59e0b" strokeWidth="3" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(t/50)}/></g>
  if(chapter===1) return <g><rect x="-164" y="-86" width="328" height="198" fill="#f8fafc"/>
   <text x="-148" y="-54" fontSize="8" fontWeight="950" letterSpacing="2" fill="#0284c7">LAPORAN HARIAN</text>
   <text x="-148" y="-28" fontSize="20" fontWeight="950" fill="#0f172a">Catatan lapangan, terstruktur</text>
   {[['Progres pekerjaan','68%'],['Cuaca','Cerah'],['Kendala','—'],['Material','Tercatat']].map(([w,v],i)=><g key={w} opacity={poster?1:ease((t-8-i*9)/12)}>
    <path d={`M-148 ${-8+i*30}H148`} stroke="#e2e8f0"/>
    <text x="-148" y={10+i*30} fontSize="10" fontWeight="850" fill="#334155">{w}</text>
    <text x="148" y={10+i*30} textAnchor="end" fontSize="10" fontWeight="950" fill="#0284c7">{v}</text></g>)}
  </g>
  if(chapter===2) return <g><rect x="-164" y="-86" width="328" height="198" fill="#06251d"/>
   <text x="-148" y="-54" fontSize="8" fontWeight="950" letterSpacing="2" fill="#34d399">ANALISIS KURVA-S</text>
   <text x="-148" y="-28" fontSize="20" fontWeight="950" fill="#ffffff">Rencana vs realisasi</text>
   <path d="M-130 88V-8H140" fill="none" stroke="#ffffff" strokeOpacity=".3"/>
   <path d="M-130 88C-70 84 -40 30 10 8C50 -10 100 -14 140 -16" fill="none" stroke="#94a3b8" strokeWidth="3" strokeDasharray="6 6"/>
   <path d="M-130 88C-70 86 -30 44 20 26C66 10 104 2 140 -2" fill="none" stroke="#34d399" strokeWidth="4" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(t/52)}/>
   <text x="60" y="-20" fontSize="8" fontWeight="900" fill="#94a3b8">RENCANA</text>
   <text x="60" y="34" fontSize="8" fontWeight="900" fill="#34d399">REALISASI</text></g>
  return <g><rect x="-164" y="-86" width="328" height="198" fill="#141033"/>
   <circle cx="-92" cy="8" r="42" fill="none" stroke="#a5b4fc" strokeWidth="3"/>
   <path d="M-110 8L-98 22L-72 -12" fill="none" stroke="#34d399" strokeWidth="6" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(t/36)}/>
   <text x="-24" y="-16" fontSize="19" fontWeight="950" fill="#ffffff">Email terkonfirmasi</text>
   <text x="-24" y="6" fontSize="9" fill="#c7d2fe">Redirect page menangani callback,</text>
   <text x="-24" y="22" fontSize="9" fill="#c7d2fe">confirmed, dan reset password.</text>
   <text x="-24" y="52" fontSize="8" fontWeight="900" letterSpacing="1.5" fill="#a5b4fc">NEXT.JS · SUPABASE · TAILWIND</text></g>
 }
 return stage({f,poster,chapter,t,cuts,total:constrFrames,title,detail,bg:sc.bg,glow:sc.glow,accent:sc.accent,word:sc.word,url:'github.com/ardlikafi/Redirect-Page-ConstrAAReport',children:web(),closing:{mark:'⛑',name:'ConstrAAReports',tag:'Catat proyek. Pantau deviasi.',cta:'View repository ↗'}})
}

function arcadePrint(frame){
 const poster=frame==null,f=poster?40:frame,cuts=[0,84,168,252,336],chapter=cuts.findLastIndex(x=>x<=f),t=f-cuts[chapter]
 const [title,detail]=stories['11'].steps[chapter]
 const scenes=[{bg:'#07182e',glow:'#4285f4',accent:'#7db3ff',word:'ARCADE1'},{bg:'#2a1602',glow:'#f9ab00',accent:'#fbbf24',word:'ARCADE2'},{bg:'#06251d',glow:'#34a853',accent:'#34d399',word:'ARCADE3'},{bg:'#2b0a1e',glow:'#ea4335',accent:'#fca5a5',word:'ARCADE4'},{bg:'#07182e',glow:'#4285f4',accent:'#7db3ff',word:'ARCADEEND'}]
 const sc=scenes[chapter]
 const pathD='M-130 78C-70 78 -80 18 -20 18C40 18 30 -34 92 -34'
 const web=()=>{
  if(chapter===0) return <g><rect x="-164" y="-86" width="328" height="198" fill="#07182e"/>
   <text x="-148" y="-48" fontSize="8" fontWeight="950" letterSpacing="2" fill="#7db3ff">GOOGLE CLOUD ARCADE × DICODING</text>
   <text x="-148" y="-12" fontSize="27" fontWeight="950" fill="#ffffff">Portal belajar</text>
   <text x="-148" y="20" fontSize="27" fontWeight="950" fill="#f9ab00">Kak Ardli</text>
   <text x="-148" y="46" fontSize="8.5" fill="#bfdbfe">Taklukkan lab, kumpulkan poin, klaim swag.</text>
   <path d={pathD} fill="none" stroke="#4285f4" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" transform="translate(0 34)"/>
   {[['#4285f4',-130,112],['#ea4335',-20,52],['#f9ab00',92,0]].map(([c,x,y],i)=><circle key={c} cx={x} cy={y} r={10+4*Math.sin(f/10+i)} fill={c}/>)}
  </g>
  if(chapter===1) return <g><rect x="-164" y="-86" width="328" height="198" fill="#fffaf0"/>
   <text x="-148" y="-54" fontSize="8" fontWeight="950" letterSpacing="2" fill="#b45309">CARA MAIN</text>
   <text x="-148" y="-26" fontSize="21" fontWeight="950" fill="#1c1207">Dari lab jadi poin</text>
   {[['Game Badge','~4–6 labs = 1 poin','#4285f4'],['Skill Badge','2 challenge labs = 1 poin','#34a853'],['Milestone','Kejar target berikutnya','#ea4335']].map(([w,sub,c],i)=><g key={w} opacity={poster?1:ease((t-8-i*10)/12)}>
    <circle cx="-128" cy={8+i*36} r="13" fill={c}/><text x="-128" y={13+i*36} textAnchor="middle" fontSize="11" fontWeight="950" fill="#ffffff">{i+1}</text>
    <text x="-102" y={4+i*36} fontSize="12" fontWeight="950" fill="#1c1207">{w}</text>
    <text x="-102" y={19+i*36} fontSize="8" fill="#78716c">{sub}</text></g>)}
  </g>
  if(chapter===2) return <g><rect x="-164" y="-86" width="328" height="198" fill="#06251d"/>
   <text x="-148" y="-50" fontSize="8" fontWeight="950" letterSpacing="2" fill="#34d399">CEK POIN · STRATEGI</text>
   <text x="-148" y="-18" fontSize="21" fontWeight="950" fill="#ffffff">Arcade Player</text>
   <text x="-148" y="4" fontSize="10" fill="#a7f3d0">Level 1 · Trooper</text>
   <rect x="-148" y="24" width="296" height="16" rx="8" fill="#ffffff" opacity=".14"/>
   <rect x="-148" y="24" width={296*.68*ease(t/50)} height="16" rx="8" fill="#34a853"/>
   <text x="-148" y="66" fontSize="9" fill="#d1fae5">Badges terkumpul · estimasi waktu · papan skor</text>
   <text x="118" y="102" textAnchor="middle" fontSize="30" fontWeight="950" fill="#064e3b">68%</text></g>
  return <g><rect x="-164" y="-86" width="328" height="198" fill="#2b0a1e"/>
   {[['Kaos','#4285f4'],['Jaket','#ea4335'],['Tas','#f9ab00'],['Botol','#34a853']].map(([w,c],i)=><g key={w} opacity={poster?1:ease((t-6-i*9)/12)}>
    <rect x={-148+i*76} y="-58" width="66" height="86" rx="12" fill={c}/>
    <text x={-115+i*76} y="-6" textAnchor="middle" fontSize="22" fill="#ffffff">★</text>
    <text x={-115+i*76} y="16" textAnchor="middle" fontSize="9" fontWeight="950" fill="#ffffff">{w}</text></g>)}
   <text x="-148" y="62" fontSize="17" fontWeight="950" fill="#ffffff">Galeri swag, QnA, komunitas</text>
   <text x="-148" y="84" fontSize="8.5" fill="#fecdd3">Chatbot interaktif dan panduan GEAR / Skills Google.</text></g>
 }
 return stage({f,poster,chapter,t,cuts,total:arcadeFrames,title,detail,bg:sc.bg,glow:sc.glow,accent:sc.accent,word:sc.word,url:'web-arcade-fasil-ardli.vercel.app',children:web(),closing:{mark:'★',name:'Web Arcade Fasil',tag:'Belajar cloud. Klaim swag.',cta:'Visit live website ↗'}})
}


export function predictiveArt(){
 const leads=[['Lead #1','1.00',100],['Lead #2','0.98',98],['Lead #3','priority',82]]
 return <svg viewBox="0 0 640 420" role="img" aria-label="Predictive Lead Scoring visual: bank marketing data ranked by a Random Forest model with ROC AUC 0.7817" fontFamily="Inter,Arial,sans-serif">
  <defs>
   <linearGradient id="predBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#101827"/><stop offset=".58" stopColor="#132a4a"/><stop offset="1" stopColor="#0b3d2e"/></linearGradient>
   <linearGradient id="predBar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#38bdf8"/><stop offset="1" stopColor="#34d399"/></linearGradient>
   <filter id="predBlur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="18"/></filter>
  </defs>
  <rect width="640" height="420" rx="24" fill="url(#predBg)"/>
  <circle cx="560" cy="34" r="130" fill="#38bdf8" opacity=".22" filter="url(#predBlur)"/>
  <circle cx="70" cy="390" r="120" fill="#34d399" opacity=".18" filter="url(#predBlur)"/>
  <text x="36" y="48" fontSize="12" fontWeight="900" letterSpacing="2.4" fill="#7dd3fc">BANK MARKETING · UCI DATASET</text>
  <text x="36" y="88" fontSize="38" fontWeight="950" letterSpacing="-1.2" fill="#ffffff">Hot leads, ranked first.</text>
  <text x="36" y="114" fontSize="15" fill="#cbd5e1">41,188 customers · 20 attributes · duration removed to avoid leakage</text>
  <g>
   <rect x="36" y="140" width="330" height="190" rx="20" fill="#ffffff" opacity=".96"/>
   <text x="58" y="172" fontSize="12" fontWeight="900" letterSpacing="1.8" fill="#2563eb">PRIORITY QUEUE</text>
   {leads.map(([label,score,w],i)=><g key={label}>
    <text x="58" y={205+i*42} fontSize="15" fontWeight="900" fill="#111827">{label}</text>
    <text x="344" y={205+i*42} textAnchor="end" fontSize="15" fontWeight="950" fill="#047857">{score}</text>
    <rect x="58" y={214+i*42} width="286" height="9" rx="4.5" fill="#e5e7eb"/>
    <rect x="58" y={214+i*42} width={286*w/100} height="9" rx="4.5" fill="url(#predBar)"/>
   </g>)}
  </g>
  <g>
   <rect x="390" y="140" width="214" height="190" rx="20" fill="#ffffff" opacity=".10" stroke="#ffffff" strokeOpacity=".28"/>
   <text x="414" y="172" fontSize="12" fontWeight="900" letterSpacing="1.8" fill="#a7f3d0">ROC CURVE</text>
   <path d="M424 292V196h146" fill="none" stroke="#ffffff" strokeOpacity=".35" strokeWidth="2"/>
   <path d="M424 292L570 196" fill="none" stroke="#ffffff" strokeOpacity=".35" strokeDasharray="5 6"/>
   <path d="M424 292C462 286 478 238 512 220C536 207 554 200 570 196" fill="none" stroke="#34d399" strokeWidth="5" strokeLinecap="round"/>
   <text x="414" y="318" fontSize="13" fill="#cbd5e1">ROC AUC</text>
   <text x="570" y="318" textAnchor="end" fontSize="24" fontWeight="950" fill="#ffffff">0.7817</text>
  </g>
  <g fontSize="13" fontWeight="850" fill="#ffffff">
   <rect x="36" y="352" width="176" height="36" rx="18" fill="#ffffff" opacity=".12" stroke="#ffffff" strokeOpacity=".25"/><text x="124" y="375" textAnchor="middle">Random Forest · 100 trees</text>
   <rect x="226" y="352" width="150" height="36" rx="18" fill="#ffffff" opacity=".12" stroke="#ffffff" strokeOpacity=".25"/><text x="301" y="375" textAnchor="middle">class_weight balanced</text>
   <rect x="390" y="352" width="214" height="36" rx="18" fill="#34d399"/><text x="497" y="375" textAnchor="middle" fill="#052e22">Accuracy 89.57%</text>
  </g>
 </svg>
}
export function workArt(id,frame){
 if(id==='03') return stressPrint(frame)
 if(id==='01') return calmPrint(frame)
 if(id==='02') return kingPrint(frame)
 if(id==='04') return salesPrint(frame)
 if(id==='05') return jcashPrint(frame)
 if(id==='06') return sentientPrint(frame)
 if(id==='07') return pasaPrint(frame)
 if(id==='08') return sintaPrint(frame)
 if(id==='09') return metaPrint(frame)
 if(id==='10') return constrPrint(frame)
 if(id==='11') return arcadePrint(frame)
 const animated=frame!=null
 const story=stories[id],step=animated?Math.min(2,Math.floor(frame/66)):0,t=animated?frame%66:65
 const [title,detail]=story.steps[step]
 const [paper,ink,draw]={
  '02':['#2649eb','#ffffff',files],
 }[id]
 const enter=ease(t/15),exit=animated&&step<2?ease((t-57)/9):0
 const u=animated?ease(t/52):1
 return <svg viewBox="0 0 480 360" aria-hidden="true" fill={ink} fontFamily="Inter,Arial,sans-serif">
  <rect width="480" height="360" fill={paper}/>
  <g className="printSubject" opacity={1-exit}>
   <g transform={animated?`translate(84 ${-11+14*(1-enter)}) scale(.65)`:undefined}>
    {draw(step,u,animated)}
   </g>
   {animated && <g opacity={enter} transform={`translate(0 ${(1-enter)*18})`}>
    <rect y="211" width="480" height="149" fill={paper}/>
    <text x="24" y="262" fontSize="37" fontWeight="700" letterSpacing="-1.6">{title}</text>
    <text x="26" y="300" fontSize="21">{detail}</text>
   </g>}
  </g>
  {animated && [0,1,2].map(i=><g key={i} transform={`translate(${26+i*145} 333)`}>
    <rect width="137" height="3" opacity=".3"/>
    <rect width={137*(i<step?1:i===step?t/65:0)} height="3"/>
  </g>)}
 </svg>
}
