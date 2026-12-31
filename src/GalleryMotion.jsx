import {frames,film} from './Films'
import {Player} from '@remotion/player'
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion'
import {createContext, useContext, useEffect, useRef, useState} from 'react'

const Project = createContext(null)
const clamp = {extrapolateLeft:'clamp',extrapolateRight:'clamp'}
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
 return film(id,frame)
}

function Failed(){return null}
export default function GalleryMotion({project=null}){
 const ref=useRef(null)
 const [playing,setPlaying]=useState(true)
 const [frame,setFrame]=useState(0)
 const length=project?frames[+project-1]:72
 useEffect(()=>{
  if(!project)return
  const player=ref.current
  const events={
   play:()=>setPlaying(true),pause:()=>setPlaying(false),ended:()=>setPlaying(false),
   frameupdate:e=>setFrame(e.detail.frame)
  }
  const observer=new IntersectionObserver(([e])=>{if(!e.isIntersecting)player.pause()})
  observer.observe(player.getContainerNode())
  for(const [key,fn] of Object.entries(events))player.addEventListener(key,fn)
  return ()=>{
   observer.disconnect()
   for(const [key,fn] of Object.entries(events))player.removeEventListener(key,fn)
  }
 },[project])
 return <>
  <div className="reel" aria-hidden="true" inert="">
   <Project.Provider value={project}>
    <Player ref={ref} component={Sequence} compositionWidth={project?480:1200}
     compositionHeight={project?360:700} fps={30} durationInFrames={length}
     autoPlay controls={false} loop={false} clickToPlay={false}
     doubleClickToFullscreen={false} moveToBeginningWhenEnded={false}
     errorFallback={Failed} style={{width:'100%',height:'100%'}}/>
   </Project.Provider>
  </div>
  {project && <div className="transport">
   <button type="button" onClick={()=>{
    if(playing)ref.current.pause()
    else {if(frame===length-1)ref.current.seekTo(0);ref.current.play()}
   }}>{playing?'Pause':frame===length-1?'Replay':'Play'}</button>
   <input aria-label="Preview timeline" type="range" min="0" max={length-1} value={frame}
    onChange={e=>{ref.current.pause();ref.current.seekTo(+e.target.value)}}/>
   <span>{frame===length-1?length/30:Math.floor(frame/30)} / {length/30}s</span>
  </div>}
 </>
}
GalleryMotion.propTypes={
 project(props,key){return props[key]==null||/^(0[1-9]|1[01])$/.test(props[key])?null:new Error('Unknown project')}
}
