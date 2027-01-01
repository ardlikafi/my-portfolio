import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

export function startMotion(){
   gsap.registerPlugin(ScrollTrigger)
   ScrollTrigger.config({ ignoreMobileResize:true })
   const lenis = new Lenis({ virtualScroll:({deltaX,deltaY,event})=>!(Math.abs(deltaX)>Math.abs(deltaY)&&event.target.closest?.(".rail,.featuredWork")), duration:1.05, smoothWheel:true })
   lenis.on('scroll', ScrollTrigger.update)
   const tick = time => lenis.raf(time*1000)
   gsap.ticker.add(tick)
   gsap.ticker.lagSmoothing(0)
   const anchors = [...document.querySelectorAll('a[href^="#"]')]
   const onAnchor = e => {
     const id = e.currentTarget.getAttribute('href')
     const target = id === '#top' ? 0 : document.querySelector(id)
     if(target !== null && target !== undefined){ e.preventDefault(); lenis.scrollTo(target,{offset:id==='#top'?0:-58}) }
   }
   anchors.forEach(a=>a.addEventListener('click',onAnchor))
   const pointerEvents=new AbortController()
   const ctx = gsap.context(()=>{
     const mobile = matchMedia('(max-width: 760px)').matches
     const depth = mobile ? .3 : 1
     // One entrance only. Content is visible by default; no opacity tween,
     // no competing parallax on the same text or captions.
     gsap.timeline({defaults:{ease:'power3.out'}})
       .from('.intro .eyebrow',{y:14,duration:.6,clearProps:'transform'})
       .from('h1 span',{yPercent:112,duration:.9,stagger:.1,clearProps:'transform'},'-=.3')
       .from('.bio,.place,.actions a',{y:18,duration:.7,stagger:.07,clearProps:'transform'},'-=.5')
       .from('.hall .hallFrame',{y:28*depth,duration:1,clearProps:'transform'},'-=.75')
       .from('.hall .hallCaption',{y:16,duration:.65,stagger:.1,clearProps:'transform'},'-=.55')
     // Bench stays grounded: no parallax tween on it, so it cannot jump,
     // drift or disappear while scrolling.
     // Section headers rise once, without hiding content before the trigger.
     document.querySelectorAll('.roomWall header').forEach(header=>{
       gsap.from(header,{y:28,duration:.85,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:header,start:'top 86%',once:true}})
     })
     const covers=gsap.utils.toArray('.featuredWork .mount .studio')
     gsap.from(covers,{scale:1.14,transformOrigin:'50% 50%',duration:1.15,stagger:.11,ease:'power3.out',
       clearProps:'transform',scrollTrigger:{trigger:'.featuredWork',start:'top 88%',once:true}})
     gsap.from('.railCard .mount',{x:28,duration:.8,stagger:.045,ease:'power3.out',clearProps:'transform',
       scrollTrigger:{trigger:'.rail',start:'top 93%',once:true}})
     // Process cards are deliberately not tweened: Discover, Design, Build and
     // Refine must render by default and survive scrolling up and down.
     // About and Experience rise once as whole blocks, no clipped or faded layers.
     gsap.from('.profile',{y:30,duration:.85,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:'.profile',start:'top 86%',once:true}})
     document.querySelectorAll('.careerFeature,.careerRow').forEach((fig,i)=>{
       gsap.from(fig,{y:28,duration:.8,delay:(i%3)*.07,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:fig,start:'top 92%',once:true}})
     })
     gsap.from('.closeout',{y:30,duration:.85,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:'.closeout',start:'top 88%',once:true}})
     if(matchMedia('(pointer:fine)').matches){
       document.querySelectorAll('.actions a,.pass a').forEach(link=>{
         const xTo=gsap.quickTo(link,'x',{duration:.35,ease:'power3'}), yTo=gsap.quickTo(link,'y',{duration:.35,ease:'power3'})
         link.addEventListener('pointermove',e=>{const r=link.getBoundingClientRect();xTo((e.clientX-r.left-r.width/2)*.16);yTo((e.clientY-r.top-r.height/2)*.22)},{signal:pointerEvents.signal})
         link.addEventListener('pointerleave',()=>{xTo(0);yTo(0)},{signal:pointerEvents.signal})
       })
     }
   })
   const refreshOnce = () => ScrollTrigger.refresh()
   if(document.fonts?.ready) document.fonts.ready.then(refreshOnce)
   else refreshOnce()
   return ()=>{
     anchors.forEach(a=>a.removeEventListener('click',onAnchor))
     ctx.revert();pointerEvents.abort()
     gsap.ticker.remove(tick); lenis.destroy()

   }
}
