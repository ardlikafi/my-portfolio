// Static metadata so previews work for crawlers that don't execute React.
import {mkdirSync,readFileSync,rmSync,writeFileSync} from 'node:fs'
import {downloadCV} from '../src/language.js'
import {catalog} from '../src/projects.js'
const origin='https://ardli-kafi-murobby.vercel.app'
const template=readFileSync('dist/index.html','utf8')
 .replace(/<title>.*?<\/title>/,'').replace(/<meta name="description".*?>/,'')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const urls=[]
for(const id of [false,true]){
 const lang=id?'id':'en',home=id?'/id':'/',list=catalog(id)
 mkdirSync('dist/'+(id?'id/':'')+'work',{recursive:true})
 for(const p of [null,...list]){
  const path=p?.path||home,url=origin+path
  const title=p?p.title+' — Ardli Kafi Murobby':'Ardli Kafi Murobby — Web & Mobile Developer'
  const desc=p?p.value+' '+p.stack:(id?'Portofolio Ardli Kafi Murobby, pengembang web dan aplikasi seluler di Surabaya. Coba 11 demo interaktif, pelajari keputusan teknis, dan unduh CV.':'Ardli Kafi Murobby, web and mobile developer in Surabaya. Try 11 interactive demos, explore engineering decisions and download the CV.')
  const image=origin+'/social/'+(p?.slug||'gallery')+'.jpg'
  const en=p?'/work/'+p.slug:'/',indo=p?'/id'+en:'/id'
  const author={'@type':'Person',name:'Ardli Kafi Murobby',jobTitle:'Web & Mobile Developer',url:origin+home,sameAs:['https://github.com/ardlikafi','https://www.linkedin.com/in/ardli-kafi-murobby-a89a8a19b']}
  const json={'@context':'https://schema.org','@type':p?'CreativeWork':'ProfilePage',url,inLanguage:lang,description:desc,name:title,image,...(p?{author}:{mainEntity:author})}
  const tags=`<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${origin+en}">
<link rel="alternate" hreflang="id" href="${origin+indo}">
<link rel="alternate" hreflang="x-default" href="${origin+en}">
<meta property="og:type" content="${p?'article':'website'}">
<meta property="og:locale" content="${id?'id_ID':'en_US'}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:url" content="${url}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${image}">
<script type="application/ld+json">${JSON.stringify(json)}</script>`
  const info=p?[p.challenge,p.detail,p.result].map(text=>'<p>'+esc(text)+'</p>').join('')+'<a href="'+home+'">Ardli Kafi Murobby</a>':list.map(item=>'<p><a href="'+item.path+'">'+item.title+'</a> — '+esc(item.value)+'</p>').join('')
  const html=template.replace('lang="en"','lang="'+lang+'"').replace('</head>',tags+'</head>')
   .replace('<body>','<body><noscript><main style="padding:5vw"><h1>'+esc(title)+'</h1>'+info+'<p><a href="'+downloadCV(id?'ID':'EN')+'" download>'+(id?'Unduh CV (ID)':'Download CV (EN)')+'</a></p></main></noscript>')
  writeFileSync('dist'+(path===home?(id?'/id/index':'/index'):path)+'.html',html)
  urls.push(url)
 }
}
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>'+u+'</loc></url>').join('')+'</urlset>')
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
for(const lang of ['ID','EN']){
 const encoded='dist/cv/Ardli-Kafi-Murobby-ATS-'+lang+'.pdf.b64'
 writeFileSync('dist/cv/Ardli-Kafi-Murobby-ATS-'+lang+'.pdf',Buffer.from(readFileSync(encoded,'utf8'),'base64'))
 rmSync(encoded)
}
