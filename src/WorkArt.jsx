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
 const ink='#171512',paper='#f4efe4',red='#d63a22',sage='#8fae9b',gold='#c9a227',muted='#6f6a5f'
 const cuts=[0,72,168,252], chapter=cuts.findLastIndex(x=>x<=f), t=f-cuts[chapter]
 const [title,detail]=stories['03'].steps[chapter]
 const show=poster?1:ease(t/14)*(chapter===3?1:ease((cuts[chapter+1]-f)/12))
 const blink=poster?0:Math.max(0,1-Math.abs((f%54)-27)/5)
 const scan=poster?0:(f%72)/72
 const pulse=72+Math.round(Math.sin(f/9)*2)
 const trace=(d,start,color,w=3)=> <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-Math.min(1,Math.max(0,(f-start)/46))}/>
 const face=(x,y,scale,opacity=1)=><g opacity={opacity} transform={`translate(${x} ${y}) scale(${scale})`}>
  <ellipse cx="0" cy="0" rx="62" ry="78" fill="#fffaf0" stroke={ink} strokeWidth="3"/>
  <path d="M-62-18Q-58-82 0-80Q58-82 62-18Q34-48 0-42Q-34-48-62-18Z" fill={ink}/>
  <rect x="-34" y="-38" width="68" height="24" fill="none" stroke={red} strokeWidth="2.5" strokeDasharray="5 4"/>
  <text x="0" y="-44" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="1.5" fill={red}>FOREHEAD ROI</text>
  {[-22,22].map(cx=><g key={cx}><path d={`M${cx-14} 8Q${cx} ${8-13*(1-blink)} ${cx+14} 8Q${cx} ${8+11*(1-blink)} ${cx-14} 8`} fill="none" stroke={ink} strokeWidth="3"/><circle cx={cx} cy="8" r={4*(1-blink)} fill={ink}/></g>)}
  <path d="M0 14v22q-5 7 4 8M-16 58q16 10 32 0" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round"/>
  {[-48,-30,30,48].map(cx=><circle key={cx} cx={cx} cy={34+Math.abs(cx)/4} r="2.5" fill={sage}/>)}
  <path d={`M-72 ${-66+scan*132}H72`} stroke={red} strokeWidth="2" opacity={chapter===0?.75:0}/>
  <path d="M-78-58v-18h18M60-76h18v18M78 58v18H60M-60 76H-78V58" fill="none" stroke={ink} strokeWidth="3"/>
 </g>
 return <svg viewBox="0 0 480 360" aria-hidden="true" fontFamily="Inter,Arial,sans-serif" fill={ink}>
  <defs><linearGradient id="stressPaper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8f3e8"/><stop offset="1" stopColor="#e9e0cf"/></linearGradient></defs>
  <rect width="480" height="360" fill="url(#stressPaper)"/>
  {Array.from({length:9},(_,i)=><path key={i} d={`M${i*60} 0V360M0 ${i*45}H480`} stroke="#171512" strokeOpacity=".045"/>)}
  <rect x="18" y="16" width="444" height="328" fill="none" stroke={ink} strokeWidth="1.5"/>
  <text x="34" y="42" fontSize="11" fontWeight="800" letterSpacing="2.4">STRESSSIGHT</text>
  <text x="446" y="42" textAnchor="end" fontSize="10" letterSpacing="1.8" fill={muted}>CONTACTLESS ESTIMATION</text>
  <path d="M34 54H446" stroke={red} strokeWidth="2"/>
  <g className="printSubject">
   {chapter<2 && <>
    {face(chapter===0?240:118,142,chapter===0?1:.82,1)}
    {chapter===1 && <g opacity={ease(t/16)}>
     <text x="220" y="82" fontSize="13" fontWeight="800" letterSpacing="1.6">rPPG · CHROM</text>
     <path d="M220 112H446" stroke={ink} strokeOpacity=".18"/>
     {trace('M220 118q10 0 14-20t16 8q4 8 10 4t16 10q10 0 14-22t16 8q4 8 10 4t16 10q10 0 14-22t16 8q4 8 10 4t16 10h36',76,red,3.5)}
     <text x="220" y="142" fontSize="22" fontWeight="800">{pulse} BPM</text><text x="312" y="142" fontSize="12" fill={muted}>demo pulse</text>
     <text x="220" y="178" fontSize="13" fontWeight="800" letterSpacing="1.6">EYE ASPECT RATIO</text>
     <path d="M220 204H446" stroke={ink} strokeOpacity=".18"/>
     {trace('M220 204h62c12 0 10 24 22 24s10-24 24-24h54c12 0 10 24 22 24s10-24 24-24h18',104,sage,3.5)}
     <text x="220" y="252" fontSize="22" fontWeight="800">16 / min</text><text x="306" y="252" fontSize="12" fill={muted}>demo blinks · no microsleep</text>
    </g>}
    {chapter===0 && <g opacity={ease(t/16)} fontSize="11" letterSpacing="1.4" fill={muted}>
     <text x="62" y="92">FACE MESH</text><text x="446" y="92" textAnchor="end">468 LANDMARKS</text>
     <text x="62" y="226">FRONT CAMERA</text><text x="446" y="226" textAnchor="end">ON DEVICE</text>
    </g>}
   </>}
   {chapter===2 && <g opacity={ease(t/14)}>
    {['O1','O2','O3'].map((label,i)=><text key={label} x={104+i*58} y="82" textAnchor="middle" fontSize="14" fontWeight="800" fill={i===0?red:muted}>{label}</text>)}
    {['C1','C2','C3'].map((label,row)=><g key={label}>
     <text x="48" y={125+row*58} fontSize="14" fontWeight="800" fill={row===1?red:muted}>{label}</text>
     {[0,1,2].map(col=>{const hit=row===1&&col===0;return <g key={col}>
      <rect x={76+col*58} y={94+row*58} width="50" height="50" fill={hit&&t>48?red:row===1||col===0?'#e7ddc9':'#fffaf0'} stroke={hit?red:ink} strokeOpacity={hit?1:.35} strokeWidth={hit?2.5:1}/>
      {hit&&t>48&&<path d="M90 177l8 8 16-18" fill="none" stroke="#fffaf0" strokeWidth="4" strokeLinecap="round"/>}
     </g>})}
    </g>)}
    <g transform="translate(286 92)">
     <text fontSize="11" fontWeight="800" letterSpacing="2" fill={muted}>DEMO INPUT</text>
     <text y="38" fontSize="24" fontWeight="800">72 BPM</text><text y="62" fontSize="14" fill={muted}>Pulse class → C2</text>
     <text y="104" fontSize="24" fontWeight="800">16 blinks/min</text><text y="128" fontSize="14" fill={muted}>Eye class → O1</text>
     <path d="M0 148h150" stroke={gold} strokeWidth="3"/>
     <text y="172" fontSize="13" fontWeight="700">Intersection C2 × O1</text>
    </g>
   </g>}
   {chapter===3 && <g opacity={ease(t/16)}>
    {face(112,148,.72,.95)}
    <text x="220" y="92" fontSize="11" fontWeight="800" letterSpacing="2.2" fill={muted}>DEMO ESTIMATE</text>
    <text x="216" y="166" fontSize="76" fontWeight="900" letterSpacing="-4">15%</text>
    <text x="220" y="196" fontSize="17" fontWeight="700">Low stress indication</text>
    <path d="M220 216h210" stroke="#171512" strokeOpacity=".18" strokeWidth="6"/><path d={`M220 216h${210*.15*ease(t/34)}`} stroke={sage} strokeWidth="6"/>
    <text x="220" y="246" fontSize="13" fill={muted}>Research screening only</text>
    <text x="220" y="266" fontSize="13" fontWeight="700" fill={red}>Not a medical diagnosis</text>
   </g>}
  </g>
  {!poster && <>
   <g opacity={show} transform={`translate(0 ${(1-show)*8})`}>
    <text x="34" y="306" fontSize="27" fontWeight="850" letterSpacing="-.8">{title}</text>
    <text x="34" y="330" fontSize="15" fill={muted}>{detail}</text>
   </g>
   <path d="M34 342H446" stroke={ink} strokeOpacity=".18" strokeWidth="2"/>
   <path d={`M34 342h${412*f/(stressFrames-1)}`} stroke={red} strokeWidth="2"/>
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
