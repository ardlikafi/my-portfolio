// Each print uses the same square artboard. The outer field extends into
// portrait and landscape mounts without stretching the central mark.
const repeat = (n, draw) => Array.from({length:n}, (_,i)=>draw(i)).join('')
const metal = (id, colors) => `<linearGradient id="${id}" x1="0" y1=".1" x2="1" y2=".8">
 ${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}
</linearGradient>`

function print(alt, paper, art) {
 const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 400 400">
  <defs>
   ${metal('gold',['#b97c28','#ffdf7d','#fff2bd','#d99324','#ffe484'])}
   ${metal('silver',['#b28cff','#f4eaff','#ada0fe','#99df9e','#ceff76'])}
  </defs>${art}
 </svg>`
 return {alt, src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg), paper}
}

const market = `
 <g fill="none" stroke="#f1be54" stroke-width="1" opacity=".43">
 ${repeat(34,i=>`<path d="M-180 ${302+i*5} Q-8 ${145+i*9} 104 ${283+i*3} T310 ${262+i*2} T590 ${65+i*7}"/>`)}
 </g>
 <path d="M201 137H147Q111 137 111 173V213Q111 249 147 249H201M212 137H313M262 137V259"
 stroke="url(#gold)" stroke-width="22" fill="none"/>
`

const crown = `
 <g stroke="#d9ad74" fill="none" opacity=".35" stroke-width="1.2">
 ${repeat(18,i=>`<path d="M${58-i*8} 440V185a${142+i*8} ${142+i*8} 0 0 1 ${284+i*16} 0V440"/>`)}
 </g>
 <g fill="url(#gold)">
 <path d="M80 132L149 191L200 104L251 191L320 132L290 254H110Z"/>
 <path d="M110 266H290V278H110Z"/>
 <circle cx="76" cy="119" r="9"/><circle cx="324" cy="119" r="9"/>
 <path d="M200 70L212 85L200 100L188 85Z"/>
 </g>
 <path fill="#6b2019" d="M200 167L218 196L200 225L182 196Z"/>
 <path fill="#8f4317" d="M80 132L149 191L110 254ZM320 132L251 191L290 254Z" opacity=".56"/>
`

const signal = `
 <g fill="none" stroke="url(#silver)" stroke-width="1" opacity=".42">
 ${repeat(32,i=>`<path d="M-140 200H-26C30 ${200-i*7} 30 ${200+i*7} 90 200S137 ${200-i*2} 200 200S258 ${200+i*2} 310 200S370 ${200-i*7} 426 200H540"/>`)}
 </g>
 <path d="M246 105C120 90 136 167 200 200S280 310 154 295" fill="none" stroke="url(#silver)" stroke-width="56" stroke-linecap="round"/>
 <path d="M245 87C161 81 126 132 203 181S300 301 156 313" fill="none" stroke="white" opacity=".56" stroke-width="3" stroke-linecap="round"/>
`

export const projectPhotos = [
 print('Calm Trading · gold CT monogram above market curves','#09142b',market),
 print('King Ardli Room · crown inside an arched doorway','#571817',crown),
 print('StressSight · S ribbon and a pulse signal','#101417',signal)
]
