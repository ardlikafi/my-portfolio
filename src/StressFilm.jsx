import {portrait} from './WorkArt'

export const stressFrames=360
const steps=[
   ['Frame your face','Use the front camera'],
   ['Read two signals','Forehead color changes and eyelid motion'],
   ['3 × 3 decision matrix','Match the pulse row to the eye column'],
   ['Stress estimate · 15%','Demo result · Readiness 95% · Research only']
  ]
const ease = x=>1-(1-Math.max(0,Math.min(1,x)))**3

export function stressPrint(frame){
 const f=frame
 const slide=ease((f-49)/28)
 const vanish=ease((f-149)/16)
 const blink=Math.max(0,1-Math.abs(f-109)/6)
 const lock=ease(f/28)
 const ink='#18152c',paper='#dbceff',lime='#d3ff5d'
 const cuts=[0,66,165,248]
 const chapter=cuts.findLastIndex(start=>start<=f),t=f-cuts[chapter]
 const [title,detail]=steps[chapter]
 const show=ease(t/12)*(chapter===3?1:ease((cuts[chapter+1]-f)/10))
 const trace=(d,start,color)=> <path d={d} fill="none" stroke={color} strokeWidth="4"
  strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-Math.min(1,Math.max(0,(f-start)/42))}/>
 return <svg viewBox="0 0 480 360" aria-hidden="true" fontFamily="Inter,Arial,sans-serif" fill={ink}>
  <rect width="480" height="360" fill={paper}/>
  <g className="printSubject">
   <g opacity={1-vanish} transform={`translate(${124-slide*120} 8) scale(.56)`}>
    {portrait(slide,blink,1)}
    <path stroke={ink} strokeWidth="5" fill="none" opacity={lock}
     d="M16 86V35H67M333 35H384V86M384 239V290H333M67 290H16V239"/>
    {f<50 && <path stroke="#ebff7c" strokeWidth="6" opacity={Math.sin(f*Math.PI/50)} d={`M20 ${35+f*5.1}H380`}/>}
    <rect x="207" y="74" width="66" height="28" fill={lime} opacity={.52*slide}/>
   </g>
   {f<165 && <g opacity={slide*ease((165-f)/12)}>
    <text x="242" y="36" fontSize="20" fontWeight="700">rPPG CHROM</text>
    {trace('M242 76q8 0 12-18t14 6q3 7 8 4t15 8q8 0 12-18t14 6q3 7 8 4t15 8q8 0 12-18t14 6q3 7 8 4t16 8H444',63,ink)}
    <text x="242" y="103" fontSize="17" opacity={ease((f-84)/16)}>72 BPM · Demo</text>
    <text x="242" y="144" fontSize="20" fontWeight="700">Eye Aspect Ratio</text>
    {trace('M242 161H307C317 161 315 183 326 183S335 161 347 161H444',92,ink)}
    <text x="242" y="207" fontSize="17" opacity={ease((f-120)/16)}>16 blinks/min · Demo</text>
   </g>}
   {f>=165 && <g opacity={ease((f-165)/14)}>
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
  <g opacity={show} transform={`translate(0 ${(1-show)*10})`}>
    <text x="24" y="272" fontSize="33" fontWeight="700" letterSpacing="-1.1">{title}</text>
    <text x="26" y="313" fontSize="18">{detail}</text>
  </g>
 </svg>
}
