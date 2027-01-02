const github='https://github.com/ardlikafi/'
const english=[
 ['Calm Trading','Client website',"A stock trading community website with live prices and mentoring sign-ups.",
  "I built a market feed that refreshes separately from the program section.",
  'Next.js · TypeScript · Framer Motion','https://web-masjo.vercel.app/'],
 ['King Ardli Room','Personal workspace',"My workspace for saving opportunities, taking notes and planning follow-ups.",
  "I put opportunities, notes and a daily planner together and used Supabase Realtime to sync changes.",
  'React · TypeScript · Supabase Realtime','https://self-management-website.vercel.app/'],
 ['StressSight','Research app',"My thesis project uses a phone camera to study the relationship between pulse, blinking and stress.",
  "I estimated pulse from changes in forehead color using rPPG CHROM and measured blinks using Eye Aspect Ratio. The demo uses a MediaPipe face model and simulated readings.",
  'Flutter · Dart · MediaPipe Face Mesh'],
 ['Predictive SalesLead','ML capstone',"A model that helps bank sales teams decide which prospects to call first.",
  "I excluded call duration to prevent data leakage and trained a Random Forest model. My team integrated it into the sales portal.",
  'Python · scikit-learn · Random Forest','https://github.com/Yogapmana/SalesLead','View team repository'],
 ['J-Cash','Personal finance',"A Flutter app that tracks expenses and shows where the money goes.",
  "I connected transaction records to Firestore and built charts that users can filter by their own categories.",
  'Flutter · Cloud Firestore · Provider · fl_chart',github+'J-cash'],
 ['Sentient Chess','Chess community',"Video lessons and community events for a community of chess players.",
  "I integrated a video player with the course library and connected it to community articles, events, profiles and saved shop items.",
  'Flutter · Laravel API · Firebase · Provider',github+'Sentient-Apps-New'],
 ['PASA','Jobs & services',"A job and services directory with filters for location and pay.",
  "I added separate filters for city and salary and linked job listings to company profiles and professional services.",
  'HTML · CSS · JavaScript',github+'PASA'],
 ['SINTA Journal Scraper','Journal research',"A Python tool that brings journal topics, publication fees and editor contacts into one table.",
  "I used Beautiful Soup to collect listings, pandas to organize them and Streamlit to display the results.",
  'Python · Streamlit · Beautiful Soup · pandas',github+'Sinta-Journal-Scrapper'],
 ['Metadata Extension','Browser extension',"A Chrome extension that uses the OpenAI API to fill in metadata on four microstock platforms.",
  "I used the OpenAI API to generate metadata and mapped it to Shutterstock, Adobe Stock Contributor, Pond5 and 123RF, including Adobe categories and Pond5 descriptions.",
  'JavaScript · OpenAI API · GPT-4o mini · Chrome Manifest V3'],
 ['ConstrAAReports','Field reporting',"A mobile site diary for recording crews, materials, safety checks and photos.",
  "I built a daily log in Flutter and web pages for email verification and password resets.",
  'Flutter · Dart · Supabase · Next.js'],
 ['Web Arcade Fasil','Facilitator portal',"A guide I built for Google Cloud Arcade participants who needed help with labs, points and rewards.",
  "I wrote lab tutorials and collected program rules, past rewards and common questions for Google Cloud Arcade × Dicoding.",
  'HTML · CSS · JavaScript · Vercel Serverless','https://web-arcade-fasil-ardli.vercel.app/']
].map(([title,meta,value,detail,stack,url,linkLabel],index)=>({
 n:String(index+1).padStart(2,'0'),title,meta,value,detail,stack,url,
 linkLabel:linkLabel||(url?.includes('github.com')?'View repository':'Visit live website')
}))

// Each entry pairs the constraint with a result people can inspect in the demo.
const cases=[
 ['calm-trading','How could visitors follow prices without losing their place in the program guide?','Prices refresh every minute. The page stays put, including the sign-up link.',
 'Website klien','Situs komunitas saham dengan harga terkini dan pendaftaran mentoring.','Pengunjung ingin memantau harga saham sambil membaca informasi mentoring.','Saya memisahkan proses pembaruan harga dari bagian yang memuat informasi program.','Harga saham diperbarui setiap menit. Pengunjung tetap bisa membaca dan mendaftar tanpa memuat ulang halaman.'],
 ['king-ardli-room','I often saved a job listing and forgot to come back to it.','I can pick up on my phone where I left off on my laptop, without refreshing the page.',
 'Ruang kerja pribadi','Tempat saya menyimpan lowongan, mencatat persyaratan, dan menjadwalkan lamaran.','Saya sering menyimpan lowongan lalu lupa mengeceknya lagi.','Saya menyatukan daftar peluang, catatan, dan agenda harian. Supabase Realtime menyinkronkan perubahan antarperangkat.','Catatan yang saya ubah di laptop langsung muncul di ponsel tanpa perlu memuat ulang halaman.'],
 ['stresssight','Could I estimate stress and readiness from a single video without a wearable sensor?','A 3 × 3 matrix shows which of nine signal combinations produced the two scores. Both are experimental and have no clinical interpretation.',
 'Aplikasi riset','Untuk skripsi, saya meneliti cara memperkirakan stres dari denyut nadi dan kedipan mata melalui kamera ponsel.','Bisakah saya memperkirakan tingkat stres dan kesiapan dari satu rekaman wajah tanpa sensor tambahan?','Saya memakai rPPG CHROM untuk memperkirakan denyut nadi dari perubahan warna kulit di dahi dan Eye Aspect Ratio untuk mendeteksi kedipan. Demo ini menggunakan model wajah MediaPipe dan data simulasi.','Matriks 3 × 3 menunjukkan kombinasi sinyal yang menghasilkan skor stres dan kesiapan. Kedua skor ini hanya untuk penelitian dan tidak dapat digunakan untuk diagnosis.'],
 ['predictive-saleslead','Call duration was in the training data, but the team needed a ranking before making any calls.','The model achieved a ROC AUC of 0.7817 using only information available before a call.',
 'Proyek tim machine learning','Model untuk membantu tim penjualan bank menentukan calon nasabah yang perlu dihubungi lebih dahulu.','Data pelatihan memuat durasi telepon, padahal tim perlu menyusun daftar prioritas sebelum menelepon.','Saya mengeluarkan durasi telepon dari data pelatihan agar model tidak memakai informasi yang baru tersedia setelah panggilan. Tim kami mengintegrasikan model Random Forest yang saya latih ke portal penjualan.','Model mencapai ROC AUC 0,7817 hanya dengan data yang tersedia sebelum panggilan.'],
 ['j-cash','A balance tells you how much is left. Which purchases account for the difference?','Each purchase updates the balance and chart together. Users can trace a category total back to individual transactions.',
 'Keuangan pribadi','Aplikasi Flutter untuk mencatat pengeluaran dan melihat pola belanja per kategori.','Saldo menunjukkan sisa uang. Transaksi mana yang paling banyak mengurangi saldo itu?','Saya menyimpan transaksi di Firestore dan membuat grafik yang bisa disaring berdasarkan kategori pilihan pengguna.','Setiap pengeluaran langsung memperbarui saldo dan grafik. Pengguna bisa melihat transaksi apa saja yang masuk ke setiap kategori.'],
 ['sentient-chess','Players needed a place to find both lessons and opportunities to play with others.','Players can go straight from a lesson to the events calendar in the same app.',
 'Komunitas catur','Aplikasi komunitas catur untuk mengikuti kelas video dan mencari acara.','Pemain ingin belajar sekaligus mencari kesempatan bermain bersama anggota komunitas.','Saya memasang pemutar video di halaman kelas serta menghubungkan kelas dengan artikel, agenda komunitas, profil, dan daftar produk favorit.','Setelah menonton kelas, pemain bisa langsung melihat jadwal acara di aplikasi yang sama.'],
 ['pasa','A job title alone rarely tells applicants whether the commute or salary will work for them.','Applicants can shortlist roles before reading each company profile.',
 'Lowongan dan jasa','Direktori lowongan dan jasa dengan filter kota serta kisaran gaji.','Dari judul lowongan saja, pelamar belum bisa menilai apakah lokasi dan gajinya cocok.','Saya membuat filter kota dan gaji yang bisa dipakai secara terpisah serta menautkan lowongan ke profil perusahaan dan layanan profesional.','Pelamar bisa memilih lowongan yang sesuai sebelum mempelajari profil perusahaannya.'],
 ['sinta-journal-scraper','Comparing journals meant opening each listing and copying details by hand.','Researchers can review the shortlist and draft a question for an editor in the same tool.',
 'Pencarian jurnal','Alat berbasis Python untuk membandingkan topik jurnal, biaya publikasi, dan kontak editor.','Untuk membandingkan jurnal, peneliti perlu membuka setiap halaman dan mencatat informasinya satu per satu.','Saya mengumpulkan data dengan Beautiful Soup, merapikannya dengan pandas, lalu menampilkan tabel perbandingan di Streamlit.','Peneliti bisa memilih jurnal dan menyiapkan draf email untuk editor langsung dari tabel tersebut.'],
 ['metadata-extension','The same image needs different fields on each contributor form.','Contributors can fill multiple forms in one batch and stop at any time to check an entry.',
 'Ekstensi Chrome','Ekstensi Chrome yang memakai API OpenAI untuk mengisi metadata di empat platform microstock.','Saat mengunggah foto yang sama ke beberapa platform, kontributor harus menyesuaikan isian di setiap formulir.','Saya memakai API OpenAI untuk membuat metadata lalu menyesuaikannya dengan formulir Shutterstock, Adobe Stock Contributor, Pond5, dan 123RF, termasuk kategori di Adobe dan deskripsi di Pond5.','Kontributor bisa mengisi beberapa formulir sekaligus dan menghentikan proses kapan saja untuk memeriksa hasilnya.'],
 ['constraareports','Supervisors had to match site photos with crew and material records for the same day.','At handover, the team can review the day’s photos, crew, materials and safety checks in a single report.',
 'Laporan proyek konstruksi','Aplikasi laporan harian proyek untuk mencatat pekerja, material, pemeriksaan keselamatan, dan foto lapangan.','Pengawas perlu mencocokkan foto lapangan dengan catatan pekerja dan material pada hari yang sama.','Saya membuat fitur pencatatan harian di Flutter serta halaman web untuk verifikasi email dan pengaturan ulang kata sandi.','Saat serah terima, tim bisa memeriksa foto, jumlah pekerja, material, dan catatan keselamatan dalam satu laporan.'],
 ['web-arcade-fasil','Learners kept asking how to start a lab and how points counted toward rewards.','Participants can look up a step or check a rule without waiting for a facilitator to reply.',
 'Panduan peserta','Panduan lab, poin, dan hadiah yang saya buat selama menjadi fasilitator Google Cloud Arcade.','Peserta sering bertanya dari mana harus memulai lab dan bagaimana poin dihitung untuk mendapatkan hadiah.','Saya menyusun panduan langkah demi langkah, aturan Google Cloud Arcade × Dicoding, daftar hadiah periode sebelumnya, dan jawaban atas pertanyaan peserta.','Peserta bisa mengecek langkah berikutnya atau membaca aturan program tanpa menunggu balasan fasilitator.']
]
export function catalog(id){
 return english.map((p,i)=>{
  const [slug,challenge,result,meta,value,problem,decision,outcome]=cases[i]
  const linkLabel=({4:'Repositori tim'})[Number(p.n)] || (p.url?.includes('github.com')?'Lihat kode':'Kunjungi situs')
  return {...p,slug,challenge,result,path:(id?'/id':'')+'/work/'+slug,
    ...(id?{challenge:problem,meta,value,detail:decision,result:outcome,linkLabel}:{})}
 })
}
