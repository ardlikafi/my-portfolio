// Overview motion, rebuilt 31 Dec 2026 from remotion-learning storyboard.
// Each project owns its duration, rhythm, composition and causal motif:
// an object from one scene becomes the object of the next. No shared
// stage, no uniform caption band, no identical closing.
export const calmFrames=360, kingFrames=450, stressFrames=300,
 salesFrames=390, jcashFrames=270, sentientFrames=330, pasaFrames=300,
 sintaFrames=360, metaFrames=240, constrFrames=360, arcadeFrames=330
const stressFace='data:image/webp;base64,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'
const C=x=>Math.max(0,Math.min(1,x))
const seg=(f,a,b)=>C((f-a)/(b-a))
const out=x=>1-(1-C(x))**3
const io=x=>{x=C(x);return x<.5?4*x*x*x:1-((-2*x+2)**3)/2}
const back=x=>{x=C(x);const c=1.70158;return 1+(c+1)*(x-1)**3+c*(x-1)**2}
const L=(a,b,x)=>a+(b-a)*x
const F='Inter,Arial,sans-serif', M='ui-monospace,Menlo,monospace'
const Svg=({bg,children})=><svg viewBox="0 0 480 360" aria-hidden="true" fontFamily={F}>
 <rect width="480" height="360" fill={bg}/>{children}</svg>
const Tag=({x=24,y=34,c='#111',children})=><text x={x} y={y} fontFamily={M} fontSize="10.5"
 fontWeight="700" letterSpacing="2.4" fill={c}>{children}</text>
const w=(f,start,end,inF=16,outF=16)=>out(seg(f,start,start+inF))*(end?1-io(seg(f,end-outF,end)):1)

/* 01 Calm Trading — one lime line: ticker -> journey -> chart -> logo */
function calmPrint(frame){
 const f=frame??120
 const line=out(seg(f,40,300))
 const hero=w(f,0,150,10,24), journey=w(f,120,255,22,22), chart=w(f,235,360,22,0)
 const tickerX=-(f*1.6%480)
 return <Svg bg="#f7f5ee">
  <rect width="480" height="30" fill="#c6f24e"/>
  {[0,480].map(o=><text key={o} x={tickerX+o} y="20" fontFamily={M} fontSize="11" fontWeight="700" fill="#14210a">
   IDX ▲0,86% · BBCA ▲0,84% · LCC BATCH 4 ·</text>)}
  <g opacity={hero}>
   <Tag y={64} c="#5a6b3a">CALM TRADING — KEEP CALM AND TRADING</Tag>
   {['Semua Trader','Saham,','Merapat!'].map((s,i)=>{
     const p=out(seg(f,6+i*10,34+i*10))
     return <g key={s}><clipPath id={`cm${i}`}><rect x="22" y={76+i*58} width={440*p} height="60"/></clipPath>
      <text x="24" y={122+i*58} fontSize="56" fontWeight="950" letterSpacing="-2.4" fill="#101410"
       clipPath={`url(#cm${i})`}>{s}</text></g>})}
   <text x="24" y="318" fontSize="14.5" fill="#4c5548">Rumahnya investor dan trader Indonesia,</text>
   <text x="24" y="340" fontSize="14.5" fill="#4c5548">dari newbie sampai kenyang asam garam saham.</text>
  </g>
  <g opacity={journey}>
   <rect x="292" y="52" width="164" height="238" fill="#101410"/>
   <text x="374" y="150" textAnchor="middle" fontSize="54" fontWeight="950" fill="#c6f24e">CT</text>
   <text x="374" y="182" textAnchor="middle" fontFamily={M} fontSize="10" letterSpacing="2.4" fill="#f7f5ee">CALM TRADING</text>
   <text x="374" y="252" textAnchor="middle" fontSize="13" fill="#f7f5ee">Kelas offline</text>
   <text x="374" y="272" textAnchor="middle" fontSize="13" fill="#f7f5ee">Surabaya · LCC</text>
   <Tag y={64} c="#5a6b3a">KENAPA HARUS SAHAM?</Tag>
   {['Mental upgrade','Jadi owner','Auto melek','Duit produktif','Modal receh'].map((s,i)=>{
     const p=back(seg(f,140+i*16,166+i*16))
     return <g key={s} opacity={C(p)} transform={`translate(24 ${108+i*44}) scale(${.8+.2*p})`}>
      <circle r="5" fill="#101410"/><text x="16" y="5" fontSize="19" fontWeight="850" fill="#101410">{s}</text></g>})}
  </g>
  <g opacity={chart}>
   <Tag y={64} c="#5a6b3a">MARI TUMBUH BERSAMA KAMI</Tag>
   <text x="24" y="118" fontSize="44" fontWeight="950" letterSpacing="-1.6" fill="#101410">+29,64%</text>
   <text x="210" y="118" fontSize="44" fontWeight="950" letterSpacing="-1.6" fill="#c22e2e">−25,56%</text>
   <text x="24" y="146" fontSize="14" fill="#4c5548">Riset gratis, diskusi ekosistem, konsultasi portofolio.</text>
   <g transform={`translate(24 300) scale(${back(seg(f,318,344))})`}>
    <rect width="52" height="52" rx="14" fill="#101410"/>
    <text x="26" y="36" textAnchor="middle" fontSize="21" fontWeight="950" fill="#c6f24e">CT</text></g>
   <text x="92" y="336" fontSize="21" fontWeight="900" fill="#101410" opacity={out(seg(f,326,348))}>
    Calm Trading — tumbuh bersama</text>
  </g>
  <path d="M0 30 C120 30 90 250 210 250 S360 120 480 150" fill="none" stroke="#8fbf1f"
   strokeWidth="4" strokeLinecap="round" pathLength="1" strokeDasharray="1"
   strokeDashoffset={1-line} opacity=".9"/>
 </Svg>
}

/* 02 King Ardli Room — one room, camera dollies past panels; loops */
function kingPrint(frame){
 const f=frame??90
 const cam=io(seg(f,20,410))*3
 const panels=[
  ['HOME','Semua urusan, satu ruangan.','#2447f9'],
  ['OPPORTUNITIES','Peran terverifikasi, selalu segar.','#6d4bd8'],
  ['DAILY SYSTEM','Badan · Pikiran · Skill · Hidup.','#0e9f6e'],
  ['CATATAN AI','Autosave Supabase, realtime antar perangkat.','#e0653a']]
 return <Svg bg="#eef2fd">
  <Tag c="#2447f9">KING ARDLI ROOM — PERSONAL WORKSPACE</Tag>
  <g transform={`translate(${240-cam*400} 196)`}>
   {panels.map(([t,d,c],i)=><g key={t} transform={`translate(${i*400} 0)`}>
    <rect x="-176" y="-118" width="352" height="236" rx="26" fill="#ffffff"/>
    <rect x="-176" y="-118" width="86" height="236" rx="26" fill={c}/>
    <path d="M-158 -78 l14 16 14-24 14 24 14-16 -6 34 h-44z" fill="#fff"/>
    <text x="-133" y="-22" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">KING</text>
    <text x="-133" y="-9" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">ARDLI</text>
    {['Home','Peluang','Daily','Catatan'].map((s,j)=><g key={s}>
     <rect x="-166" y={6+j*28} width="66" height="22" rx="11" fill={j===i?'#fff':'#ffffff33'}/>
     <text x="-133" y={21+j*28} textAnchor="middle" fontSize="10.5" fontWeight="800"
      fill={j===i?c:'#fff'}>{s}</text></g>)}
    <text x="-66" y="-72" fontFamily={M} fontSize="10" fontWeight="700" letterSpacing="2.2" fill={c}>{t}</text>
    <text x="-66" y="-38" fontSize="19" fontWeight="900" letterSpacing="-.6" fill="#131a2e">
     {d.split(',')[0]}{d.includes(',')?',':''}</text>
    {d.includes(',')&&<text x="-66" y="-12" fontSize="19" fontWeight="900" letterSpacing="-.6" fill="#131a2e">
     {d.split(',').slice(1).join(',').trim()}</text>}
    {i===2?[0,1,2,3].map(j=>{const p=out(seg(f,215+j*14,245+j*14))
      return <g key={j} transform={`translate(${-38+j*58} 58)`}>
       <circle r="21" fill="none" stroke="#e3e9f7" strokeWidth="6"/>
       <circle r="21" fill="none" stroke={['#0e9f6e','#2447f9','#e0653a','#6d4bd8'][j]} strokeWidth="6"
        pathLength="1" strokeDasharray="1" strokeDashoffset={1-p*.78}
        transform="rotate(-90)" strokeLinecap="round"/></g>})
     :i===3?['Mac','Phone','Pad'].map((s,j)=>{const p=back(seg(f,330+j*16,356+j*16))
      return <g key={s} opacity={C(p)} transform={`translate(${-66+j*76} 34) scale(${.7+.3*p})`}>
       <rect width="64" height="34" rx="17" fill="#131a2e"/>
       <circle cx="16" cy="17" r="4" fill="#35d99a"/>
       <text x="26" y="21" fontSize="11" fontWeight="800" fill="#fff">{s}</text></g>})
     :[0,1,2].map(j=>{const p=out(seg(f,30+i*120+j*12,58+i*120+j*12))
      return <g key={j} opacity={p} transform={`translate(${-66+(1-p)*26} ${26+j*34})`}>
       <rect width="226" height="24" rx="8" fill="#f0f4fe"/>
       <rect width={226*[.82,.58,.7][j]} height="24" rx="8" fill={c} opacity=".28"/></g>})}
   </g>)}
  </g>
  {[0,1,2,3].map(i=><circle key={i} cx={216+i*16} cy="336" r="3.5"
   fill={Math.round(cam)===i?'#2447f9':'#c3cfee'}/>)}
 </Svg>
}

/* 03 StressSight — signal story, ends held, no loop */
function stressPrint(frame){
 const f=frame??70
 const scan=w(f,0,150,8,20), wave=w(f,120,225,20,18), mat=w(f,205,300,20,0)
 const waveP=out(seg(f,132,196)), blink=Math.sin(f/9)>0.86?0.12:1
 return <Svg bg="#0a1410">
  <defs><clipPath id="sf"><rect x="150" y="18" width="180" height="300" rx="90"/></clipPath></defs>
  <g opacity={scan}>
   <image href={stressFace} x="150" y="18" width="180" height="300" clipPath="url(#sf)"
    preserveAspectRatio="xMidYMid slice"/>
   <rect x="196" y="86" width="88" height="34" rx="10" fill="#7dffcb" opacity=".22"
    stroke="#7dffcb" strokeDasharray="5 4"/>
   <rect x="150" y={18+((f*3)%300)} width="180" height="2.5" fill="#7dffcb" opacity=".8"/>
   <Tag x={24} y={64} c="#7dffcb">FRAME YOUR FACE</Tag>
   <text x="24" y="92" fontSize="15" fill="#dff7ea">Kamera depan,</text>
   <text x="24" y="114" fontSize="15" fill="#dff7ea">dahi terbaca.</text>
   <g transform="translate(356 120)"><rect width="100" height="44" rx="14" fill="#ffffff1f"
    stroke="#ffffff55"/><text x="14" y="20" fontFamily={M} fontSize="10" fill="#7dffcb">ROI DAHI</text>
    <text x="14" y="37" fontSize="12.5" fontWeight="850" fill="#fff">rPPG CHROM</text></g>
  </g>
  <g opacity={wave}>
   <Tag c="#7dffcb">DUA SINYAL, SATU ESTIMASI</Tag>
   <path d="M24 190 Q70 120 116 190 T208 190 T300 190 T392 190 T456 190" fill="none"
    stroke="#7dffcb" strokeWidth="4" strokeLinecap="round" pathLength="1"
    strokeDasharray="1" strokeDashoffset={1-waveP}/>
   <text x="24" y="130" fontSize="40" fontWeight="950" fill="#fff">72 <tspan fontSize="16" fill="#7dffcb">BPM demo</tspan></text>
   <g transform={`translate(356 96) scale(1 ${blink})`}>
    <path d="M0 0 Q34 -26 68 0 Q34 22 0 0" fill="none" stroke="#fff" strokeWidth="3.5"/>
    <circle cx="34" cy="-2" r="8" fill="#7dffcb"/></g>
   <text x="348" y="140" fontSize="15" fontWeight="800" fill="#fff">EAR · 16/mnt</text>
   <text x="24" y="300" fontSize="14" fill="#b9d8c8">Perubahan warna dahi + gerakan kelopak,</text>
   <text x="24" y="322" fontSize="14" fill="#b9d8c8">tanpa alat tambahan.</text>
  </g>
  <g opacity={mat}>
   <Tag c="#7dffcb">MATRIKS KEPUTUSAN 3 × 3</Tag>
   {[0,1,2].map(r=>[0,1,2].map(c=>{const on=r===1&&c===0
     const p=back(seg(f,222+(r*3+c)*7,244+(r*3+c)*7))
     return <g key={r+'-'+c} opacity={C(p)} transform={`translate(${52+c*86} ${66+r*66}) scale(${.6+.4*p})`}>
      <rect width="74" height="54" rx="14" fill={on?'#7dffcb':'#ffffff14'} stroke="#ffffff33"/>
      <text x="37" y="34" textAnchor="middle" fontSize="16" fontWeight="900"
       fill={on?'#0a1410':'#dff7ea'}>{'C'+(r+1)+'·O'+(c+1)}</text></g>}))}
   <text x="330" y="150" fontSize="64" fontWeight="950" letterSpacing="-2" fill="#fff"
    opacity={out(seg(f,258,282))}>15%</text>
   <text x="332" y="180" fontSize="14.5" fontWeight="800" fill="#7dffcb"
    opacity={out(seg(f,266,288))}>indikasi stres rendah</text>
   <text x="52" y="316" fontSize="13" fill="#b9d8c8">Penapisan awal riset — bukan diagnosis medis.</text>
  </g>
 </Svg>
}

/* 04 SalesLead — particles narrow to a queue, cursor clicks */
function salesPrint(frame){
 const f=frame??150
 const gather=io(seg(f,10,120)), queue=w(f,105,250,20,20), arch=w(f,235,390,20,0)
 const dots=Array.from({length:130},(_,i)=>{
   const sx=(i*73)%456+12, sy=(i*41)%300+36
   const tx=52+(i%5)*8, ty=86+Math.floor(i/5)*7
   return [L(sx,tx,gather),L(sy,ty,gather)]})
 const click=back(seg(f,196,222))
 return <Svg bg="#07131f">
  <g opacity={(1-queue*.85)*(1-arch)}>{dots.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="2.4"
   fill={i%9===0?'#2ee6a8':'#3d7ea6'} opacity=".85"/>)}</g>
  <Tag c="#2ee6a8">PREDICTIVE SALESLEAD — UCI BANK MARKETING</Tag>
  <text x="24" y="76" fontSize="34" fontWeight="950" letterSpacing="-1.2" fill="#fff"
   opacity={w(f,0,130,8,18)}>41,188 nasabah, diskor.</text>
  <g opacity={queue}>
   <text x="118" y="76" fontSize="30" fontWeight="950" letterSpacing="-1" fill="#fff">Hot leads, ranked first.</text>
   {[['Lead #1','1.00',1],['Lead #2','0.98',.98],['Lead #3','priority',.82]].map(([s,v,p],i)=>{
     const a=out(seg(f,122+i*16,150+i*16))
     return <g key={s} opacity={a} transform={`translate(${118+(1-a)*40} ${104+i*54})`}>
      <rect width="318" height="42" rx="12" fill="#ffffff12" stroke="#ffffff2b"/>
      <text x="16" y="27" fontSize="15" fontWeight="850" fill="#fff">{s}</text>
      <rect x="96" y="17" width={150*p} height="8" rx="4" fill="#2ee6a8"/>
      <text x="302" y="27" textAnchor="end" fontSize="13" fontWeight="900" fill="#2ee6a8">{v}</text></g>})}
   <g transform={`translate(${300-70*out(seg(f,168,198))} ${190-58*out(seg(f,168,198))})`}>
    <path d="M0 0 L0 26 L8 19 L13 30 L18 27 L13 17 L23 17Z" fill="#fff"/>
    <circle r={10+22*C(click)} fill="none" stroke="#2ee6a8" strokeWidth="2.5" opacity={1-C(click)}/></g>
   <text x="118" y="292" fontSize="14" fill="#a9c8d8">Random Forest balanced · duration dibuang anti-leakage</text>
  </g>
  <g opacity={arch}>
   {['Next.js portal','Express + JWT','PostgreSQL · Redis','FastAPI ML'].map((s,i)=>{
     const p=out(seg(f,248+i*18,278+i*18))
     return <g key={s} opacity={p} transform={`translate(${36+i*112} 150)`}>
      <circle r="7" fill="#2ee6a8"/>
      <text y="34" fontSize="13.5" fontWeight="850" fill="#fff">{s.split(' ')[0]}</text>
      <text y="52" fontSize="12" fill="#a9c8d8">{s.split(' ').slice(1).join(' ')}</text></g>})}
   <path d="M43 150 H372" stroke="#2ee6a8" strokeWidth="2.5" pathLength="1" strokeDasharray="1"
    strokeDashoffset={1-out(seg(f,248,330))}/>
   <text x="36" y="96" fontSize="52" fontWeight="950" letterSpacing="-1.8" fill="#fff">0.7817</text>
   <text x="36" y="120" fontFamily={M} fontSize="11" letterSpacing="2" fill="#2ee6a8">ROC AUC · ACCURACY 89.57%</text>
   <text x="36" y="300" fontSize="15" fill="#dff3ea">Call logs, bulk assignment, Gemini conversation guides.</text>
  </g>
 </Svg>
}

/* 05 J-Cash — one living balance; loops like daily finance */
function jcashPrint(frame){
 const f=frame??60
 const roll=io(seg(f,16,96)), pie=out(seg(f,104,176)), note=back(seg(f,188,220))
 const saldo=(4.62+.2*roll).toFixed(2).replace('.',',')
 const arcs=[['#2ee6a8',.46],['#ffd166',.3],['#6db3f2',.24]]
 let acc=0
 return <Svg bg="#06231a">
  <Tag c="#2ee6a8">J-CASH — FLUTTER · FIRESTORE REALTIME</Tag>
  <text x="24" y="118" fontFamily={M} fontSize="12" letterSpacing="2.4" fill="#9fd8c2">SALDO</text>
  <text x="22" y="176" fontSize="66" fontWeight="950" letterSpacing="-2.6" fill="#fff">Rp {saldo} jt</text>
  <text x="24" y="206" fontSize="14.5" fill="#bfe9d6" opacity={out(seg(f,70,96))}>
   Transaksi masuk, saldo berubah sendiri.</text>
  <g transform="translate(372 196)">
   {arcs.map(([c,p],i)=>{const a0=acc*360-90;acc+=p;const a1=acc*360-90
     const r=62,large=p*pie>.5?1:0
     const pt=a=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)]
     const [x0,y0]=pt(a0),[x1,y1]=pt(L(a0,a1,pie))
     return <path key={c} d={`M0 0 L${x0} ${y0} A${r} ${r} 0 ${large} 1 ${x1} ${y1}Z`}
      fill={c} opacity=".92"/>})}
   <circle r="30" fill="#06231a"/>
  </g>
  <g opacity={C(note)} transform={`translate(24 ${238+(1-C(note))*-26})`}>
   <rect width="252" height="52" rx="16" fill="#ffffff"/>
   <circle cx="26" cy="26" r="9" fill="#2ee6a8"/>
   <text x="46" y="23" fontSize="13.5" fontWeight="900" fill="#0a2a1e">Tabungan bertambah</text>
   <text x="46" y="41" fontSize="12" fill="#5c7268">Kategori dinamis · catatan transaksi</text>
  </g>
  <text x="24" y="336" fontSize="13" fill="#9fd8c2">Statistik tren, pie, filter — pull to refresh.</text>
 </Svg>
}

/* 06 Sentient — one knight move opens each square */
function sentientPrint(frame){
 const f=frame??80
 const stops=[[1,6,'EVENT'],[2,4,'COURSE'],[4,3,'ARTICLE'],[5,1,'SHOP'],[6,2,'PROFILE']]
 const step=Math.min(4,Math.floor(seg(f,20,290)*5))
 const local=seg(f,20+step*54,20+(step+1)*54)
 const [cx,cy]=stops[step], [px,py]=stops[Math.max(0,step-1)]
 const hop=io(local), lift=Math.sin(C(local)*Math.PI)*26
 const kx=L(px,cx,hop)*60+30, ky=L(py,cy,hop)*45+22.5-lift
 return <Svg bg="#17110b">
  {[0,1,2,3,4,5,6,7].map(r=>[0,1,2,3,4,5,6,7].map(c=>
   <rect key={r+'-'+c} x={c*60} y={r*45} width="60" height="45"
    fill={(r+c)%2?'#8a5a33':'#e8d3ae'}/>))}
  {stops.map(([x,y,s],i)=>{const on=i<=step
   return <g key={s} opacity={on?1:.35}>
    <circle cx={x*60+30} cy={y*45+22.5} r={i===step?20+8*Math.sin(C(local)*Math.PI):13}
     fill="none" stroke="#ffd166" strokeWidth="3"/>
    <text x={x*60+30} y={y*45+41} textAnchor="middle" fontFamily={M} fontSize="8.5"
     fontWeight="800" letterSpacing="1.4" fill={i===step?'#17110b':'#3a2a18'}>{s}</text></g>})}
  <text x={kx} y={ky+16} textAnchor="middle" fontSize="46" fill="#17110b">♞</text>
  <rect x="18" y="14" width="252" height="58" fill="#17110bee"/>
  <text x="32" y="40" fontSize="21" fontWeight="950" letterSpacing="-.5" fill="#f4e7cf">Sentient Chess</text>
  <text x="32" y="60" fontSize="12" fill="#d8c39a">Event · course · article · shop · profil</text>
  <text x="462" y="340" textAnchor="end" fontFamily={M} fontSize="10" letterSpacing="2"
   fill="#17110b" opacity={out(seg(f,286,316))}>FLUTTER · FIREBASE · GOOGLE SIGN-IN</text>
 </Svg>
}

/* 07 PASA — a living newspaper */
function pasaPrint(frame){
 const f=frame??70
 const head=w(f,0,170,8,20), jobs=w(f,150,300,20,0)
 return <Svg bg="#faf7ef">
  <path d="M24 52H456M24 58H456" stroke="#14120e" strokeWidth="2.5"/>
  <text x="24" y="42" fontFamily="Georgia,serif" fontSize="30" fontWeight="900" fill="#14120e">PASA</text>
  <text x="456" y="42" textAnchor="end" fontFamily={M} fontSize="10" letterSpacing="2" fill="#14120e">
   PLATFORM SKILL DAN JASA</text>
  <g opacity={head}>
   {['Skill','ketemu','kebutuhan.'].map((s,i)=>{
     const p=out(seg(f,10+i*14,40+i*14))
     return <text key={s} x={24+(1-p)*-30} y={132+i*62} fontFamily="Georgia,serif"
      fontSize="58" fontWeight="900" letterSpacing="-1.6" opacity={p}
      fill={i===2?'#1c6fb8':'#14120e'}>{s}</text>})}
   <text x="24" y="336" fontSize="14" fill="#55503f">Lowongan, perusahaan, layanan profesional — satu tempat.</text>
  </g>
  <g opacity={jobs}>
   {[['Frontend Developer','Surabaya · Rp6–9 jt'],['UI Designer','Remote · Rp5–8 jt'],
     ['Data Entry','Sidoarjo · Rp3–4 jt'],['Tutor Privat','Lamongan · per sesi']].map(([s,d],i)=>{
     const p=out(seg(f,162+i*22,192+i*22))
     return <g key={s} opacity={p} transform={`translate(${24+(1-p)*36} ${104+i*52})`}>
      <path d="M0 34H432" stroke="#14120e33"/>
      <text fontSize="21" fontWeight="900" fill="#14120e">{s}</text>
      <text x="432" textAnchor="end" fontSize="13.5" fill="#1c6fb8">{d}</text></g>})}
   <g opacity={out(seg(f,262,288))}>
    <text x="24" y="330" fontSize="15" fontWeight="900" fill="#14120e">DAFTAR</text>
    <path d="M24 340H150" stroke="#1c6fb8" strokeWidth="3"/>
    <text x="176" y="330" fontSize="15" fontWeight="900" fill="#14120e">MASUK</text>
    <path d="M176 340H286" stroke="#14120e" strokeWidth="3"/></g>
  </g>
 </Svg>
}

/* 08 SINTA — harvest rows into a table, table folds into an envelope */
function sintaPrint(frame){
 const f=frame??120
 const scan=w(f,0,190,8,20), mail=w(f,180,360,22,0)
 const rows=['Jurnal A · editor@… · APC Rp750rb','Jurnal B · redaksi@… · APC Rp500rb',
  'Jurnal C · editor@… · APC gratis','Jurnal D · jurnal@… · APC Rp1jt']
 return <Svg bg="#0d1117">
  <Tag c="#7ee787">SINTA JOURNAL SCRAPPER — STREAMLIT</Tag>
  <g opacity={scan} fontFamily={M}>
   <text x="24" y="76" fontSize="13" fill="#7ee787">$ scrape sinta --journals --contacts --apc</text>
   {rows.map((s,i)=>{const p=back(seg(f,26+i*26,56+i*26))
     return <g key={s} opacity={C(p)} transform={`translate(${24+(1-C(p))*30} ${112+i*40})`}>
      <rect width="432" height="30" fill={i%2?'#161b22':'#1c2330'}/>
      <text x="12" y="20" fontSize="12.5" fill="#e6edf3">{s}</text></g>})}
   <rect x="24" y={86+((f*2.2)%190)} width="432" height="2" fill="#7ee787" opacity=".75"/>
   <text x="24" y="316" fontSize="12.5" fill="#8b949e">Requests · BeautifulSoup · Pandas · lxml</text>
  </g>
  <g opacity={mail}>
   <g transform={`translate(240 176) scale(${.7+.3*back(seg(f,196,236))})`}>
    <rect x="-150" y="-92" width="300" height="184" fill="#f2ead8"/>
    <path d="M-150 -92 L0 22 L150 -92" fill="none" stroke="#0d1117" strokeWidth="4"/>
    <path d="M-150 92 L-40 -6 M150 92 L40 -6" stroke="#0d1117" strokeWidth="3" opacity=".5"/>
    <circle cx="104" cy="-52" r="24" fill="#c22e2e"/>
    <text x="104" y="-46" textAnchor="middle" fontSize="13" fontWeight="900" fill="#fff">SINTA</text>
   </g>
   <text x="240" y="322" textAnchor="middle" fontSize="17" fontWeight="900" fill="#e6edf3"
    opacity={out(seg(f,300,330))}>Tabel menjadi email outreach — SMTP Gmail siap kirim.</text>
  </g>
 </Svg>
}

/* 09 Metadata — one photo becomes its metadata; loops for batch upload */
function metaPrint(frame){
 const f=frame??80
 const pop=back(seg(f,30,66)), tags=out(seg(f,96,170))
 const title='River valley at golden hour'
 const typed=title.slice(0,Math.floor(seg(f,70,140)*title.length))
 return <Svg bg="#111">
  <image href="https://picsum.photos/id/1015/480/360" width="480" height="360"
   preserveAspectRatio="xMidYMid slice"/>
  <rect width="480" height="360" fill="#000" opacity=".18"/>
  <Tag c="#fff">METADATA EXTENSION — CHROME</Tag>
  <g opacity={C(pop)} transform={`translate(252 ${58+(1-C(pop))*-30}) scale(${.85+.15*C(pop)})`}>
   <rect width="204" height="238" rx="16" fill="#fffffff2"/>
   <text x="16" y="30" fontSize="13" fontWeight="950" fill="#141414">Auto metadata</text>
   <text x="16" y="50" fontFamily={M} fontSize="9.5" letterSpacing="1.6" fill="#777">
    SHUTTERSTOCK · ADOBE STOCK</text>
   <text x="16" y="82" fontSize="12.5" fontWeight="800" fill="#141414">{typed}<tspan fill="#c22e2e">▍</tspan></text>
   <path d="M16 94H188" stroke="#ddd"/>
   {['river','valley','sunset','travel','sea','sky'].map((s,i)=>{
     const p=back(seg(f,104+i*9,128+i*9))
     return <g key={s} opacity={C(p)}
      transform={`translate(${16+(i%3)*58} ${112+Math.floor(i/3)*36}) scale(${.6+.4*C(p)})`}>
      <rect width="52" height="24" rx="12" fill="#141414"/>
      <text x="26" y="16" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">{s}</text></g>})}
   <rect x="16" y="196" width="172" height="28" rx="14" fill="#c22e2e" opacity={tags}/>
   <text x="102" y="215" textAnchor="middle" fontSize="12" fontWeight="900" fill="#fff"
    opacity={tags}>Isi semua field</text>
  </g>
  <text x="24" y="336" fontSize="15" fontWeight="900" fill="#fff"
   opacity={out(seg(f,180,208))}>Upload lebih banyak. Mengetik lebih sedikit.</text>
 </Svg>
}

/* 10 ConstrAA — planned vs actual, drawn as two separating lines */
function constrPrint(frame){
 const f=frame??170
 const draw=out(seg(f,60,240)), stamp=back(seg(f,272,306))
 return <Svg bg="#0b2a4a">
  {Array.from({length:13},(_,i)=><path key={'v'+i} d={`M${i*40} 0V360`} stroke="#ffffff14"/>)}
  {Array.from({length:10},(_,i)=><path key={'h'+i} d={`M0 ${i*40}H480`} stroke="#ffffff14"/>)}
  <Tag c="#9fd0ff">CONSTRAAREPORTS — LAPORAN HARIAN + KURVA-S</Tag>
  {['Progres','Cuaca','Kendala','Material'].map((s,i)=>{
    const p=out(seg(f,14+i*14,40+i*14))
    return <g key={s} opacity={p} transform={`translate(24 ${66+i*30})`}>
     <rect width="15" height="15" fill="none" stroke="#9fd0ff" strokeWidth="2"/>
     <path d="M3 8 L6.5 11.5 L12 4" fill="none" stroke="#7ee787" strokeWidth="2.5"
      pathLength="1" strokeDasharray="1" strokeDashoffset={1-p}/>
     <text x="24" y="13" fontSize="14.5" fontWeight="800" fill="#eaf4ff">{s} tercatat</text></g>})}
  <path d="M36 316 C140 310 210 250 290 176 S410 84 448 66" fill="none" stroke="#9fd0ff"
   strokeWidth="3.5" strokeDasharray="7 6" pathLength="1" strokeDashoffset={1-draw}/>
  <path d="M36 316 C140 314 220 282 300 232 S410 150 448 132" fill="none" stroke="#ffd166"
   strokeWidth="4" strokeLinecap="round" pathLength="1" strokeDasharray="1"
   strokeDashoffset={1-draw}/>
  <text x="356" y="58" fontSize="13" fontWeight="900" fill="#9fd0ff">RENCANA</text>
  <text x="356" y="156" fontSize="13" fontWeight="900" fill="#ffd166">REALISASI</text>
  <g opacity={C(stamp)} transform={`translate(356 252) rotate(-8) scale(${1.6-.6*C(stamp)})`}>
   <rect x="-86" y="-26" width="172" height="52" fill="none" stroke="#7ee787" strokeWidth="3.5"/>
   <text y="6" textAnchor="middle" fontFamily={M} fontSize="14" fontWeight="900"
    letterSpacing="2" fill="#7ee787">EMAIL TERKONFIRMASI</text>
  </g>
  <text x="24" y="344" fontSize="13" fill="#cfe6ff">Redirect Supabase: callback · konfirmasi · reset password.</text>
 </Svg>
}

/* 11 Arcade — a level map the avatar actually walks */
function arcadePrint(frame){
 const f=frame??120
 const pts=[[46,292],[128,214],[206,248],[282,150],[356,182],[430,84]]
 const walk=io(seg(f,16,286))*(pts.length-1)
 const i=Math.min(pts.length-2,Math.floor(walk)), u=walk-i
 const ax=L(pts[i][0],pts[i+1][0],u), ay=L(pts[i][1],pts[i+1][1],u)-Math.abs(Math.sin(u*Math.PI))*16
 const labels=['LAB','POIN','STRATEGI','MILESTONE','SWAG']
 return <Svg bg="#131038">
  <Tag c="#ffd166">WEB ARCADE FASIL — GOOGLE CLOUD ARCADE × DICODING</Tag>
  <path d={'M'+pts.map(p=>p.join(' ')).join(' L')} fill="none" stroke="#ffd166"
   strokeWidth="4" strokeDasharray="2 11" strokeLinecap="round"/>
  {pts.map(([x,y],j)=>{const on=walk>=j-.01
   return <g key={j}>
    <circle cx={x} cy={y} r={on?17:12} fill={on?'#ffd166':'#2b2570'} stroke="#fff" strokeWidth="3"/>
    <text x={x} y={y+5} textAnchor="middle" fontSize="13" fontWeight="950"
     fill={on?'#131038':'#cfc9ff'}>{j+1}</text>
    {labels[j]&&<text x={x} y={y+40} textAnchor="middle" fontFamily={M} fontSize="9.5"
     fontWeight="800" letterSpacing="1.8" fill="#cfc9ff">{labels[j]}</text>}</g>})}
  <g transform={`translate(${ax} ${ay-34})`}>
   <circle r="15" fill="#ff5d8f" stroke="#fff" strokeWidth="3"/>
   <circle cx="-5" cy="-3" r="2.4" fill="#131038"/><circle cx="5" cy="-3" r="2.4" fill="#131038"/>
   <path d="M-6 5 Q0 10 6 5" fill="none" stroke="#131038" strokeWidth="2.4" strokeLinecap="round"/>
  </g>
  <text x="24" y="76" fontSize="27" fontWeight="950" letterSpacing="-.8" fill="#fff">
   Cara main, poin, strategi.</text>
  <text x="24" y="102" fontSize="14" fill="#cfc9ff">Portal fasilitator: tutorial lab, galeri swag, QnA, chatbot.</text>
  <text x="430" y="140" textAnchor="middle" fontSize="15" fontWeight="950" fill="#ffd166"
   opacity={back(seg(f,292,320))}>SWAG!</text>
 </Svg>
}

export function predictiveArt(){return salesPrint(null)}
const prints={'01':calmPrint,'02':kingPrint,'03':stressPrint,'04':salesPrint,
 '05':jcashPrint,'06':sentientPrint,'07':pasaPrint,'08':sintaPrint,
 '09':metaPrint,'10':constrPrint,'11':arcadePrint}
export function workArt(id,frame){
 const print=prints[id]
 return print?print(frame):null
}
