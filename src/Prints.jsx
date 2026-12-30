const series = (n, draw) => Array.from({length:n},(_,i)=>draw(i))

export const prints = [
 <svg key="market" viewBox="0 0 500 380" aria-hidden="true">
  <rect width="500" height="380" fill="#f6edda"/>
  <circle fill="#e6471d" cx="370" cy="102" r="49"/>
  {['#c7cdb3','#93ada0','#5f8a7c','#315e58','#102f32'].map((fill,i)=>
    <g key={fill} transform={`translate(0 ${i*46})`}>
      <path fill={fill} d={`M0 182 Q80 ${55+36*i} 186 155 T390 142 L500 ${56+i*12} V400 H0Z`}/>
      {series(18,j=><path key={j} fill="none" stroke="#fff9dc" strokeOpacity=".42" strokeWidth=".9"
       d={`M0 ${182+j*3} Q80 ${55+36*i+j*4} 186 ${155+j*3} T390 ${142+j*2.7} L500 ${56+i*12+j*4}`}/>)}
    </g>)}
 </svg>,
 <svg key="room" viewBox="0 0 500 380" aria-hidden="true">
  <rect width="500" height="380" fill="#161617"/>
  <path d="M0 0H500L0 354" fill="#eae4da"/>
  <path d="M0 0H272L0 191" fill="#9e9b96"/>
  <path d="M0 0H90V128L0 191" fill="#474442"/>
  <path d="M500 0V380H387V79" fill="#343334"/>
  <path d="M284 139H387V291H284Z" fill="#f02a12"/>
  <path d="M284 139L319 162V291H284Z" fill="#ae160d"/>
  {series(13,i=><path key={i} d={`M${284-i*22} ${276+i*9}h${103+i*3}l-19 5h-${106+i*3}Z`} fill="#f5eada"/>)}
 </svg>,
 <svg key="eye" viewBox="0 0 500 380" aria-hidden="true">
  <rect width="500" height="380" fill="#061a36"/>
  {series(85,i=><ellipse key={i} cx="250" cy="190" rx={118+i*1.9} ry={110-i*.78} transform={`rotate(${i*.85-36} 250 190)`} stroke="#73c5ff" strokeWidth=".85" fill="none"/>)}
  <circle cx="250" cy="190" r="61" fill="#05132b" stroke="#5ffff0"/>
  {series(36,i=><path key={i} d="M250 139V149" transform={`rotate(${i*10} 250 190)`} stroke="#95ceef"/>)}
  <path d="M208 190h24l9 -13 13 29 10 -16h28" stroke="#64ffdb" strokeWidth="3" fill="none"/>
 </svg>
]

export function signature(){
 return <svg viewBox="0 0 380 432" aria-hidden="true">
  <rect width="380" height="432" fill="#ef3a28"/>
  {series(14,i=><path key={i} d="M-20 423L133 32 273 423M170 423L315 38 470 423" transform={`translate(${i*4-26} 0)`} fill="none" stroke="#260f0a" strokeWidth="1.7"/>)}
  <text x="16" y="270" fontSize="164" textLength="342" lengthAdjust="spacingAndGlyphs" fontWeight="900" letterSpacing="-10" fill="#fff9ee">AKM</text>
 </svg>
}

export const contributions = [
 <g key="peer">{['#2467e9','#ee3928','#ffba10','#088958'].map((color,i)=>
 <path key={color} transform={`rotate(${90*i} 120 120)`} d="M120 16A104 104 0 0 1 224 120H160A40 40 0 0 0 120 80Z" fill={color}/>)}
 <circle cx="120" cy="120" r="24" fill="#ffba10"/></g>,
 <g key="code">{series(12,i=><path key={i} transform={`translate(${i*5} 0)`} d="M95 40L13 119 95 198M145 40L63 119 145 198" fill="none" stroke="#ab2d12" strokeWidth="2"/>)}</g>,
 <g key="cloud">{['#ffb900','#ee4026','#118967','#226eee'].map((c,i)=><rect key={c} x={20+i*48} y={45+22*(i%2)} width="48" height="130" rx="24" fill={c}/>)}</g>,
 <g key="media">{series(10,i=><path key={i} d="M50 40L180 120 50 200Z" fill="none" stroke="#2353b7" strokeWidth="3" transform={`translate(${i*5} 0)`}/>)}</g>,
 <g key="audio">{series(24,i=><path key={i} d={`M${14+i*9} 120v${Math.sin(i*.42)*84}m0 0v${-168*Math.sin(i*.42)}`} stroke="#151414" strokeWidth="4"/>)}</g>
]
