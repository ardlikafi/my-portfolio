export const stressFrames=360
const stories = {
 '01': {
  steps:[
   ['Follow the market','Stock updates every 60 seconds'],
   ['Meet the community','Browse 12 member testimonials'],
   ['Learn together','Explore LCC Mentorship']
  ]
 },
 '02': {
  steps:[
   ['Opportunities','Track a role worth pursuing'],
   ['Personal notes','Save requirements and ideas'],
   ['Daily planner','Schedule the next action']
  ]
 },
 '03': {
  steps:[
   ['Frame your face','Use the front camera'],
   ['Read two signals','Forehead color changes and eyelid motion'],
   ['3 × 3 decision matrix','Match the pulse row to the eye column'],
   ['Stress estimate · 15%','Demo result · Readiness 95% · Research only']
  ]
 }
}

const ease = x=>1-(1-Math.max(0,Math.min(1,x)))**3
// The same print becomes the opening shot when an exhibit opens.
function market(step,u,animated){
 const frameFix=animated?"translate(20 10) scale(.56 1)":undefined
 if(step===1) return <g transform={`translate(${(1-u)*86} 0)`}>
  {[-1,0,1].map(i=><g key={i} transform={`translate(${240+i*186} 180) rotate(${i*8})`}>
   <rect x="-85" y="-81" width="170" height="162" fill={i?'#8dc9ae':'#fff7df'}/>
   <text x="-66" y="43" fontFamily="Georgia,serif" fontSize="148" fill="#014f41">“</text>
   {!i&&<text x="62" y="56" fontSize="21" textAnchor="end" fill="#014f41">12</text>}
  </g>)}
 </g>
 if(step===2) return <g fill="#fff9dd" transform={`translate(240 180) scale(${.88+u*.12})`}>
  <path fill="#a8e2ba" d="M-176 -88Q-80 -110 -4 -65V98Q-84 58 -176 76ZM176 -88Q80 -110 4 -65V98Q84 58 176 76Z"/>
  <text textAnchor="middle" y="40" fontSize="112" letterSpacing="-7" fontFamily="Georgia,serif" fill="#014f41">LCC</text>
 </g>
 return <>
  <text transform={frameFix} x="30" y="129" fill="#fff9e8" fontFamily="Georgia,serif" fontStyle="italic" letterSpacing="-8" fontSize="125">Calm</text>
  {Array.from({length:22},(_,i)=><path key={i} fill="none" stroke={i===0?'#fff9e8':'#99edbd'} strokeWidth={i===0?5:2.4}
   d={`M-20 ${260+i*7} C100 ${260+i*7} 107 ${137+i*10} 229 ${183+i*7} S390 ${175+i*10} 510 ${-38+i*14}`}
   pathLength="1" strokeDasharray="1" strokeDashoffset={1-u}/>)}
 </>
}

function files(step,u){
 return <g transform="translate(240 180) rotate(-11)">
  {['#11275a','#6694ff','#f7f6ee'].map((fill,i)=>{
   const label=['WORK','NOTES','PLAN'][(step+2-i)%3]
   const y=i*43+(i===2?66*(1-u):0)
   return <g key={i} transform={`translate(-140 ${y-125})`}>
    <path fill={fill} d="M0 10Q0 0 10 0H93L117 21H271Q280 21 280 31V159Q280 168 271 168H9Q0 168 0 159Z"/>
    <text x="15" y="16" fontSize="14" fontWeight="700" fill={i===2?'#1434b9':'white'}>{label}</text>
    {i===2 && <g fill="#173acf">
     {step===0 && <text x="15" y="134" fontWeight="800" fontSize="96" letterSpacing="-8">KAR</text>}
     {step===1 && [166,132,148,96].map((w,j)=><rect key={w} x="20" y={55+j*25} width={w*ease(2*u-j*.28)} height="8"/>)}
     {step===2 && <path fill="none" stroke="#173acf" strokeWidth="15" pathLength="1" strokeDasharray="1" strokeDashoffset={1-u} d="M38 92L83 132L170 48"/>}
     <path d="M221 58l10 8 10-14 10 14 10-8-4 23h-32Z"/>
    </g>}
   </g>
  })}
 </g>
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
 const chip=(x,y,label,sub,delay,fill)=>{const dy=Math.sin((f+delay)/13)*6,dx=Math.cos((f+delay)/19)*4;return <g transform={`translate(${x+dx} ${y+dy}) rotate(${Math.sin((f+delay)/24)*4})`} opacity={poster?1:ease((t-delay/3)/14)}>
  <rect x="-58" y="-24" width="116" height="48" rx="16" fill={fill} stroke="#ffffff" strokeOpacity=".55"/>
  <rect x="-58" y="-24" width="116" height="20" rx="10" fill="#ffffff" opacity=".22"/>
  <text textAnchor="middle" y="-2" fontSize="17" fontWeight="900" fill="#102018">{label}</text>
  <text textAnchor="middle" y="15" fontSize="10" fontWeight="700" letterSpacing="1.2" fill="#102018" opacity=".72">{sub}</text></g>}
 const screen=()=>{
  if(chapter===0) return <g>
   <circle cx="0" cy="-58" r="42" fill="url(#stressChrome)"/>
   <path d="M-42-58Q-10-96 30-72Q52-40 18-22Q-28-8-42-58Z" fill="#ffffff" opacity=".35"/>
   <ellipse cx="0" cy="34" rx="38" ry="48" fill="#fff7ea"/>
   <path d="M-38 22Q-34-16 0-14Q34-16 38 22Q18 2 0 6Q-18 2-38 22Z" fill="#171512"/>
   <rect x="-22" y="-4" width="44" height="16" fill="none" stroke="#ff3b30" strokeWidth="2.5" strokeDasharray="5 3"/>
   {[-14,14].map(cx=><g key={cx}><path d={`M${cx-9} 34Q${cx} ${34-8*(1-blink)} ${cx+9} 34Q${cx} ${34+7*(1-blink)} ${cx-9} 34`} fill="none" stroke="#171512" strokeWidth="2.5"/><circle cx={cx} cy="34" r={3*(1-blink)} fill="#171512"/></g>)}
   <path d="M-10 62q10 7 20 0" fill="none" stroke="#171512" strokeWidth="2.5" strokeLinecap="round"/>
   <path d={`M-52 ${-34+scan*118}H52`} stroke={s.glow} strokeWidth="3" strokeLinecap="round"/>
   <text y="112" textAnchor="middle" fontSize="15" fontWeight="900" fill="#ffffff">StressSight</text>
   <text y="128" textAnchor="middle" fontSize="8" letterSpacing="1.6" fill="#ffffff" opacity=".75">FOREHEAD ROI · FACE MESH</text>
  </g>
  if(chapter===1) return <g>
   <text x="-52" y="-104" fontSize="11" fontWeight="900" letterSpacing="1.6" fill={s.accent}>rPPG · CHROM</text>
   <path d="M-52-72q8 0 12-24t14 10q4 8 10 4t14 12q8 0 12-26t14 10q4 8 10 4t14 12h16" fill="none" stroke={s.glow} strokeWidth="4" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(t/42)}/>
   <text x="-52" y="-34" fontSize="30" fontWeight="950" fill="#ffffff">{pulse} BPM</text>
   <text x="-52" y="-14" fontSize="10" fill="#ffffff" opacity=".7">demo pulse signal</text>
   <path d="M-52 8H56" stroke="#ffffff" strokeOpacity=".25"/>
   <text x="-52" y="36" fontSize="11" fontWeight="900" letterSpacing="1.6" fill={s.accent}>EYE ASPECT RATIO</text>
   <path d="M-52 66h34c10 0 8 20 18 20s8-20 20-20h36" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease((t-18)/42)}/>
   <text x="-50" y="122" fontSize="24" fontWeight="950" fill="#ffffff">16 / min</text>
   
  </g>
  if(chapter===2) return <g>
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
export function workArt(id,frame){
 if(id==='03') return stressPrint(frame)
 const animated=frame!=null
 const story=stories[id],step=animated?Math.min(2,Math.floor(frame/66)):0,t=animated?frame%66:65
 const [title,detail]=story.steps[step]
 const [paper,ink,draw]={
  '01':['#005443','#fff9e8',market],
  '02':['#2649eb','#ffffff',files],
 }[id]
 const enter=ease(t/15),exit=animated&&step<2?ease((t-57)/9):0
 const u=animated?ease(t/52):1
 return <svg viewBox="0 0 480 360" aria-hidden="true" fill={ink} fontFamily="Inter,Arial,sans-serif">
  <rect width="480" height="360" fill={paper}/>
  <g className="printSubject" opacity={1-exit}>
   <g transform={animated&&id==="01"&&step===0?"translate(0 4) scale(1 .56)":animated?`translate(84 ${-11+14*(1-enter)}) scale(.65)`:undefined}>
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
