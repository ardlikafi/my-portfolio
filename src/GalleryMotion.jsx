import {workArt,calmFrames,kingFrames,stressFrames,salesFrames,jcashFrames,
 sentientFrames,pasaFrames,sintaFrames,metaFrames,constrFrames,arcadeFrames} from './WorkArt'
import {Player} from '@remotion/player'
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion'
import {createContext, useContext, useEffect, useRef} from 'react'

const Project = createContext(null)
const clamp = {extrapolateLeft:'clamp',extrapolateRight:'clamp'}
// Durations come from each project's storyboard, never one template.
// Loop only where the ending genuinely continues into the opening:
// King (same room), J-Cash (daily finance), Metadata (batch upload).
const DURATIONS={'01':calmFrames,'02':kingFrames,'03':stressFrames,'04':salesFrames,
 '05':jcashFrames,'06':sentientFrames,'07':pasaFrames,'08':sintaFrames,
 '09':metaFrames,'10':constrFrames,'11':arcadeFrames}
const LOOP=new Set(['02','05','09'])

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
 return workArt(id,frame)
}

function Failed(){
 return <div style={{display:'grid',placeItems:'center',width:'100%',height:'100%',
  background:'#181715',color:'#faf8f3',fontSize:14,padding:16,textAlign:'center'}}>
  Overview tidak dapat diputar — poster proyek tetap ditampilkan.</div>
}

export default function GalleryMotion({project=null}){
 const playerRef=useRef(null), wrapRef=useRef(null)
 useEffect(()=>{
   const node=wrapRef.current
   if(!node||!project) return
   const io=new IntersectionObserver(([entry])=>{
     const player=playerRef.current
     if(!player) return
     if(entry.isIntersecting) player.play()
     else player.pause()
   },{threshold:.15})
   io.observe(node)
   return ()=>io.disconnect()
 },[project])
 return <div className="reel" aria-hidden="true" inert="" ref={wrapRef}>
  <Project.Provider value={project}>
   <Player ref={playerRef} component={Sequence}
    compositionWidth={project?480:1200} compositionHeight={project?360:700}
    fps={30} durationInFrames={project?DURATIONS[project]||300:72}
    autoPlay controls={false} loop={project?LOOP.has(project):false}
    clickToPlay={false} doubleClickToFullscreen={false}
    moveToBeginningWhenEnded={false}
    errorFallback={Failed} style={{width:'100%',height:'100%'}}/>
  </Project.Provider>
 </div>
}

GalleryMotion.propTypes = {
 project(props,key){
   const value=props[key]
   return value==null || Object.hasOwn(DURATIONS,value) ? null : new Error('Unknown gallery project')
 }
}
