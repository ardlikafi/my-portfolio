import {frames,film} from './Films'
import {Player} from '@remotion/player'
import {useCurrentFrame} from 'remotion'
import {createContext, useContext, useEffect, useRef} from 'react'

const Project = createContext(null)

function Sequence(){
 const frame=useCurrentFrame()
 const id=useContext(Project)
 return film(id,frame)
}

function Failed(){return null}
export default function GalleryMotion({project=null}){
 const ref=useRef(null)
 const length=project?frames[+project-1]:72
 useEffect(()=>{
  if(!project)return
  const player=ref.current
  let visible=false
  const sync=()=>visible&&!document.hidden?player.play():player.pause()
  document.addEventListener('visibilitychange',sync)
  const observer=new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting
   sync()
  })
  observer.observe(player.getContainerNode())
  return ()=>{observer.disconnect();document.removeEventListener('visibilitychange',sync)}
 },[project])
 return (
  <div className="reel" aria-hidden="true" inert="">
   <Project.Provider value={project}>
    <Player ref={ref} component={Sequence} compositionWidth={project?480:1200}
     compositionHeight={project?360:700} fps={30} durationInFrames={length}
     controls={false} loop={!!project} clickToPlay={false}
     doubleClickToFullscreen={false} moveToBeginningWhenEnded={false}
     errorFallback={Failed} style={{width:'100%',height:'100%'}}/>
   </Project.Provider>
  </div>
 )
}
GalleryMotion.propTypes={
 project(props,key){return props[key]==null||/^(0[1-9]|1[01])$/.test(props[key])?null:new Error('Unknown project')}
}
