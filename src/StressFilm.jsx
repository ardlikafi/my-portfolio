import {t as tr} from './language'
import {Scan} from './Scan'
import {pulse,ramp} from './WorkArt'

export function stressPrint(frame){
 const f=Math.min(359,frame*.75)
 const summary=ramp(frame,443,476),reset=ramp(frame,573,599)
 const shift=ramp(f,51,80),swap=ramp(f,167,195),result=ramp(f,255,282)
 return <span className="scanFilm">
  <span className="scanHeader">StressSight <span>{tr('RESEARCH DEMO','DEMO RISET')}</span></span>
  {swap<1&&<span className="scanAct" style={{opacity:1-swap,translate:-swap*80+'px 0'}}>
   <span className="model" style={{transform:`translateX(${-121*shift}px) scale(${1-.18*shift})`}}>
    <Scan frame={f}/>
   </span>
   <span className="signals" style={{opacity:ramp(f,72,89)}}>
    <span>rPPG CHROM</span>{pulse(ramp(f,72,125))}
    <b style={{opacity:ramp(f,95,111)}}>72 BPM</b>
    <span>Eye Aspect Ratio</span>
    <svg viewBox="0 0 180 30"><path d="M1 4H57Q65 4 68 16T84 16Q87 4 94 4H179" stroke="currentColor" fill="none" strokeWidth="2" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ramp(f,103,138)}/></svg>
    <b style={{opacity:ramp(f,126,143)}}>16 {tr('blinks/min','kedip/menit')}</b>
   </span>
  </span>}
  {swap>0&&<span className="scanAct" style={{opacity:swap*(1-summary),translate:(1-swap)*75+'px 0'}}>
   <span className="matrix">
    {['','O1','O2','O3','C1','','','','C2','','','','C3','','',''].map((v,i)=>
     <span key={i} className={v||!i?'legend':i===9&&f>235?'hit':((Math.floor(i/4)===2&&f>199)||(i%4===1&&f>217))?'lit':''}>{i===9&&f>235?'✓':v}</span>)}
   </span>
   <span className="signals">
    <span>{tr('3 × 3 decision matrix','Matriks 3 × 3')}</span>
    <b style={{opacity:ramp(f,192,206)}}>72 BPM → C2</b>
    <b style={{opacity:ramp(f,210,226)}}>16 {tr('blinks/min','kedip/menit')}</b>
    <span style={{opacity:ramp(f,215,235)}}>{tr('No microsleep','Tanpa microsleep')} → O1</span>
    <b className="output" style={{opacity:result}}>{tr('Stress','Stres')} 15%<br/>{tr('Readiness','Kesiapan')} 95%</b>
   </span>
  </span>}
  {summary>0&&<span className="scanResult" style={{opacity:summary*(1-reset),translate:'0 '+(1-summary)*22+'px'}}>
    {[tr('Stress','Stres'),tr('Readiness','Kesiapan')].map((label,i)=>{
      const score=[15,95][i]*ramp(frame,462+i*12,511+i*12)
      return <span className="gauge" key={label}>
       <svg viewBox="0 0 150 150">
        <circle cx="75" cy="75" r="64" stroke="#dfffef20"/>
        <circle cx="75" cy="75" r="64" pathLength="100" strokeDasharray="100" strokeDashoffset={100-score} strokeLinecap="round" stroke={i?'#7dffe2':'#fff2c6'}/>
       </svg>
       <strong>{Math.round(score)}%</strong>{label}
      </span>
    })}
  </span>}
  {reset>0&&<span className="scanAct" style={{opacity:reset}}><span className="model"><Scan frame={0}/></span></span>}
  <span className="scanFoot">{reset>.5?tr('Frame the face','Posisikan wajah'):f<72?tr('Frame the face','Posisikan wajah'):f<175?tr('One camera, two signals','Satu kamera, dua sinyal'):f<255?tr('Match pulse and eye activity','Gabungkan kedua sinyal'):tr('Simulated result · Research only','Simulasi · Khusus riset')}</span>
 </span>
}
