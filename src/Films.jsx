import {workArt,ramp} from './WorkArt'
import {stressPrint} from './StressFilm'

const stories=[
 ['Track the market','Prices update on the page','From prices to programs'],
 ['Save an opportunity','Prepare a follow-up','Schedule the review'],
 null,
 ['Before the first call','Rank by deposit likelihood','Prioritize outreach'],
 ['Log an expense','Recalculate the balance','Track spending by category'],
 ['Find a course','Watch a lesson in the app','Return to the community'],
 ['Search by role','Filter by location and pay','Explore the employer'],
 ['Find journals','Compare scope and fees','Contact the editor'],
 ['Analyze with OpenAI API','Generate stock metadata','Auto-fill four platforms'],
 ['Start a daily report','Record crew and materials','Add safety checks and photos'],
 ['Follow a lab tutorial','Check the points rules','Explore past rewards']
]
export const frames=[270,270,360,240,210,225,210,255,210,255,240]

export function film(id,f){
 if(id==='03')return stressPrint(f)
 const i=Number(id)-1,t=f/(frames[i]-1)
 const phase=t<.3?0:t<.65?1:2
 const k=t-[0,.3,.65][phase]
 const lift=ramp(k,0,.075)
 return <span className={'walk walk'+id}>
  <span className="scene" style={{transform:`perspective(840px) rotateY(${-9+12*ramp(t,0,.7)}deg) scale(${1.07+.04*Math.sin(t*5)})`}}>
    {workArt(id,f)}
  </span>
  <span className="filmLabel">
   <span>0{phase+1}</span><span style={{opacity:.35+.65*lift,translate:'0 '+(1-lift)*10+'px'}}>{stories[i][phase]}</span>
  </span>
 </span>
}
