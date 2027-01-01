import {SiGreensock} from 'react-icons/si'
import {FiPlay} from 'react-icons/fi'
import { SiNodedotjs,SiSqlite,SiWhatsapp,SiGooglechrome,SiNextdotjs,SiTypescript,SiReact,SiSupabase,SiFlutter,SiDart,SiPython,SiScikitlearn,SiFirebase,SiHtml5,SiCss,SiJavascript,SiStreamlit,SiPandas,SiLaravel,SiVercel } from 'react-icons/si'
import { TbClock,TbBrandFramerMotion,TbBrandOpenai,TbBinaryTree2,TbChartHistogram,TbHierarchy,TbCode } from 'react-icons/tb'
import { FcGoogle } from 'react-icons/fc'

const marks={Remotion:[FiPlay,'#127ce6'],GSAP:[SiGreensock,'#357811'],
 'Node.js':[SiNodedotjs,'#388230'],Baileys:[SiWhatsapp,'#008859'],SQLite:[SiSqlite,'#1162a0'],cron:[TbClock,'#7445a8'],
 'Next.js':[SiNextdotjs,'#121212'],TypeScript:[SiTypescript,'#2871c1'],
 'Framer Motion':[TbBrandFramerMotion,'#752dc8'],React:[SiReact,'#087ca2'],
 'Supabase Realtime':[SiSupabase,'#149d68'],Supabase:[SiSupabase,'#149d68'],
 Flutter:[SiFlutter,'#0086d8'],Dart:[SiDart,'#006fa6'],'MediaPipe Face Mesh':[FcGoogle],
 Python:[SiPython,'#336997'],'scikit-learn':[SiScikitlearn,'#e88515'],
 'Random Forest':[TbBinaryTree2,'#187856'],Firestore:[SiFirebase,'#ed6b05'],'Cloud Firestore':[SiFirebase,'#ed6b05'],'Laravel API':[SiLaravel,'#d32f2f'],'Vercel Serverless':[SiVercel,'#151514'],
 fl_chart:[TbChartHistogram,'#5746bf'],Firebase:[SiFirebase,'#ec6000'],Provider:[TbHierarchy,'#146bb1'],
 HTML:[SiHtml5,'#e44d26'],CSS:[SiCss,'#6332a9'],JavaScript:[SiJavascript,'#e8ae00'],
 Streamlit:[SiStreamlit,'#ec353a'],'Beautiful Soup':[TbCode,'#256b65'],pandas:[SiPandas,'#180d64'],
 'OpenAI API':[TbBrandOpenai,'#151514'],'GPT-4o mini':[TbBrandOpenai,'#108362'],
 'Chrome Manifest V3':[SiGooglechrome,"#2572d6"]
}
export function stackIcons(stack){
 return <span className="stackIcons" aria-label={stack} role="img">
  {stack.split(' · ').map(label=>{
    const [Mark,color]=marks[label]||[TbCode,'#45443f']
    return <Mark key={label} aria-hidden="true" color={color} title={label}/>
  })}
 </span>
}

export function stackLogos(stack){
 return <ul className="stackMarks" aria-label="Tech stack">
  {stack.split(' · ').map(label=>{
    const [Mark,color]=marks[label]||[TbCode,'#45443f']
    return <li key={label}><Mark aria-hidden="true" color={color}/>{label}</li>
  })}
 </ul>
}
