import {useState} from 'react'
import {FiCode,FiBookOpen,FiMic,FiChevronDown,FiLayers} from 'react-icons/fi'
import {FaAws} from 'react-icons/fa'
import {SiGooglecloud} from 'react-icons/si'
import {t} from './language'

const entries = [
  ['MM Galleri', t('Software Engineering Intern','Magang Software Engineering'), t('Feb–May 2026','Feb–Mei 2026'), FiCode,
    t('On site · Sidoarjo','Di kantor · Sidoarjo'),
    t('I maintained features in the internal system that staff used for daily operations and helped resolve issues they ran into.',
      'Saya memelihara fitur pada sistem operasional internal dan membantu staf mengatasi kendala saat menggunakannya sehari-hari.')],
  ['Google Cloud Arcade', t('Facilitator','Fasilitator'), 'Jul–Sep 2025', SiGooglecloud,
    t('Remote · Indonesia','Daring · Indonesia'),
    t('I guided learners through hands-on Google Cloud labs remotely and helped them troubleshoot exercises. I returned to facilitate the 2026 program.',
      'Saya memandu peserta saat praktik Google Cloud secara daring dan membantu mereka mengatasi kendala latihan. Pada 2026, saya kembali menjadi fasilitator.')],
  ['UNESA', t('Digital Content & Web Volunteer','Relawan Konten Digital dan Web'),t('Feb–Oct 2024','Feb–Okt 2024'),FiBookOpen,
    t('Hybrid · Surabaya','Hibrida · Surabaya'),
    t('I managed digital content and adapted pages for two university sites, one for the study program and one for its academic journal.',
      'Saya mengelola konten digital dan menyesuaikan halaman di dua situs kampus untuk kebutuhan program studi dan penerbitan jurnal ilmiah.')],
  ['ICASVI', t('Moderator Assistant','Asisten Moderator'),t('Aug 2024','Agu 2024'),FiMic,
    t('Conference · Surabaya','Konferensi · Surabaya'),
    t('I helped moderators coordinate parallel sessions at the first ICASVI conference for participants attending in person and online.',
      'Saya membantu moderator mengatur jalannya sesi paralel pada konferensi ICASVI pertama bagi peserta luring dan daring.')],
  ['Amazon Web Services','AWS Certified AI Practitioner','Nov 2026',FaAws,
    t('Certification','Sertifikasi'),
    t('I earned the AWS Certified AI Practitioner credential, covering machine learning, generative AI, AWS services and responsible AI practices.',
      'Saya meraih sertifikasi AWS Certified AI Practitioner yang mencakup machine learning, AI generatif, layanan AWS, dan penggunaan AI yang bertanggung jawab.')],
  ['Asah led by Dicoding',t('Machine Learning Track','Jalur Machine Learning'),'2026',FiLayers,
    t('Coursework · Online','Pelatihan · Daring'),
    t('I completed the machine learning and deep learning courses through Asah, studying how models learn from data and how to evaluate them.',
      'Saya menyelesaikan kelas machine learning dan deep learning dalam program Asah, termasuk materi cara model belajar dari data dan evaluasi model.')]
]

export default function CareerIndex(){
  const [active,setActive] = useState(null)
  return <div className="careerIndex">
    {entries.map(([org,role,date,Icon,place,description],i)=>{
      const expanded = active===i
      return <div className="careerRow" key={org}>
        {i===4 && <h3 className="credentials">{t('Certification & training','Sertifikasi dan pelatihan')}</h3>}
        <button className="jobToggle" type="button" id={'job-'+i} aria-expanded={expanded}
          aria-controls={'detail-'+i} onClick={()=>setActive(expanded ? null : i)}>
          <time>{date}</time><span className="careerOrg">{org}</span>
          <span className="careerRole">{role}</span><i aria-hidden="true"><FiChevronDown/></i>
        </button>
        <div id={'detail-'+i} role="region" aria-labelledby={'job-'+i} aria-hidden={!expanded} className="jobPanel">
          <div><div className="jobContent">
            <div className="jobLocation"><Icon aria-hidden="true"/><small>{place}</small></div>
            <p>{description}</p>
          </div></div>
        </div>
      </div>
    })}
  </div>
}
