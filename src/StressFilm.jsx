import {Scan} from './Scan'
import {pulse,ramp} from './WorkArt'

export function stressPrint(f){
 const shift=ramp(f,51,80),swap=ramp(f,167,195),result=ramp(f,255,282)
 return <span className="scanFilm">
  <span className="scanHeader">StressSight <span>RESEARCH DEMO</span></span>
  {swap<1&&<span className="scanAct" style={{opacity:1-swap,translate:-swap*80+'px 0'}}>
   <span className="model" style={{transform:`translateX(${-121*shift}px) scale(${1-.18*shift})`}}>
    <Scan frame={f}/>
   </span>
   <span className="signals" style={{opacity:ramp(f,72,89)}}>
    <span>rPPG CHROM</span>{pulse(ramp(f,72,125))}
    <b style={{opacity:ramp(f,95,111)}}>72 BPM</b>
    <span>Eye Aspect Ratio</span>
    <svg viewBox="0 0 180 30"><path d="M1 4H57Q65 4 68 16T84 16Q87 4 94 4H179" stroke="currentColor" fill="none" strokeWidth="2" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ramp(f,103,138)}/></svg>
    <b style={{opacity:ramp(f,126,143)}}>16 blinks/min</b>
   </span>
  </span>}
  {swap>0&&<span className="scanAct" style={{opacity:swap,translate:(1-swap)*75+'px 0'}}>
   <span className="matrix">
    {['','O1','O2','O3','C1','','','','C2','','','','C3','','',''].map((v,i)=>
     <span key={i} className={v||!i?'legend':i===9&&f>235?'hit':((Math.floor(i/4)===2&&f>199)||(i%4===1&&f>217))?'lit':''}>{i===9&&f>235?'✓':v}</span>)}
   </span>
   <span className="signals">
    <span>3 × 3 decision matrix</span>
    <b style={{opacity:ramp(f,192,206)}}>72 BPM → C2</b>
    <b style={{opacity:ramp(f,210,226)}}>16 blinks/min</b>
    <span style={{opacity:ramp(f,215,235)}}>No microsleep → O1</span>
    <b className="output" style={{opacity:result}}>Stress 15%<br/>Readiness 95%</b>
   </span>
  </span>}
  <span className="scanFoot">{f<72?'Frame the face':f<175?'One camera, two signals':f<255?'Match pulse and eye activity':'Simulated result · Research only'}</span>
 </span>
}
