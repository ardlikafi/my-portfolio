export const id=typeof window!=='undefined' && /^\/id(\/|$)/.test(window.location.pathname)
export const t=(en,indo)=>id?indo:en
export const home=id?'/id':'/'
export const email='ardlikafimurobby02@gmail.com'
export const requestCV=lang=>'mailto:'+email+'?subject='+encodeURIComponent(lang==='ID'?'Permintaan CV Bahasa Indonesia':'Request for an English CV')
