const series = (n, draw) => Array.from({length:n},(_,i)=>draw(i))

export function signature(){
 return <svg viewBox="0 0 380 432" aria-hidden="true">
  <rect width="380" height="432" fill="#ef3a28"/>
  {series(14,i=><path key={i} d="M-20 423L133 32 273 423M170 423L315 38 470 423" transform={`translate(${i*4-26} 0)`} fill="none" stroke="#260f0a" strokeWidth="1.7"/>)}
  <text x="16" y="270" fontSize="164" textLength="342" lengthAdjust="spacingAndGlyphs" fontWeight="900" letterSpacing="-10" fill="#fff9ee">AKM</text>
 </svg>
}

