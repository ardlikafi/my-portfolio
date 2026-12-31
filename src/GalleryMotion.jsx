import {workArt,stressFrames,calmFrames,kingFrames,salesFrames,jcashFrames,sentientFrames,pasaFrames,sintaFrames,metaFrames,constrFrames,arcadeFrames} from './WorkArt'
import {Player} from '@remotion/player'
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion'
import {createContext, useContext} from 'react'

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
 return workArt(id,frame)
}

function Empty(){return null}

export default function GalleryMotion({project=null}){
 return <div className="reel" aria-hidden="true" inert="">
  <Project.Provider value={project}>
   <Player component={Sequence} compositionWidth={project?480:1200} compositionHeight={project?360:700}
    fps={30} durationInFrames={project==='03'?stressFrames:project==='01'?calmFrames:project==='02'?kingFrames:project==='04'?salesFrames:project==='05'?jcashFrames:project==='06'?sentientFrames:project==='07'?pasaFrames:project==='08'?sintaFrames:project==='09'?metaFrames:project==='10'?constrFrames:project==='11'?arcadeFrames:project?198:72} autoPlay controls={false} loop={project==='01'||project==='02'||project==='04'||project==='05'||project==='06'||project==='07'||project==='08'||project==='09'||project==='10'||project==='11'}
    clickToPlay={false} doubleClickToFullscreen={false} moveToBeginningWhenEnded={false}
    errorFallback={Empty} style={{width:'100%',height:'100%'}}/>
  </Project.Provider>
 </div>
}

GalleryMotion.propTypes = {
 project(props,key){
   const value=props[key]
   return value==null || ['01','02','03','04','05','06','07','08','09','10','11'].includes(value) ? null : new Error('Unknown gallery project')
 }
}
