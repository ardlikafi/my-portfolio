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
 const poster=frame==null
 const f=poster?0:frame
 const slide=ease((f-49)/28)
 const vanish=ease((f-149)/16)
 const blink=Math.max(0,1-Math.abs(f-109)/6)
 const lock=poster?1:ease(f/28)
 const ink='#18152c',paper='#b8a7ff',lime='#d3ff5d'
 const cuts=[0,66,165,248]
 const chapter=cuts.findLastIndex(start=>start<=f),t=f-cuts[chapter]
 const [title,detail]=stories['03'].steps[chapter]
 const show=ease(t/12)*(chapter===3?1:ease((cuts[chapter+1]-f)/10))
 const trace=(d,start,color)=> <path d={d} fill="none" stroke={color} strokeWidth="4"
  strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-Math.min(1,Math.max(0,(f-start)/42))}/>
 return <svg viewBox="0 0 480 360" aria-hidden="true" fontFamily="Inter,Arial,sans-serif" fill={ink}>
  <rect width="480" height="360" fill={paper}/>
  <g className="printSubject">
   <g opacity={1-vanish} transform={poster?'translate(-10 0)':`translate(${104-slide*116} 4) scale(.56)`}>
    <path fill="#fff9eb" d="M125 360L173 284L163 159Q172 54 282 61Q338 77 337 146L365 197Q368 204 345 207L345 220L337 225L343 232L337 243Q343 274 319 274L273 271L291 360Z"/>
    <path d="M273 271Q241 266 216 245L281 310Z"/>
    <path d="M40 360Q65 307 157 291Q79 262 88 146C93 55 159 16 234 22Q310 23 338 95Q291 112 227 96Q251 133 213 182C182 136 143 184 180 215Q206 231 214 210Q210 288 148 327L281 310L298 360Z"/>
    <path fill="none" stroke={ink} strokeWidth="5" d="M177 189q13-18 24 9M345 220l-26 4 18 2"/>
    <path d="M261 136Q300 112 326 135L324 141Q292 132 261 145Z"/>
    <g transform={`translate(0 158) scale(1 ${1-blink})`}>
     <path d="M275 0Q297-21 321 0Q296 21 275 0"/>
     <circle cx="303" r="6" fill="#fff9eb"/>
    </g>
    <path d={`M275 158Q297 ${137+34*blink} 321 158`} fill="none" stroke={ink} strokeWidth="4"/>
    <path stroke={ink} strokeWidth="5" fill="none" opacity={lock} transform={`translate(240 170) scale(${1.15-.15*lock}) translate(-240 -170)`}
     d="M62 103V52H113M366 52H417V103M417 237V288H366M113 288H62V237"/>
    <path d="M-10 191H96Q105 191 111 163T124 191T137 191Q144 175 151 191H161" fill="none" stroke={lime} strokeWidth="6" opacity={poster?1:slide}/>
    {!poster && f<50 && <path stroke={lime} strokeWidth="5" opacity={Math.sin(f*Math.PI/50)} d={`M65 ${52+f*4.7}H414`}/>}
   </g>
   {!poster && f<165 && <g opacity={slide*ease((165-f)/12)}>
    <text x="242" y="36" fontSize="20" fontWeight="700">rPPG CHROM</text>
    {trace('M242 76q8 0 12-18t14 6q3 7 8 4t15 8q8 0 12-18t14 6q3 7 8 4t15 8q8 0 12-18t14 6q3 7 8 4t16 8H444',63,ink)}
    <text x="242" y="103" fontSize="17" opacity={ease((f-84)/16)}>72 BPM · Demo</text>
    <text x="242" y="144" fontSize="20" fontWeight="700">Eye Aspect Ratio</text>
    {trace('M242 161H307C317 161 315 183 326 183S335 161 347 161H444',92,ink)}
    <text x="242" y="207" fontSize="17" opacity={ease((f-120)/16)}>16 blinks/min · Demo</text>
   </g>}
   {!poster && f>=165 && <g opacity={ease((f-165)/14)}>
    {['O1','O2','O3'].map((label,i)=><text key={label} x={89+i*52} y="32" textAnchor="middle" fontSize="16" fontWeight="700">{label}</text>)}
    {['C1','C2','C3'].map((label,row)=><g key={label} transform={`translate(0 ${43+row*52})`}>
     <text x="26" y="29" fontSize="16" fontWeight="700">{label}</text>
     {[0,1,2].map(col=>{
      const hit=row===1&&col===0
      return <rect key={col} x={66+col*52} width="46" height="46" rx="3"
       opacity={ease((f-166-row*4-col*3)/14)}
       fill={hit&&f>=227?lime:row===1&&f>=194||col===0&&f>=211?'#f6f2ff':'#9482dc'}/>
     })}
    </g>)}
    <path d="M78 118l8 8 15-17" stroke={ink} fill="none" strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease((f-227)/14)}/>
    <g transform="translate(241 0)">
     <text y="48" fontWeight="700" fontSize="15" letterSpacing="2">DEMO INPUT</text>
     <text y="86" fontSize="20" fontWeight="700">72 BPM</text>
     <text y="110" fontSize="17">Pulse → C2</text>
     <text y="148" fontSize="20" fontWeight="700">16 blinks/min</text>
     <text y="173" fontSize="17">No microsleep → O1</text>
    </g>
   </g>}
  </g>
  {!poster && <>
   <g opacity={show} transform={`translate(0 ${(1-show)*10})`}>
    <text x="24" y="260" fontSize="33" fontWeight="700" letterSpacing="-1.1">{title}</text>
    <text x="26" y="298" fontSize="19">{detail}</text>
   </g>
   <path d="M26 334H454" opacity=".25" stroke={ink} strokeWidth="3"/>
   <path d={`M26 334h${428*f/(stressFrames-1)}`} stroke={ink} strokeWidth="3"/>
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
