// Vector prints. Motion uses the same shapes with a frame-driven pose.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
export const papers=['#fbf2d9','#1734bd','#dbceff','#ff6246','#163f37','#f5d69c','#a6edff','#a21f40','#ffba34','#1646ad','#ffc9e1']
export const inks=['#064e42','#fff7e6','#211640','#321325','#d1fc8a','#381933','#143ab3','#ffecdb','#562044','#faf5de','#561b91']

function tides(u){
 return <>
  <circle fill="#f24423" cx="321" cy={104-18*u} r="57"/>
  {repeat(5,i=><g key={i} transform={`translate(${-16*u*i} ${i*39})`}>
   {repeat(15,j=><path key={j} d={`M-100 ${106+j*3.6} Q48 ${22+i*40+j*4} 193 ${148+j*3} T600 ${5+j*4+i*13} V500H-100Z`}
    fill={['#acce9c','#72b897','#319384','#096d60','#02473f'][i]} stroke="#fcf8cd" strokeWidth={.75}/>)}
  </g>)}
 </>
}
function arch(u){
 return <>
  {repeat(10,i=><path key={i} d={`M${-48+i*25} 362V186a${288-i*25} ${288-i*25} 0 0 1 ${576-i*50} 0v176`}
   fill={['#112884','#122fb2','#143add','#244afa','#3a60ff','#678aff','#91acff','#b4cbff','#dee7ff','#fff3d9'][i]}/>)}
  <path d="M197 279v-93a43 43 0 0 1 86 0v93" fill="#ff4f30"/>
  <path d={`M197 279V186Q197 154 225 146L${263-u*28} 166V280Z`} fill="#ba2433"/>
  {repeat(10,i=><g key={i} transform={`translate(240 ${235+i*13})`}>
   <path d={`M-${43+12*i} 0h${86+24*i}l12 5h-${110+24*i}Z`} fill="#fff1d5"/>
   <rect x={-55-12*i} y="5" width={110+24*i} height="8" fill="#101c62"/>
  </g>)}
 </>
}
export function portrait(u,blink=0,echoes=20){
 const face='M0 360Q10 325 91 293L98 238C-12 90 129 -22 232 29Q300 54 302 128L333 179Q339 190 311 193L311 206L301 211L310 217L304 228Q313 259 280 259L235 254L262 360Z'
 return <>
  {repeat(echoes,i=><path key={i} d={face} transform={`translate(${(echoes-1-i)*(6+u)} 0)`} fill={i===echoes-1?'#271456':'#6744e3'} stroke="#dbceff" strokeWidth="2"/>)}
  <g className="eye" transform={`translate(0 133) scale(1 ${1-blink*.94}) translate(0 -133)`}>
  <path d="M205 133Q245 95 285 133Q245 171 205 133" fill="#e8ff72"/>
  <circle cx={256+u*6} cy="133" r="15"/>
  </g>
  <path d="M-3 193H100Q111 193 117 179T128 193L139 232L155 137L169 208L181 193H216" fill="none" stroke="#e8ff72" strokeWidth="6"/>
 </>
}
function ranking(u){
 return <g transform="translate(240 180) rotate(-32)">
  {repeat(6,i=><g key={i} transform={`translate(${i*47-137} ${53-i*22-u*i*4})`}>
   <path d="M0 0h36v310H0" fill={i===5?'#fff2c6':'#381422'}/>
   <ellipse cx="18" rx="18" ry="10" fill={i===5?'#faffd0':'#ffad83'}/>
  </g>)}
 </g>
}
function coins(u){
 return <g transform="translate(240 191) rotate(15)">
  {repeat(6,i=><g key={i} transform={`translate(${Math.sin(i*1.6)*20} ${87-i*33-(i===5?u*28:0)})`}>
   <ellipse rx="118" ry="52" cy="16" fill="#49bd85" stroke="#143d37" strokeWidth="3"/>
   <ellipse rx="118" ry="52" fill="#d6ff86" stroke="#143d37" strokeWidth="3"/>
   <ellipse rx="103" ry="43" fill="none" stroke="#17845c" strokeWidth="2"/>
  </g>)}
  <text fill="#163f37" transform="translate(-57 -64) scale(1 .56)" fontSize="86" fontWeight="700" letterSpacing="-6">Rp</text>
 </g>
}
function chess(u){
 return <>
  {repeat(48,i=><rect key={i} x={i%8*60} y={Math.floor(i/8)*60} width="60" height="60" fill={(i+Math.floor(i/8))%2?'#dc703d':'#f9ddac'}/>)}
  <g transform={`translate(${20*u} ${-18*u})`} stroke="#ffe5b9" strokeWidth="6">
   <path d="M136 284Q139 238 211 191L222 160L165 195L116 177L199 83L187 38L247 60Q366 77 356 284Z"/>
   <path d="M134 284H357L376 313H115Z"/>
   <path d="M264 84Q338 125 324 249" fill="none"/>
   <circle cx="210" cy="112" r="6" fill="#ffe5b9"/>
  </g>
 </>
}
function links(u){
 return <g transform={`rotate(${-35+u*13} 240 180)`}>
  {['#132bab','#f44037'].map((c,i)=><rect key={c} x={60+i*157} y="110" width="205" height="140" rx="70" stroke={c} fill="none" strokeWidth="48"/>)}
  <path d="M169 110H207Q229 110 246 132" fill="none" stroke="#132bab" strokeWidth="48"/>
 </g>
}
function book(u){
 return <g transform="translate(240 281)">{[-1,1].map(side=><g key={side} transform={`scale(${side} 1)`}>
  {repeat(13,i=><path key={i} d={`M0 0Q80 -48 186 -18V-161Q50 -161 0 -139Z`} fill="#fff1dd" stroke="#a21f40" strokeWidth="2" transform={`rotate(${-i*(3+u)})`}/>)}
 </g>)}</g>
}
function aperture(u){
 return <g transform={`translate(240 180) rotate(${u*45})`}>
  {repeat(8,i=><path key={i} transform={`rotate(${45*i})`} fill={['#f33e20','#6325ac','#fff1ce','#271641'][i%4]} d="M-20 -52L-141 -78A161 161 0 0 1 -45 -155L22 -52Z"/>)}
 </g>
}
function structure(u){
 return <g transform={`translate(239 ${107-26*u})`}>
  {repeat(11,i=><g key={i} transform={`translate(0 ${i*27})`}>
   <path d="M-162 0V27L0 103L162 27V0L0 76" fill="#102766" stroke="#a9ceff" strokeWidth="2"/>
   <path d="M-162 0L0 -76L162 0L0 76Z" fill={i?'none':'#ffeaba'} stroke="#a9ceff" strokeWidth="2"/>
   <path d="M0 76v27" stroke="#a9ceff" strokeWidth="2"/>
  </g>)}
 </g>
}
function arcade(u){
 const sprite=['00100000100','00010001000','00111111100','01101010110','11101010111','11111111111','00110101100','01100000110','11000000011']
 return <g transform={`translate(108 ${72-25*u})`}>{['#f54b5a','#ffedb4','#552297'].map((c,i)=><path key={c} transform={`translate(${24-12*i} ${24-12*i})`} fill={c} d={sprite.map((s,y)=>[...s].map((v,x)=>v==='1'?`M${24*x} ${24*y}h24v24h-24Z`:'').join('')).join('')}/>)}</g>
}
const prints=[tides,arch,portrait,ranking,coins,chess,links,book,aperture,structure,arcade]
export function motif(id,u=0,background=true){
 const i=Number(id)-1
 return <g fill={inks[i]}>{background&&<rect width="480" height="360" fill={papers[i]}/>}{prints[i](u)}</g>
}
export function workArt(id){
 return <svg className={'print-'+id} viewBox="0 0 480 360" aria-hidden="true">{motif(id)}</svg>
}
