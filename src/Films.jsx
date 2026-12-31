import {inks,papers,motif} from './WorkArt'
import {stressPrint,stressFrames} from './StressFilm'

export const frames=[300,270,stressFrames,240,210,225,195,255,180,255,240]
const at=(f,a,b)=>{
 const p=Math.min(1,Math.max(0,(f-a)/(b-a)))
 return p*p*(3-2*p)
}
const row=(lines,render)=>lines.map((label,i)=><g key={label}>{render(label,i)}</g>)
const rule=(y,w=406)=> <path d={`M37 ${y}h${w}`} stroke="currentColor" opacity=".38"/>
const title=(label,y=69,size=35)=> <text x="36" y={y} fontSize={size} fontWeight="700" letterSpacing="-1.4">{label}</text>
const tag=(label,y=315)=> <text x="37" y={y} fontSize="20">{label}</text>
const center=(label,y,size)=> <text x="240" y={y} textAnchor="middle" fontSize={size} fontWeight="700" letterSpacing="-1">{label}</text>
const check=(x,y,u)=> <path transform={`translate(${x} ${y})`} d="M0 0l7 7 15-17" stroke="currentColor" strokeWidth="4" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-u}/>

function calm(f){
 const turn=at(f,99,121), learn=at(f,191,214)
 return <>
  <g transform={`translate(0 ${-360*turn})`}>
   {title('Market feed')}
   <circle cx="409" cy="56" r={12+5*Math.sin(f*.11)} fill="#ef4b26"/>
   {rule(100)}{rule(173)}{rule(246)}
   {Array.from({length:30},(_,i)=>{
    const y=196-i*2+24*Math.sin(i*.42)+12*Math.cos(i*1.3)
    const h=14+Math.abs(22*Math.cos(i*.72))
    const v=at(f,24+i*1.65,38+i*1.65)
    return <g key={i} fill={Math.cos(i*.42)>.48?'#ed4723':'#075749'} transform={`translate(${44+i*13.5} ${y}) scale(1 ${v})`}>
     <rect x="-1" y={-h} width="2" height={h*2}/>
     <rect x="-4" y={-h*.5} width="8" height={h}/>
    </g>
   })}
   {tag('Prices refresh every 60 seconds')}
  </g>
  <g transform={`translate(0 ${(1-turn)*360-learn*360})`}>
   {title('Member stories')}
   {row(['01','02','03','04'],(n,i)=><g transform={`translate(${36+201*i-at(f,133,163)*201} 98)`}>
    <rect width="187" height="157" fill={i%2?'#ef4b26':'#075749'}/>
    <text x="13" y="113" fill="#fbf2d9" fontFamily="Georgia,serif" fontSize="130">“</text>
    <text x="163" y="136" textAnchor="end" fill="white" fontSize="17">{n} / 12</text>
   </g>)}
   {tag('Swipe through 12 testimonials')}
  </g>
  <g transform={`translate(0 ${(1-learn)*360})`}>
   {[-1,1].map(d=><g key={d} transform={`translate(240 127) scale(${d*(.22+.78*at(f,196,232))} 1)`}>
    <path d="M4 -38Q75 -79 167 -62V68Q75 50 4 89Z" fill="#08745d"/>
    <path d="M4 -38Q64 -98 145 -92V36Q62 28 4 89Z" fill="#f04926"/>
   </g>)}
   {center('LCC Mentorship',287,39)}
  </g>
 </>
}
function king(f){
 const a=at(f,86,112),b=at(f,167,197)
 return <>
  {row(['Opportunities','Personal notes','Daily planner'],(label,i)=>{
   const x=30+480*(i-a-b)
   return <g transform={`translate(${x} 42)`}>
    <path fill={['#f9f3de','#afcfff','#e1ff69'][i]} d="M0 0H143L170 24H420V278H0Z"/>
    <g fill="#102879">
     <text x="25" y="80" fontSize="35" fontWeight="700" letterSpacing="-1">{label}</text>
     <path d="M25 102H390" stroke="#102879"/>
    </g>
   </g>
  })}
  <g fill="#102879" color="#102879" opacity={1-at(Math.max(a*(1-a),b*(1-b)),.02,.16)} transform={`translate(0 ${(1-at(f,23,52))*30})`}>
   <text x="56" y="194" fontSize="25" fontWeight="700">Portfolio review</text>
   <text x="56" y="239" fontSize="21">{f<99?'Save opportunity':f<180?'Prepare case studies':'Review case studies'}</text>
   {check(379,232,at(f,205,227))}
  </g>
  <text x="451" y="349" textAnchor="end" fontSize="15">Example workflow</text>
 </>
}
function sales(f){
 const move=at(f,82,119),result=at(f,142,170)
 return <>
  <g opacity={1-result} transform={`translate(${-480*result} 0)`}>
   {title('Before the call')}
   {row(['Bank marketing data','Call duration','Random Forest'],(item,i)=><g transform={`translate(0 ${i===2?-53*move:0})`} opacity={i===1?1-move:1}>
    <text x="38" y={129+i*55} fontSize="26">{item}</text>
    {rule(145+i*55)}
   </g>)}
   <path d={`M32 176h${169*at(f,48,76)}`} stroke="#fff9df" strokeWidth="5" opacity={1-move}/>
   {tag('Exclude data only known after a call.')}
  </g>
  <g transform={`translate(${480*(1-result)} 0)`}>
   {title('Lead scoring')}{center('0.7817',211,102)}{center('ROC AUC',266,25)}
  </g>
 </>
}
function cash(f){
 const u=at(f,60,107),v=at(f,118,156)
 return <>
  {title('A day in J-Cash')}
  {tag('Example balance in rupiah')}
  {center('Rp '+Math.round(100000-15000*u).toLocaleString('id-ID'),171,58)}
  <g transform={`translate(37 ${202+18*(1-at(f,26,56))})`}>
   <rect width="406" height="63" rx="6" fill="#d1fc8a"/>
   <text x="18" y="40" fill="#163f37" fontSize="22">{v>.5?'Balance updated':'Transport'}</text>
   <text x="385" y="40" textAnchor="end" fill="#163f37" fontSize="22" opacity={1-at(f,118,134)}>−15.000</text>
   <g color="#163f37">{check(357,32,at(f,135,156))}</g>
  </g>
 </>
}
function chess(f){
 const u=at(f,56,110),v=at(f,112,152)
 return <>
  <g transform={`translate(${97*u} 0) scale(${1-.44*u})`}>{motif('06',u)}</g>
  <path d={`M0 ${360-176*u}h480v176H0Z`}/>
  <g fill="#fff3cc" opacity={u}>
   {title('Course library',252,33)}
   <circle cx="398" cy="242" r="30" fill="none" stroke="#fff3cc" strokeWidth="2"/>
   <path d={v>.5?'M389 231h6v22h-6ZM401 231h6v22h-6Z':'M391 229L411 242L391 255Z'}/>
   <rect x="36" y="293" width="399" height="5" opacity=".3"/>
   <rect x="36" y="293" width={300*at(f,134,224)} height="5"/>
   {tag('Video lesson',331)}
  </g>
 </>
}
function pasa(f){
 const v=at(f,120,152)
 return <>
  {title('Find an opening')}
  <g transform={`translate(${-135*v} 0)`}>
   {Array.from({length:18},(_,i)=>{
    const x=285+(i%3)*58,y=110+Math.floor(i/3)*37
    const keep=i===1||i===8||i===13
    return <rect key={i} x={x} y={y} width="46" height="26" fill={keep?'#132bab':'#5286bd'}
      opacity={keep?1:1-.85*at(f,43+(i%3)*24,65+(i%3)*24)} />
   })}
  </g>
  <g transform={`translate(${-280*v} 0)`}>
  {row(['Role','Location','Salary range'],(name,i)=><g transform={`translate(0 ${i*54})`}>
   {rule(139,193)}<text x="38" y="122" fontSize="24">{name}</text>
   {check(202,115,at(f,25+34*i,47+34*i))}
  </g>)}
  </g>
  <g transform={`translate(${37+36*(1-v)} 336)`} opacity={v}>
   <text fontSize="26" fontWeight="700">Explore companies →</text>
  </g>
 </>
}
function journals(f){
 const u=at(f,64,116),v=at(f,145,180)
 return <>
  {title('Journal search')}
  {row(['Scope','Editorial contact','Publication fee'],(label,i)=>
   <g transform={`translate(${37+i*144*(1-u)} ${102+i*52*u})`}>
    <rect width={116+290*u} height={156-110*u} fill="#ffecdb"/>
    <text x="12" y="31" fontSize="21" fill="#a21f40">{u<.7?'0'+(i+1):label}</text>
    <g color="#a21f40">{check(362,24,at(f,114+i*15,130+i*15))}</g>
   </g>)}
  <g opacity={v}>{tag('Prepare an email to the editor →')}</g>
 </>
}
function metadata(f){
 const u=at(f,32,67)
 return <>
  <g transform={`translate(${26*u} ${78*u}) scale(${1-.57*u})`}>{motif('09',u)}</g>
  <g opacity={u}>
   <g opacity={at(f,58,76)}>{title('Stock metadata')}</g>
   {row(['Title','Keywords','Copy both'],(s,i)=><g transform={`translate(242 ${132+i*59})`} opacity={at(f,60+i*24,80+i*24)}>
    <text fontSize="24">{s}</text>{check(164,-6,at(f,79+i*24,100+i*24))}
   </g>)}
  </g>
 </>
}
function site(f){
 const u=at(f,102,134)
 return <>
  <g transform={`translate(-75 ${101-u*40}) scale(.62)`}><svg width="480" height="360" overflow="hidden">{motif('10',u)}</svg></g>
  {title('Site diary',53)}
  {row(['Crew','Materials','Safety','Photos'],(label,i)=><g transform={`translate(242 ${113+i*44})`}>
   <text fontSize="23">{label}</text>{check(160,-6,at(f,28+32*i,45+32*i))}
  </g>)}
  <g opacity={at(f,161,198)}>{tag('Review daily reports →',331)}</g>
 </>
}
function arcade(f){
 const u=.5*(at(f,45,86)+at(f,121,167))
 return <>
  {title('Arcade guide')}
  {row(['Start here','Lab tutorials','Points guide'],(label,i)=><g transform={`translate(${40+i*62} ${141+i*78})`}>
   <text x="81" fontSize="24" fontWeight="700">{label}</text>
   <path d="M0 16h266" stroke="currentColor" strokeWidth="2"/>
  </g>)}
  <g transform={`translate(${38+124*u-23*Math.sin(u*2*Math.PI)**2} ${93+156*u-42*Math.sin(u*2*Math.PI)**2}) scale(.14)`}>{motif('11',Math.sin(u*Math.PI*2)**2,false)}</g>
 </>
}
const stories=[calm,king,stressPrint,sales,cash,chess,pasa,journals,metadata,site,arcade]
export function film(id,f){
 const i=Number(id)-1
 if(i===2)return stressPrint(f)
 const open=i===5||i===8?1:at(f,12,35)
 return <svg viewBox="0 0 480 360" aria-hidden="true" fontFamily="Inter, Arial, sans-serif" fill={inks[i]} color={inks[i]}>
  <rect width="480" height="360" fill={papers[i]}/>
  {open<1&&<svg y={-360*open} width="480" height="360" overflow="hidden">{motif(id,open)}</svg>}
  <g transform={`translate(0 ${360*(1-open)})`}>{stories[i](f)}</g>
 </svg>
}
