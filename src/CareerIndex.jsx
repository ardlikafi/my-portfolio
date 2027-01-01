import {useState} from 'react'
import {FiChevronDown} from 'react-icons/fi'
import {t} from './language'

const entries = [
  ['Beasiswa Pemula Pijak 2027', t('Facilitator','Fasilitator'), t('Late 2026 – Jan 2027','Akhir 2026 – Jan 2027'), 'pijak.svg',
    t('Study Group 2 · 10 Dec 2026','Study Group 2 · 10 Des 2026'),
    t('I facilitate mentees in the Pijak beginner scholarship program, helping them understand lesson material, follow program instructions and complete assignments on schedule. I also monitor participation, respond to questions and encourage mentees who fall behind so they can finish the full learning sequence. On 10 December 2026, I moderated Pijak Study Group 2 and guided the discussion between the speaker and participants. Mentees who completed all activities are now awaiting the January 2027 announcement about the next stage.',
      'Saya mendampingi mentee dalam program Beasiswa Pemula Pijak, membantu mereka memahami materi, mengikuti arahan program, dan menyelesaikan tugas sesuai jadwal. Saya juga memantau partisipasi, menjawab pertanyaan, serta menyemangati mentee yang tertinggal agar dapat menuntaskan seluruh rangkaian pembelajaran. Pada 10 Desember 2026, saya memoderatori Study Group Pijak nomor 2 dan memandu diskusi antara narasumber dan peserta. Mentee yang menyelesaikan seluruh rangkaian kini menunggu pengumuman tahap berikutnya pada Januari 2027.')],
  ['MM Galleri', t('Software Engineering Intern','Magang Software Engineering'), t('Feb–May 2026','Feb–Mei 2026'), 'mm.webp',
    t('On site · Sidoarjo','Di kantor · Sidoarjo'),
    t('I contributed to the maintenance and support of an internal operational system used in a corporate enterprise environment. I worked with legacy C++ code based on the C++03 standard, assisted with debugging and routine software maintenance, and verified system workflows against day-to-day operational needs. The role required me to understand existing business processes and a large established codebase before making changes, then collaborate with the technical team to resolve issues without disrupting daily operations.',
      'Saya berkontribusi dalam pemeliharaan dan dukungan sistem operasional internal di lingkungan perusahaan. Saya bekerja dengan kode C++ lama berbasis standar C++03, membantu debugging dan pemeliharaan rutin, serta memverifikasi alur sistem terhadap kebutuhan operasional harian. Peran ini menuntut saya memahami proses bisnis dan struktur kode lama yang sudah besar sebelum melakukan perubahan, lalu berkolaborasi dengan tim teknis untuk menyelesaikan kendala tanpa mengganggu operasional harian.')],
  ['Google Skills Arcade 2026', t('Facilitator','Fasilitator'), t('Jul–Sep 2026','Jul–Sep 2026'), 'google-cloud-arcade-facilitator.svg',
    t('Remote · Indonesia','Daring · Indonesia'),
    t('I facilitated Google Skills Arcade 2026 for around three months, starting participant outreach before official registration opened and preparing learners to activate their GEAR and Google Skills accounts. I managed more than a dozen WhatsApp groups, answered questions at high volume and built a self-service guide website so participants could find lab instructions and program information independently. The program onboarded more than 5,400 registrants, supported a community channel of over 10,000 members and recorded 20,776 skill-badge completions. I finished first on the facilitator leaderboard, with 480 participants verified as reaching the program target of at least five badges.',
      'Saya menjadi fasilitator Google Skills Arcade 2026 selama kurang lebih tiga bulan, memulai promosi sebelum pendaftaran resmi dibuka dan membantu peserta menyiapkan akun GEAR serta Google Skills. Saya mengelola belasan grup WhatsApp, menjawab pertanyaan dalam volume tinggi, dan membuat website panduan mandiri agar peserta dapat menemukan instruksi lab serta informasi program secara independen. Program ini menjangkau lebih dari 5.400 pendaftar, mendukung kanal komunitas berisi lebih dari 10.000 anggota, dan mencatat 20.776 penyelesaian skill badge peserta. Saya menempati peringkat pertama klasemen fasilitator, dengan 480 peserta terverifikasi mencapai target program minimal lima badge.')],
  ['Pondok Pesantren Putri KH. Ahmad Basthomi', t('Full-Stack Web Developer · Community Service','Full-Stack Web Developer · Pengabdian Masyarakat'), t('Feb–Oct 2025','Feb–Okt 2025'), 'unesa.webp',
    t('UNESA community service · Nganjuk','Pengabdian masyarakat UNESA · Nganjuk'),
    t('I joined a UNESA faculty community-service team led by lecturers to build a web-based admission system for Pondok Pesantren Putri KH. Ahmad Basthomi in Loceret, Nganjuk. I worked collaboratively with a teammate, taking turns across the Laravel frontend and backend rather than owning either layer alone. Together, we built the experience and supporting system logic for prospective students, guardians and administrative staff. The system supports structured online registration, digital document submission, data validation and registration monitoring, replacing a manual process that was slow and vulnerable to recording errors. The live system is available at pesantrenputrikhbasthomi.com and was designed to improve administrative efficiency, transparency and access for applicants outside the area.',
      'Saya bergabung dalam tim pengabdian masyarakat Fakultas Vokasi UNESA yang dipimpin dosen untuk membangun sistem pendaftaran santri baru berbasis web bagi Pondok Pesantren Putri KH. Ahmad Basthomi di Loceret, Nganjuk. Saya bekerja kolaboratif bersama seorang teman dengan bergantian menangani frontend dan backend Laravel, bukan mengerjakan salah satu lapisan sendirian. Bersama-sama, kami membangun pengalaman pengguna dan logika sistem pendukungnya untuk calon santri, wali santri, dan staf administrasi. Sistem ini mendukung pendaftaran daring yang terstruktur, pengunggahan dokumen digital, validasi data, dan pemantauan pendaftaran untuk menggantikan proses manual yang lambat serta rentan kesalahan pencatatan. Sistemnya dapat diakses di pesantrenputrikhbasthomi.com dan dirancang untuk meningkatkan efisiensi administrasi, transparansi, serta akses bagi pendaftar dari luar daerah.')],
  ['Basaraga Gym · UNESA Science Center', t('Backend Laravel Developer','Backend Developer Laravel'), '2025', 'unesa.webp',
    t('Laravel API · Flutter mobile app','API Laravel · Aplikasi seluler Flutter'),
    t('I developed Laravel backend features for Basaraga Gym, a fitness application connected to the UNESA Science Center environment. My work included master data and API functionality for coaches, exercise programs and exercise details, supporting both the Laravel dashboard and the Flutter mobile application. I structured the backend so mobile clients could consume consistent exercise and coaching data through APIs, while administrators could manage the underlying content from the dashboard. The work was tracked through Trello cards with Laravel labels and completed as part of the application development workflow.',
      'Saya mengembangkan fitur backend Laravel untuk Basaraga Gym, aplikasi kebugaran yang terhubung dengan lingkungan Science Center UNESA. Pekerjaan saya mencakup data master dan fungsi API untuk coach, program exercise, dan detail exercise, yang mendukung dashboard Laravel serta aplikasi seluler Flutter. Saya menyusun backend agar aplikasi mobile dapat mengambil data exercise dan coaching secara konsisten melalui API, sementara pengelola dapat mengatur kontennya dari dashboard. Pekerjaan ini dikelola melalui kartu Trello berlabel Laravel dan diselesaikan sebagai bagian dari alur pengembangan aplikasi.')],
  ['Google Cloud Arcade 2025', t('Facilitator','Fasilitator'), 'Jul–Sep 2025', 'google-cloud-arcade-facilitator.svg',
    t('Remote · Indonesia','Daring · Indonesia'),
    t('I guided learners through hands-on Google Cloud labs remotely, explained program requirements and helped participants troubleshoot exercises when they were blocked. I answered recurring questions, directed participants to the right resources and kept them moving toward badge and milestone targets. This was my first season as a facilitator after previously joining as a participant, and I finished seventh on the facilitator leaderboard. The experience shaped the more proactive community and self-service approach I used when I returned in 2026.',
      'Saya memandu peserta menyelesaikan praktik Google Cloud secara daring, menjelaskan ketentuan program, dan membantu mereka mengatasi kendala latihan. Saya menjawab pertanyaan yang berulang, mengarahkan peserta ke sumber yang tepat, dan menjaga progres mereka menuju target badge serta milestone. Ini adalah musim pertama saya sebagai fasilitator setelah sebelumnya mengikuti program sebagai peserta, dan saya menempati peringkat ketujuh klasemen fasilitator. Pengalaman tersebut membentuk pendekatan komunitas dan layanan mandiri yang lebih proaktif saat saya kembali pada 2026.')],
  ['Universitas Negeri Surabaya', t('Digital Content & Web Support Volunteer','Relawan Konten Digital dan Web'),t('Feb–Oct 2024','Feb–Okt 2024'),'unesa.webp',
    t('Hybrid · Surabaya','Hibrida · Surabaya'),
    t('I provided digital content management and web platform support for the D4 Informatics Management study program and its academic journal. I updated and published articles and announcements on the official study-program website, then customized and maintained the layout of Jurnal Manajemen Informatika using Open Journal Systems (OJS). I coordinated with faculty administrators to ensure academic publications and public information were displayed correctly, remained accessible and followed the needs of each platform.',
      'Saya mengelola konten digital dan mendukung platform web Program Studi D4 Manajemen Informatika beserta jurnal akademiknya. Saya memperbarui dan menerbitkan artikel serta pengumuman di website resmi program studi, lalu menyesuaikan dan memelihara tampilan Jurnal Manajemen Informatika menggunakan Open Journal Systems (OJS). Saya berkoordinasi dengan pengelola fakultas agar publikasi akademik dan informasi publik tampil dengan benar, mudah diakses, dan sesuai kebutuhan masing-masing platform.')],
  ['1st ICASVI', t('Moderator Assistant','Asisten Moderator'),t('Aug 2024','Agu 2024'),'icasvi.svg',
    t('On site · Surabaya','Di lokasi · Surabaya'),
    t('I served as a moderator assistant for hybrid parallel sessions at the first International Conference on Aligning Sustainability with Vocational Innovations. I assisted faculty reviewers and session chairs during participant research presentations, managed presentation timing as timekeeper, and recorded important notes and scores during question-and-answer sessions. I also helped operate the hybrid room, coordinate onsite presenters and manage presentation video playback for virtual participants so both audiences could follow the session smoothly.',
      'Saya menjadi asisten moderator pada sesi paralel hibrida International Conference on Aligning Sustainability with Vocational Innovations pertama. Saya membantu reviewer fakultas dan ketua sesi selama presentasi riset peserta, mengatur waktu presentasi sebagai timekeeper, serta mencatat poin penting dan nilai selama sesi tanya jawab. Saya juga membantu mengoperasikan ruang hibrida, mengoordinasikan presenter luring, dan mengelola pemutaran video presentasi bagi peserta virtual agar kedua audiens dapat mengikuti sesi dengan lancar.')],
  ['Asah led by Dicoding',t('Machine Learning Track','Jalur Machine Learning'),'2026','asah.webp',
    t('Coursework · Online','Pelatihan · Daring'),
    t('I completed machine learning and deep learning coursework through Asah led by Dicoding, covering how models learn from data, how training choices affect performance and how to evaluate results responsibly. The program strengthened the foundation behind my later machine-learning capstone work, including data preparation, model selection, leakage awareness and interpretation of evaluation metrics such as ROC AUC.',
      'Saya menyelesaikan pelatihan machine learning dan deep learning melalui Asah led by Dicoding, mencakup cara model belajar dari data, pengaruh pilihan pelatihan terhadap performa, dan cara mengevaluasi hasil secara bertanggung jawab. Program ini memperkuat fondasi untuk proyek capstone machine learning saya berikutnya, termasuk penyiapan data, pemilihan model, kesadaran terhadap kebocoran data, dan interpretasi metrik evaluasi seperti ROC AUC.')]
]

export default function CareerIndex(){
  const [active,setActive] = useState(history.state?.view?.job ?? null)
  const outcomes = [t('In progress','Berlangsung'),null,t('Ranked 1st','Peringkat ke-1'),null,null,t('Ranked 7th','Peringkat ke-7'),null,null,t('Completed','Selesai')]
  return <div className="careerIndex">
    {entries.map(([org,role,date,logo,place,description],i)=>{
      const expanded = active===i
      return <div className="careerRow" key={org}>
        {i===entries.length-1 && <>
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
