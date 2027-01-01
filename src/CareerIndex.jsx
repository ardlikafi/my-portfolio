import {useState} from 'react'
import {FiChevronDown} from 'react-icons/fi'
import {t} from './language'

const entries = [
  ['Beasiswa Pemula Pijak 2027', t('Facilitator','Fasilitator'), t('Late 2026 – Jan 2027','Akhir 2026 – Jan 2027'), 'pijak.svg',
    t('Study Group 2 · 10 Dec 2026','Study Group 2 · 10 Des 2026'),
    t('I support mentees as they work through lessons and assignments. On 10 December 2026, I moderated Pijak Study Group 2. Mentees who completed all activities are awaiting the January 2027 announcement about the next stage.',
      'Saya mendampingi mentee selama proses belajar dan penyelesaian tugas. Pada 10 Desember 2026, saya memoderatori Study Group Pijak nomor 2. Mentee yang menyelesaikan seluruh rangkaian menunggu pengumuman tahap berikutnya pada Januari 2027.')],
  ['MM Galleri', t('Software Engineering Intern','Magang Software Engineering'), t('Feb–May 2026','Feb–Mei 2026'), 'mm.webp',
    t('On site · Sidoarjo','Di kantor · Sidoarjo'),
    t('I maintained features in the internal system that staff used for daily operations and helped resolve issues they ran into.',
      'Saya memelihara fitur pada sistem operasional internal dan membantu staf mengatasi kendala saat menggunakannya sehari-hari.')],
  ['Google Cloud Arcade', t('Facilitator','Fasilitator'), 'Jul–Sep 2025', 'google-cloud-arcade-facilitator.svg',
    t('Remote · Indonesia','Daring · Indonesia'),
    t('I guided learners through hands-on Google Cloud labs remotely and helped them troubleshoot exercises. I placed seventh on the facilitator leaderboard and returned in 2026, when I placed first.',
      'Saya memandu peserta saat praktik Google Cloud secara daring dan membantu mereka mengatasi kendala latihan. Saya menempati peringkat ketujuh di klasemen fasilitator sebelum kembali dan meraih peringkat pertama pada 2026.')],
  ['Universitas Negeri Surabaya', t('Digital Content & Web Support Volunteer','Relawan Konten Digital dan Web'),t('Feb–Oct 2024','Feb–Okt 2024'),'unesa.webp',
    t('Hybrid · Surabaya','Hibrida · Surabaya'),
    t('I managed digital content and adapted pages for two university sites, one for the study program and one for its academic journal.',
      'Saya mengelola konten digital dan menyesuaikan halaman di dua situs kampus untuk kebutuhan program studi dan penerbitan jurnal ilmiah.')],
  ['1st ICASVI', t('Moderator Assistant','Asisten Moderator'),t('Aug 2024','Agu 2024'),'icasvi.svg',
    t('On site · Surabaya','Di lokasi · Surabaya'),
    t('I helped moderators coordinate parallel sessions at the first ICASVI conference for participants attending in person and online.',
      'Saya membantu moderator mengatur jalannya sesi paralel pada konferensi ICASVI pertama bagi peserta luring dan daring.')],
  ['Asah led by Dicoding',t('Machine Learning Track','Jalur Machine Learning'),'2026','asah.webp',
    t('Coursework · Online','Pelatihan · Daring'),
    t('I completed the machine learning and deep learning courses through Asah, studying how models learn from data and how to evaluate them.',
      'Saya menyelesaikan kelas machine learning dan deep learning dalam program Asah, termasuk materi cara model belajar dari data dan evaluasi model.')]
]

export default function CareerIndex(){
  const [active,setActive] = useState(history.state?.view?.job ?? null)
  const outcomes = [t('In progress','Berlangsung'),null,t('Ranked 7th','Peringkat ke-7'),null,null,t('Completed','Selesai')]
  return <div className="careerIndex">
    {entries.map(([org,role,date,logo,place,description],i)=>{
      const expanded = active===i
      return <div className="careerRow" key={org}>
        {i===5 && <>
          <h3 className="credentials">{t('Certification & training','Sertifikasi dan pelatihan')}</h3>
          <div className="certificate">
            <span className="archiveMark"><img src="/organizations/aws.webp" width="60" height="60" alt="" loading="lazy"/></span>
            <span className="careerOrg">AWS Certified AI Practitioner</span>
            <span className="jobDate">2026</span>
          </div>
        </>}
        <button className="jobToggle" type="button" id={'job-'+i} aria-expanded={expanded}
          aria-controls={'detail-'+i} onClick={()=>setActive(expanded ? null : i)}>
          <span className="archiveMark" aria-hidden="true">{logo.includes('.')?<img src={'/organizations/'+logo} width="60" height="60" alt="" loading="lazy"/>:logo}</span>
          <span className="careerOrg">{org}</span>
          <span className="careerRole">{role}{outcomes[i]&&<strong>{outcomes[i]}</strong>}</span>
          <span className="jobDate">{date}</span><i aria-hidden="true"><FiChevronDown/></i>
        </button>
        <div id={'detail-'+i} role="region" aria-labelledby={'job-'+i} aria-hidden={!expanded} className="jobPanel">
          <div><div className="jobContent">
            <div className="jobLocation"><small>{place}</small></div>
            <p>{description}</p>
          </div></div>
        </div>
      </div>
    })}
  </div>
}
