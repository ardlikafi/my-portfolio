import {home} from './language'

// Each history entry owns its own reading position, including the horizontal rails.
const landmarks = 'main > section,.featuredWork,.collectionHead,.viewAll,.allIndex,.steps,#skills,.practice,.profile,.careerFeature,.careerRow,.closeout'
const triggers = '[aria-haspopup="dialog"]'
export function capture(source){
 const items=[...document.querySelectorAll(landmarks)]
 const target=items.filter(el=>el.getBoundingClientRect().top<=innerHeight*.38).at(-1) || items[0]
 const job=document.querySelector('.jobToggle[aria-expanded=true]')
 return {
  room:target.closest('section').id,
  landmark:items.indexOf(target),top:target.getBoundingClientRect().top,
  trigger:[...document.querySelectorAll(triggers)].indexOf(source),
  rail:document.querySelector('.rail').scrollLeft,
  featured:document.querySelector('.featuredWork').scrollLeft,
  index:!!document.querySelector('.allIndex'),
  job:job?Number(job.id.split('-')[1]):null,
  skill:[...document.querySelectorAll('.skillList button')].findIndex(el=>el.matches('[aria-pressed=true]'))
 }
}

export function restore(view,focus=false){
 if(!view)return
 const target=document.querySelectorAll(landmarks)[view.landmark]
 if(!target)return
 document.querySelector('.rail').scrollLeft=view.rail
 document.querySelector('.featuredWork').scrollLeft=view.featured
 window.scrollBy({top:target.getBoundingClientRect().top-view.top,behavior:'instant'})
 if(focus){
  const button=document.querySelectorAll(triggers)[view.trigger]
  button?.focus({preventScroll:true})
  if(button && (button.getBoundingClientRect().bottom<62 || button.getBoundingClientRect().top>innerHeight)){
   button.scrollIntoView({block:'center',behavior:'instant'})
  }
 }
}

export function switchLanguage(event){
 if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
 event.preventDefault()
 const modal=document.querySelector('dialog[open]')
 const view=modal ? history.state?.view : capture()
 const next=event.currentTarget.pathname
 const hash=!modal && view.room!=='top'?'#'+view.room:''
 history.replaceState({
   ...history.state,view,
   demo:!!modal?.querySelector('.switcher button:last-child[aria-pressed=true]'),
   panelTop:modal?.querySelector('.study').scrollTop || 0
 },'',next+hash)
 // Bilingual content and movie captions are initialized from the page URL.
 location.reload()
}

export function restorePage(){
 const view=history.state?.view
 const hash=location.hash.slice(1)
 const anchor=document.getElementById(hash)
 const reposition=()=>{
  if(view && (!hash||hash===view.room))restore(view)
  else if(anchor)anchor.scrollIntoView({behavior:'instant'})
  else if(location.pathname.includes('/work/'))document.getElementById('works').scrollIntoView({behavior:'instant'})
 }
 reposition()
 let cancel=false
 const ready=()=>{if(!cancel)reposition()}
 document.fonts.ready.then(ready)
 return ()=>{cancel=true}
}

export function roomURL(view){
 return home+(view?.room && view.room!=='top'?'#'+view.room:'')
}
