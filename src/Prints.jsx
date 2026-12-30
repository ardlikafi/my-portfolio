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
 // Mentoring learners through cloud hands-on labs: people connected to a cloud
 <g key="mentoring">
  <path d="M72 92a34 34 0 0 1 66-18 40 40 0 0 1 42 30 30 30 0 0 1-16 56H76a32 32 0 0 1-4-68Z" fill="none" stroke="#2467e9" strokeWidth="10"/>
  <circle cx="120" cy="112" r="13" fill="#ffba10"/>
  {[[52,196],[120,208],[188,196]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y-18} r="13" fill={['#ee3928','#088958','#2467e9'][i]}/><path d={`M${x-22} ${y+22}a22 18 0 0 1 44 0Z`} fill={['#ee3928','#088958','#2467e9'][i]}/><path d={`M120 132 L${x} ${y-34}`} stroke="#594e44" strokeWidth="3" strokeDasharray="5 6"/></g>)}
 </g>,
 // Internal operational system maintenance: code brackets and gear
 <g key="maintenance">
  <path d="M82 52 28 120l54 68M158 52l54 68-54 68" fill="none" stroke="#ab2d12" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"/>
  <circle cx="120" cy="120" r="27" fill="none" stroke="#181715" strokeWidth="9"/>
  {series(8,i=><path key={i} d="M120 78v16" transform={`rotate(${i*45} 120 120)`} stroke="#181715" strokeWidth="9" strokeLinecap="round"/>)}
 </g>,
 // Cloud learning program
 <g key="cloud">
  <path d="M58 168a38 38 0 0 1 4-76 52 52 0 0 1 96-14 42 42 0 0 1 34 44 36 36 0 0 1-24 46Z" fill="#226eee"/>
  <path d="M58 168a38 38 0 0 1 4-76 52 52 0 0 1 96-14l-8 90Z" fill="#118967" opacity=".85"/>
  <circle cx="120" cy="128" r="17" fill="#ffba10"/>
  <path d="M84 196h72" stroke="#ee4026" strokeWidth="10" strokeLinecap="round"/>
 </g>,
 // Digital content and web platform: browser window with play
 <g key="webcontent">
  <rect x="34" y="48" width="172" height="144" rx="10" fill="none" stroke="#2353b7" strokeWidth="10"/>
  <path d="M34 86h172" stroke="#2353b7" strokeWidth="8"/>
  <circle cx="56" cy="67" r="6" fill="#ee4026"/><circle cx="78" cy="67" r="6" fill="#ffba10"/><circle cx="100" cy="67" r="6" fill="#118967"/>
  <path d="M104 108l52 32-52 32Z" fill="#2353b7"/>
 </g>,
 // Hybrid parallel sessions: two screens and microphone
 <g key="hybrid">
  <rect x="24" y="58" width="82" height="104" rx="8" fill="none" stroke="#181715" strokeWidth="8"/>
  <rect x="134" y="58" width="82" height="104" rx="8" fill="none" stroke="#181715" strokeWidth="8"/>
  <circle cx="65" cy="96" r="15" fill="#cd2119"/><path d="M42 142a23 18 0 0 1 46 0Z" fill="#cd2119"/>
  <circle cx="175" cy="96" r="15" fill="#2467e9"/><path d="M152 142a23 18 0 0 1 46 0Z" fill="#2467e9"/>
  <rect x="112" y="150" width="16" height="42" rx="8" fill="#181715"/><path d="M96 176a24 24 0 0 0 48 0M120 200v18" fill="none" stroke="#181715" strokeWidth="7" strokeLinecap="round"/>
 </g>
]
