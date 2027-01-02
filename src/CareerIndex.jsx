import {useState} from 'react'
import {FiChevronDown} from 'react-icons/fi'
import {t} from './language'

const entries = [
  ['Beasiswa Pemula Pijak 2027', t('Facilitator','Fasilitator'), t('Late 2026 – Jan 2027','Akhir 2026 – Jan 2027'), 'pijak.svg',
    t('Study Group 2 · 10 Dec 2026','Study Group 2 · 10 Des 2026'),
    [
      t('Help participants work through lessons, interpret assignment instructions and plan around deadlines.','Mendampingi peserta memahami materi, membahas petunjuk tugas, dan menyusun jadwal pengerjaan.'),
      t('Track participation, answer questions and follow up with learners who fall behind.','Memantau keaktifan peserta, menjawab pertanyaan, dan menghubungi peserta yang tertinggal.'),
      t('Moderated Pijak Study Group 2 on 10 December 2026, guiding the discussion between the speaker and participants.','Memandu diskusi dan tanya jawab antara pemateri dan peserta pada Study Group 2 Pijak, 10 Desember 2026.'),
    ]],
  ['MM Galleri', t('Software Engineering Intern','Magang Pengembangan Perangkat Lunak'), t('Feb–May 2026','Feb–Mei 2026'), 'mm.webp',
    t('On site · Sidoarjo','Di kantor · Sidoarjo'),
    [
      t('Helped maintain the C++03 system that staff used for daily operations.','Membantu merawat sistem internal berbasis C++03 yang digunakan staf sehari-hari.'),
      t('Traced how staff used each workflow and followed the corresponding code paths before making changes.','Mempelajari alur kerja staf dan menelusuri bagian kode yang terkait sebelum melakukan perubahan.'),
      t('Investigated bugs with the engineering team and checked fixes against the tasks staff needed to complete.','Menelusuri penyebab bug bersama tim teknis dan menguji perbaikan berdasarkan pekerjaan rutin staf.'),
    ]],
  ['Google Skills Arcade 2026', t('Facilitator','Fasilitator'), t('Jul–Sep 2026','Jul–Sep 2026'), 'google-cloud-arcade-facilitator.svg',
    t('Remote · Indonesia','Daring · Indonesia'),
    [
      t('Started outreach before registration opened and helped participants activate their GEAR and Google Skills accounts.','Mengenalkan program sebelum pendaftaran dibuka dan membantu peserta mengaktifkan akun GEAR serta Google Skills.'),
      t('Managed more than a dozen WhatsApp groups and built a guide to answer recurring questions about labs, points and rewards.','Mengelola lebih dari 12 grup WhatsApp dan membuat situs panduan untuk menjawab pertanyaan yang sering muncul seputar lab, poin, dan hadiah.'),
      t('The program drew over 5,400 registrations. Our community channel had more than 10,000 members.','Program ini menarik lebih dari 5.400 pendaftar. Kanal komunitas kami memiliki lebih dari 10.000 anggota.'),
      t('Ranked first among facilitators. Participants earned 20,776 skill badges in total, and 480 met the verified target of at least five badges each.','Meraih peringkat pertama di antara para fasilitator. Peserta memperoleh total 20.776 skill badge. Sebanyak 480 peserta terverifikasi meraih sedikitnya lima badge per orang.'),
    ]],
  ['Pondok Pesantren Putri KH. Ahmad Basthomi', t('Full-Stack Web Developer · Community Service','Full-Stack Web Developer · Pengabdian Masyarakat'), t('Feb–Oct 2025','Feb–Okt 2025'), 'unesa.webp',
    t('UNESA community service · Nganjuk','Pengabdian masyarakat UNESA · Nganjuk'),
    [
      t('Joined a faculty-led community project at UNESA to move admissions online for a boarding school in Loceret, Nganjuk.','Bergabung dalam tim pengabdian masyarakat Fakultas Vokasi UNESA yang dipimpin dosen untuk membantu pesantren di Loceret, Nganjuk, membuka pendaftaran santri secara daring.'),
      t('Shared frontend and backend development in Laravel with one teammate.','Bergantian menangani frontend dan backend Laravel bersama satu rekan tim.'),
      t('Built forms so applicants and guardians could register and upload documents from outside the area.','Membuat formulir agar calon santri dan wali dari luar daerah bisa mendaftar dan mengunggah berkas dari rumah.'),
      t('Gave staff a way to validate submissions and track each application in one place, replacing manual records.','Menyediakan fitur bagi staf untuk memeriksa berkas dan memantau status setiap pendaftar sebagai pengganti pencatatan manual.'),
      t('pesantrenputrikhbasthomi.com','pesantrenputrikhbasthomi.com'),
    ]],
  ['Basaraga Gym · UNESA Science Center', t('Backend Laravel Developer','Pengembang Backend Laravel'), '2025', 'unesa.webp',
    t('Laravel API · Flutter mobile app','API Laravel · Aplikasi seluler Flutter'),
    [
      t('Built Laravel APIs for coach profiles, training programs and individual exercises.','Membuat API Laravel untuk profil pelatih, program latihan, dan rincian setiap gerakan.'),
      t('Connected the Flutter app to the same data that administrators manage through the Laravel dashboard.','Menghubungkan aplikasi Flutter dengan data yang dikelola admin melalui dasbor Laravel.'),
      t('Tracked backend tasks on the team’s Trello board.','Mencatat perkembangan pekerjaan backend di Trello bersama tim.'),
    ]],
  ['Google Cloud Arcade 2025', t('Facilitator','Fasilitator'), 'Jul–Sep 2025', 'google-cloud-arcade-facilitator.svg',
    t('Remote · Indonesia','Daring · Indonesia'),
    [
      t('Returned as a first-time facilitator after taking part as a learner. Ranked seventh on the facilitator leaderboard.','Setelah mengikuti program sebagai peserta, saya kembali sebagai fasilitator dan meraih peringkat ketujuh pada kesempatan pertama.'),
      t('Explained badge requirements and helped participants troubleshoot Google Cloud labs remotely.','Menjelaskan syarat perolehan badge dan membantu peserta mengatasi kendala saat mengerjakan lab Google Cloud secara daring.'),
      t('Recurring questions from this season helped me decide what to cover in the guide I built in 2026.','Pertanyaan yang sering muncul selama periode ini menjadi dasar panduan yang saya buat pada 2026.'),
    ]],
  ['Universitas Negeri Surabaya', t('Digital Content & Web Support Volunteer','Relawan Konten Digital dan Web'),t('Feb–Oct 2024','Feb–Okt 2024'),'unesa.webp',
    t('Hybrid · Surabaya','Daring dan luring · Surabaya'),
    [
      t('Published articles and announcements on the website for UNESA’s D4 Informatics Management program.','Memperbarui dan menerbitkan artikel serta pengumuman di situs Prodi D4 Manajemen Informatika UNESA.'),
      t('Maintained the layout of Jurnal Manajemen Informatika in Open Journal Systems (OJS).','Menata dan merawat tampilan Jurnal Manajemen Informatika di Open Journal Systems (OJS).'),
      t('Worked with faculty administrators to check that readers could access articles and announcements on both sites.','Bersama pengelola fakultas, memeriksa tampilan dan akses pembaca ke publikasi di kedua situs.'),
    ]],
  ['1st ICASVI', t('Moderator Assistant','Asisten Moderator'),t('Aug 2024','Agu 2024'),'icasvi.svg',
    t('On site · Surabaya','Di lokasi · Surabaya'),
    [
      t('Assisted session chairs and faculty reviewers during hybrid research presentations at the first International Conference on Aligning Sustainability with Vocational Innovations.','Mendampingi ketua sesi dan penelaah dalam sesi paralel pada International Conference on Aligning Sustainability with Vocational Innovations pertama.'),
      t('Kept presentations on schedule and recorded scores and key points during the Q&A.','Mengatur waktu presentasi serta mencatat nilai dan poin penting selama sesi tanya jawab.'),
      t('Coordinated speakers in the room and played recorded presentations for remote participants.','Mengoordinasikan pemateri di lokasi dan memutar rekaman presentasi untuk peserta daring.'),
    ]],
  ['Asah led by Dicoding',t('Machine Learning Track','Jalur Machine Learning'),t('Aug 2025 – Jan 2026','Agu 2025 – Jan 2026'),'asah.webp',
    t('Coursework · Online','Pelatihan · Daring'),
    [
      t('Completed 924 hours of training with Dicoding and Accenture, including Python, AI, deep learning, ML systems and professional skills.','Menuntaskan pelatihan 924 jam bersama Dicoding dan Accenture yang mencakup Python, dasar AI, deep learning, pengembangan sistem machine learning, dan keterampilan profesional.'),
      t('Earned an A in every component, averaged 90.58 and attended every required session.','Meraih nilai A di setiap komponen dengan rata-rata 90,58 dan mengikuti seluruh sesi wajib.'),
      t('Worked as the machine learning engineer on team A25-CS083 for a 250-hour banking project that scored 94.','Bertugas sebagai machine learning engineer di tim A25-CS083. Proyek akhir selama 250 jam di bidang perbankan ini mendapat nilai 94.'),
      t('Excluded call duration from the model because it is unknown when sales teams rank prospects. Evaluated the model using ROC AUC.','Mengeluarkan durasi telepon dari data pelatihan karena tim penjualan harus menentukan prioritas sebelum menelepon. Saya mengevaluasi model dengan ROC AUC.'),
    ]],
  ['IDCamp 2023',t('Machine Learning Developer · Intermediate','Machine Learning Developer · Menengah'),'2023–2024','idcamp.svg',
    t('Indosat Ooredoo Hutchison · Dicoding','Indosat Ooredoo Hutchison · Dicoding'),
    [
      t('Completed the intermediate Machine Learning Developer track on schedule through the Indosat Ooredoo Hutchison scholarship with Dicoding.','Menuntaskan kelas Machine Learning Developer tingkat menengah tepat waktu melalui beasiswa Indosat Ooredoo Hutchison bersama Dicoding.'),
      t('Received my certificate in March 2024. I later applied the data preparation, training and evaluation skills to a banking project at Asah.','Menerima sertifikat pada Maret 2024. Teknik menyiapkan data, melatih model, dan mengevaluasi hasilnya kemudian saya gunakan dalam proyek perbankan di Asah.'),
    ]],
  ['IDCamp 2024 · Cisco Networking Academy',t('Cybersecurity Essentials · Intermediate','Cybersecurity Essentials · Menengah'),'2024','cisco.svg',
    t('Selected among the top 120 candidates','Terpilih di antara 120 kandidat terbaik'),
    [
      t('Selected from hundreds of applicants for intermediate Cybersecurity Essentials training for prospective facilitators.','Terpilih dari ratusan pendaftar untuk mengikuti pelatihan Cybersecurity Essentials tingkat menengah bagi calon fasilitator.'),
      t('Studied network fundamentals, device configuration and security through Cisco Networking Academy.','Mempelajari dasar jaringan, konfigurasi perangkat, dan keamanan siber di Cisco Networking Academy.'),
      t('Continued along the Junior Cybersecurity Analyst learning path and earned verified Cisco badges.','Melanjutkan pelatihan di jalur Junior Cybersecurity Analyst dan memperoleh badge resmi Cisco.'),
    ]],
  ['Microsoft Learn',t('Verified learning profile','Profil Microsoft Learn'),'2024–2026','microsoft.svg',
    t('133 badges · 32 trophies · Level 11','133 badge · 32 trofi · Level 11'),
    [
      t('Studied cloud computing, AI, data and software development through self-paced modules.','Mempelajari komputasi awan, AI, pengolahan data, dan pengembangan perangkat lunak secara mandiri melalui modul Microsoft Learn.'),
      t('learn.microsoft.com/en-gb/users/ARDLIKAFIMUROBBY-4441','learn.microsoft.com/en-gb/users/ARDLIKAFIMUROBBY-4441'),
    ]],
  ['Google Skills',t('Google Cloud learning profile','Profil pembelajaran Google Cloud'),'2025–2026','google-cloud.svg',
    t('91 badges · 7,127 points · Gold League','91 badge · 7.127 poin · Gold League'),
    [
      t('Practiced configuring Google Cloud infrastructure, networking and security.','Berlatih menyiapkan infrastruktur, jaringan, dan keamanan di Google Cloud.'),
      t('Explored data analysis with BigQuery, document processing with Document AI, Gemini and multimodal vector search.','Mempelajari analisis data dengan BigQuery, pengolahan dokumen dengan Document AI, penggunaan Gemini, serta pencarian vektor multimodal.'),
      t('Worked through labs on web development, Cloud Run, Firebase, App Engine, CI/CD and Kubernetes.','Mengerjakan lab pengembangan web, Cloud Run, Firebase, App Engine, CI/CD, dan Kubernetes.'),
      t('skills.google/public_profiles/2d78ccef-3ccc-4cc6-aa0f-77c14c883bc0','skills.google/public_profiles/2d78ccef-3ccc-4cc6-aa0f-77c14c883bc0'),
      t('credly.com/users/ardli-kafi-murobby','credly.com/users/ardli-kafi-murobby'),
    ]],
]

const sources = {
  'pesantrenputrikhbasthomi.com': t('Admissions website','Situs pendaftaran santri'),
  'learn.microsoft.com': t('Microsoft Learn profile','Profil Microsoft Learn'),
  'skills.google': t('Google Skills profile','Profil Google Skills'),
  'credly.com': t('AWS, Google Cloud and Cisco credentials','Sertifikat AWS, Google Cloud, dan Cisco')
}

export default function CareerIndex(){
  const [active,setActive] = useState(history.state?.view?.job ?? null)
  const outcomes = [t('In progress','Berlangsung'),null,t('Ranked 1st','Peringkat ke-1'),null,null,t('Ranked 7th','Peringkat ke-7'),null,null,t('Graduated','Lulus'),t('Completed','Selesai'),t('Top 120','120 terbaik'),null,null]
  return <div className="careerIndex">
    {entries.map(([org,role,date,logo,place,description],i)=>{
      const expanded = active===i
      return <div className="careerRow" key={org}>
        {i===entries.length-5 && <>
          <h3 className="credentials">{t('Certification & training','Sertifikasi dan pelatihan')}</h3>
          <div className="certificate">
            <span className="archiveMark"><img src="/organizations/aws.webp" width="60" height="60" alt="" loading="lazy"/></span>
            <span className="careerOrg">AWS Certified AI Practitioner <a href="https://www.credly.com/users/ardli-kafi-murobby" target="_blank" rel="noreferrer" style={{color:"#b42318",fontSize:".55em",textDecoration:"underline",textUnderlineOffset:3}}>{t("View credential","Lihat kredensial")}</a></span>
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
            <ul className="careerPoints">
              {description.map(point=>{
                const label=sources[point.split('/')[0]]
                return <li key={point}>{label
                  ? <a href={'https://'+point} tabIndex={expanded?0:-1} target="_blank" rel="noreferrer">{label}</a>
                  : point}</li>
              })}
            </ul>
          </div></div>
        </div>
      </div>
    })}
  </div>
}
