import gsap from 'gsap'
import Lenis from 'lenis'

export function startMotion(){
  const lenis = new Lenis({
    virtualScroll:({deltaX,deltaY,event})=>!(Math.abs(deltaX)>Math.abs(deltaY)&&event.target.closest?.('.rail,.featuredWork')),
    duration:.95, smoothWheel:true
  })
  const tick = time => lenis.raf(time*1000)
  gsap.ticker.add(tick)
  const anchors = [...document.querySelectorAll('a[href^="#"]')]
  const onAnchor = e => {
    if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return
    const hash = e.currentTarget.hash
    const target = document.querySelector(hash)
    if(!target)return
    e.preventDefault()
    history.replaceState(null,'',hash)
    lenis.scrollTo(target,{onComplete(){
      const hadIndex=target.hasAttribute('tabindex')
      target.setAttribute('tabindex','-1')
      target.focus({preventScroll:true})
      if(!hadIndex)target.removeAttribute('tabindex')
    }})
  }
  anchors.forEach(a=>a.addEventListener('click',onAnchor))
  const ctx = gsap.context(()=>{
    if(scrollY>0)return
    gsap.timeline({defaults:{ease:'power3.out',clearProps:'transform'}})
      .from('.intro .eyebrow',{y:14,duration:.6})
      .from('h1 span',{yPercent:32,duration:.8,stagger:.09},'-=.42')
      .from('.bio,.actions a',{y:18,duration:.7,stagger:.07},'-=.57')
      .from('.hall .hallFrame',{y:28,duration:1,stagger:.075},'-=.82')
      .from('.hall .hallCaption',{y:16,duration:.65,stagger:.1},'-=.65')
  })
  return ()=>{
    anchors.forEach(a=>a.removeEventListener('click',onAnchor))
    ctx.revert()
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}
