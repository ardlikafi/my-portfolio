import {Player} from '@remotion/player'
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion'
import {createContext, useContext} from 'react'

const Project = createContext(null)
const clamp = {extrapolateLeft:'clamp',extrapolateRight:'clamp'}
const ease = {...clamp,easing:Easing.inOut(Easing.cubic)}
const notes = {
 '01':['Market updates','60-second refresh','#f2c563','M30 143Q80 87 155 114T305 55L368 22'],
 '02':['Personal workspace','Supabase Realtime','#fada8c','M65 145V44H340V145H65M135 44V145M135 82H340M135 115H340'],
 '03':['Camera signals','rPPG CHROM + Eye Aspect Ratio','#c3f48c','M12 96H94L126 65L159 134L205 19L241 154L275 81L310 96H390']
}

function Sequence(){
 const frame=useCurrentFrame()
 const id=useContext(Project)
 if(!id) return <AbsoluteFill>
   {[16,50,84].map((x,i)=>{
     const f=frame-i*16
     const intensity=interpolate(f,[0,12,32,39],[0,1,.12,0],clamp)
     return <AbsoluteFill key={x} style={{opacity:intensity,
       background:`radial-gradient(ellipse 17% 78% at ${x}% 0%,#fff3cfb0,transparent)`}}/>
   })}
 </AbsoluteFill>
 const [title,caption,color,line]=notes[id]
 const edge=interpolate(frame,[0,15,71,89],[100,0,0,100],ease)
 const trace=interpolate(frame,[10,47],[1,0],ease)
 return <AbsoluteFill style={{background:'#101015',color:'white',clipPath:`inset(0 ${edge}% 0 0)`,
   alignItems:'center',justifyContent:'center',fontFamily:'Inter, sans-serif'}}>
  <svg width="400" height="180" viewBox="0 0 400 180" fill="none" stroke={color} strokeWidth="5">
   <path d={line} pathLength="1" strokeDasharray="1" strokeDashoffset={trace}/>
  </svg>
  <strong style={{fontSize:52,letterSpacing:-2}}>{title}</strong>
  <span style={{color,fontSize:32,marginTop:12,opacity:interpolate(frame,[24,39],[0,1],clamp)}}>{caption}</span>
 </AbsoluteFill>
}

function Empty(){return null}

export default function GalleryMotion({project=null}){
 return <div className="reel" aria-hidden="true" inert="">
  <Project.Provider value={project}>
   <Player component={Sequence} compositionWidth={project?1000:1200} compositionHeight={project?420:700}
    fps={30} durationInFrames={project?90:72} autoPlay controls={false} loop={false}
    clickToPlay={false} doubleClickToFullscreen={false} moveToBeginningWhenEnded={false}
    errorFallback={Empty} style={{width:'100%',height:'100%'}}/>
  </Project.Provider>
 </div>
}

GalleryMotion.propTypes = {
 project(props,key){
   const value=props[key]
   return value==null || Object.hasOwn(notes,value) ? null : new Error('Unknown gallery project')
 }
}
