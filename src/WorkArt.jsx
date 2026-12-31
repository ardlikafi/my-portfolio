// Editorial diagrams of verified features. No simulated quotes or sensor readings.
const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const ramp=(f,a,b)=>1-Math.pow(1-Math.max(0,Math.min(1,(f-a)/(b-a))),3)
const gold='#ffcf68'
function trading(f){
 const progress=ramp(f,3,85)
 return <>
  <rect width="480" height="360" fill="#091831"/>
  <g stroke="#b3cbea" opacity=".12">{list(16,i=><path key={i} d={`M${i*32} 0v360M0 ${i*32}h480`}/>)}</g>
  <text x="30" y="45" fill={gold} fontWeight="700" fontSize="18">CT&ensp;/&ensp;LIVE MARKET</text>
  <text x="30" y="118" fontSize="35" fontWeight="600">Market</text>
  <text x="30" y="156" fontSize="35" fontWeight="600">refresh</text>
  <g transform="translate(341 149)">
   {list(60,i=><path key={i} transform={`rotate(${i*6})`} d={i%5?'M0 -99v7':'M0 -99v14'} strokeWidth="2.5" stroke={i<60*progress?gold:'#52607a'}/>)}
   <circle r="76" fill="none" stroke="#57647a"/>
   <path transform={`rotate(${360*progress})`} fill={gold} d="M-5 -80L0 -70L5 -80Z"/>
   <text fontSize="65" textAnchor="middle" y="14" fontWeight="600">60</text>
   <text fontSize="14" textAnchor="middle" y="41" letterSpacing="2">SECONDS</text>
  </g>
  <path stroke="#77839a" d="M30 269H450"/>
  <g transform={`translate(${(1-ramp(f,22,63))*25} 0)`}>
   {list(3,i=><rect key={i} x={31+i*9} y={293+i*4} width="44" height="26" rx="3" fill="#091831" stroke={gold} strokeWidth="2"/>)}
   <text x="108" y="318" fontSize="21">12 member testimonials</text>
  </g>
 </>
}
function workspace(f){
 const focus=Math.min(2,Math.floor(f/30))
 return <>
  <rect width="480" height="360" fill="#581c1b"/>
  {list(14,i=><path key={i} fill="none" stroke="#e4ab79" opacity=".2" d={`M${32-i*9} 380V210a${208+i*9} ${186+i*9} 0 0 1 ${416+i*18} 0V380`}/>)}
  <rect x="39" y="36" width="402" height="288" rx="9" fill="#fff8e9"/>
  <g fill="#3c211d">
   <path d="M65 60l11 9 9-15 9 15 11-9-5 21H70Z" fill="#aa641f"/>
   <text x="118" y="81" fontSize="25" fontFamily="Georgia,serif">King Ardli Room</text>
   <path d="M63 99H417" stroke="#d6c8b5"/>
   {['Opportunities','K-Conk notes','Daily planner'].map((title,i)=>
    <g key={i} transform={`translate(60 ${112+i*51})`}>
     <rect width="360" height="45" rx="5" fill={focus===i?'#f4e2c3':'none'}/>
     <g stroke="#893b2b" fill="none" strokeWidth="2" transform="translate(14 11)">
      <path d={['M2 6H24V22H2ZM8 6V2H18V6M2 13H24','M3 2H23V16L16 23H3ZM16 23V16H23M8 8H18M8 12H14','M2 4H24V23H2ZM2 10H24M7 1V7M19 1V7M8 16L11 19L18 13'][i]}/>
     </g>
     <text x="54" y="30" fontSize="21" fontWeight="500">{title}</text>
     <path d="M331 17l6 6-6 6" stroke="#58251b" fill="none"/>
    </g>)}
   <circle cx="78" cy="292" r="6" fill="#257454"/>
   <text x="98" y="298" fontSize="17">Supabase Realtime</text>
  </g>
 </>
}
function scan(f){
 const y=77+202*ramp(f,2,88)
 return <>
  <rect width="480" height="360" fill="#14151b"/>
  <g transform="translate(140 179)">
   <g fill="none" stroke="#b3a5ee" strokeWidth="1.1" opacity=".83">
    {list(10,i=><path key={i} d={`M0 -115C${123-i*12} -115 ${105-i*10} 76 21 110Q0 119 -21 110C${-105+i*10} 76 ${-123+i*12} -115 0 -115Z`}/>)}
    {list(22,i=>{const v=i*10-105,w=88*Math.sqrt(1-(v/115)**2)*(1-Math.max(0,v)/420);return <path key={i} d={`M${-w} ${v}Q0 ${v+18} ${w} ${v}`}/>})}
   </g>
   <path stroke="#c9fc77" strokeWidth="3" fill="none" d="M-105 -90v-35h35M70 -125h35v35M105 90v35H70M-70 125h-35V90"/>
   <g fill="#c9fc77"><circle cx="-34" cy="-13" r="5"/><circle cx="34" cy="-13" r="5"/></g>
  </g>
  <path d={`M36 ${y}h208`} stroke="#d8ff8b" strokeWidth="2" opacity={f>85?0:1}/>
  <text x="273" y="98" fill="#c9fc77" fontSize="15" letterSpacing="2">FACE SCAN</text>
  <text x="273" y="155" fontSize="25" fontWeight="600">Pulse</text>
  <text x="273" y="182" fill="#cdc8f8" fontSize="18">rPPG CHROM</text>
  <text x="273" y="235" fontSize="25" fontWeight="600">Blinks</text>
  <text x="273" y="262" fill="#cdc8f8" fontSize="18">Eye Aspect Ratio</text>
 </>
}
const scenes={'01':trading,'02':workspace,'03':scan}
export function workArt(id,frame=89){
 return <svg viewBox="0 0 480 360" aria-hidden="true" fill="#fff" fontFamily="Inter,Arial,sans-serif">{scenes[id](frame)}</svg>
}
