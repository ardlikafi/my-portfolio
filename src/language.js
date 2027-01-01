export const id=typeof window!=='undefined' && /^\/id(\/|$)/.test(window.location.pathname)
export const t=(en,indo)=>id?indo:en
export const home=id?'/id':'/'
export const email='ardlikafimurobby02@gmail.com'
export const downloadCV=lang=>'/cv/Ardli-Kafi-Murobby-ATS-'+lang+'.pdf'
