// Three 2.2-second chapters. Values describe the projects, never user measurements.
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
   ['Read two signals','Pulse via rPPG  /  Blinks via EAR'],
   ['Estimate stress','Combine pulse and blink patterns']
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

function sight(step,u){
 const open=step===1?1-.97*Math.sin(Math.PI*u)**8:1
 return <g transform={`translate(240 180) scale(1 ${open})`}>
  <path fill="#171921" d="M-210 0Q0 -250 210 0Q0 250 -210 0"/>
  <circle r="104" fill="#faffef"/>
  <g transform={`rotate(${(1-u)*55})`}>
   {Array.from({length:56},(_,i)=><path key={i} transform={`rotate(${i*360/56})`} d="M-4 -94L4 -94L18 -51L13 -51Z" fill="#171921"/>)}
  </g>
  <circle r="56" fill="#171921"/><circle cx="24" cy="-24" r="14" fill="#faffef"/>
  {step===2 && <path stroke="#c5fa66" strokeWidth="6" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-u} d="M-160 0H-80Q-64 -32 -46 0T-12 0T24 0T60 0T96 0H160"/>}
  {step===0 && <path stroke="#171921" fill="none" strokeWidth="5" d="M-194 -77V-125H-146M146 -125H194V-77M194 77V125H146M-146 125H-194V77"/>}
 </g>
}

export function workArt(id,frame){
 const animated=frame!=null
 const story=stories[id],step=animated?Math.min(2,Math.floor(frame/66)):0,t=animated?frame%66:65
 const [title,detail]=story.steps[step]
 const [paper,ink,draw]={
  '01':['#005443','#fff9e8',market],
  '02':['#2649eb','#ffffff',files],
  '03':['#c4f75e','#171921',sight]
 }[id]
 const enter=ease(t/15),exit=animated&&step<2?ease((t-57)/9):0
 const u=animated?(id==='03'&&step===1?t/60:ease(t/52)):1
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
