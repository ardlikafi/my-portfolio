const github='https://github.com/ardlikafi/'
const english=[
 ['Calm Trading','Client website',"Live market context with a direct path to mentorship.","Visitors can check the market and explore the community’s mentorship offer on the same page.",
  "I built an automatically refreshed market feed alongside the program details. Visitors can read at their own pace while prices update in place.",
  'Next.js · TypeScript · Framer Motion','https://web-masjo.vercel.app/'],
 ['King Ardli Room','Personal workspace',"Turn a saved opportunity into a scheduled next step.","A saved opportunity is only useful if I remember to act on it.",
  "I brought opportunities, notes and a daily planner into one workspace. With Supabase Realtime, edits appear across open sessions without a manual refresh.",
  'React · TypeScript · Supabase Realtime','https://self-management-website.vercel.app/'],
 ['StressSight','Mobile research',"Two signals from one camera, without a wearable.","My research prototype estimates stress and readiness from a single front-camera video.",
  "I combined pulse changes from rPPG CHROM with blink measurements from Eye Aspect Ratio. A 3 × 3 matrix shows how both signals inform the result. The portfolio demo uses a MediaPipe face model and simulated readings.",
  'Flutter · Dart · MediaPipe Face Mesh'],
 ['Predictive SalesLead','ML capstone',"Rank prospects using only data available before a call.","Our banking portal helps sales teams decide whom to call first.",
  "I trained the Random Forest model without call duration, a field known only after the conversation. This prevents data leakage and keeps the ranking usable before outreach. ROC AUC was 0.7817.",
  'Python · scikit-learn · Random Forest','https://github.com/Yogapmana/SalesLead','View team repository'],
 ['J-Cash','Personal finance',"See how a purchase changes the balance and spending trends.","One expense entry updates both the available balance and category totals.",
  "I connected the ledger to Firestore and built filtered charts around custom categories, so users can trace spending patterns back to individual transactions.",
  'Flutter · Cloud Firestore · Provider · fl_chart',github+'J-cash'],
 ['Sentient Chess','Chess community',"Watch lessons and discover community events in one app.","Chess players can move from browsing courses to watching video lessons without leaving the app.",
  "I integrated the course player with a community hub for articles and events. Members can also return to their profile and saved shop items.",
  'Flutter · Laravel API · Firebase · Provider',github+'Sentient-Apps-New'],
 ['PASA','Jobs & services',"Narrow job searches by location and pay.","Candidates can see which roles meet their constraints before looking into an employer.",
  "I separated the role search from location and salary filters. The same site connects vacancies with company profiles and professional services.",
  'HTML · CSS · JavaScript',github+'PASA'],
 ['SINTA Journal Scraper','Journal research',"Compare journals before preparing an outreach email.","Researchers can compare scope, publication fees and editorial contacts in one table.",
  "I automated the collection of journal information with Beautiful Soup and pandas. Researchers can check the results in Streamlit before preparing an email to the editor.",
  'Python · Streamlit · Beautiful Soup · pandas',github+'Sinta-Journal-Scrapper'],
 ['Metadata Extension','Browser extension',"Auto-fill stock submissions across four platforms.","I integrated the OpenAI API to turn images into metadata and fill contributor forms automatically.",
  "The Chrome extension adapts fields to Shutterstock, Adobe Stock Contributor, Pond5 and 123RF. It maps Adobe categories, handles Pond5 descriptions and supports batch processing with a stop control.",
  'JavaScript · OpenAI API · GPT-4o mini · Chrome Manifest V3'],
 ['ConstrAAReports','Field reporting',"Keep labor, materials and site photos in one daily record.","Site teams can review a day of work without piecing together separate notes and photos.",
  "I grouped crew details, materials, safety checks and photos in a mobile diary. I also built the web handoff for email verification and password resets.",
  'Flutter · Dart · Supabase · Next.js',github+'Redirect-Page-ConstrAAReport','View redirect code'],
 ['Web Arcade Fasil','Facilitator portal',"Connect lab instructions with points and rewards.","Participants can follow a lab, check how points work and explore rewards from past seasons.",
  "As a facilitator, I turned recurring questions into a self-service guide for the Google Cloud Arcade × Dicoding program. The site pairs tutorials with program rules and FAQs.",
  'HTML · CSS · JavaScript · Vercel Serverless','https://web-arcade-fasil-ardli.vercel.app/']
].map(([title,meta,value,body,detail,stack,url,linkLabel],index)=>({
 n:String(index+1).padStart(2,'0'),title,meta,value,body,detail,stack,url,
 linkLabel:linkLabel||(url?.includes('github.com')?'View repository':'Visit live website')
}))

// Each entry pairs the constraint with a result people can inspect in the demo.
const cases=[
 ['calm-trading','Market prices change faster than a visitor can read a program page.','The feed refreshes every minute without moving the reader away from the program or its sign-up link.',
 'Situs klien','Pantau pasar sambil menjelajahi program mentoring.','Harga saham berubah saat pengunjung masih membaca program mentoring.','Saya memisahkan pembaruan harga dari konten program agar posisi baca tetap terjaga.','Harga diperbarui tiap menit. Pengunjung tetap bisa membaca dan membuka pendaftaran tanpa memuat ulang halaman.'],
 ['king-ardli-room','I kept finding opportunities, then losing track of when to follow up.','I can record a lead, add context and schedule time to follow up, even when switching devices.',
 'Ruang kerja pribadi','Ubah peluang yang disimpan menjadi agenda nyata.','Saya sering menyimpan peluang lalu lupa kapan harus menindaklanjutinya.','Saya menyatukan daftar peluang, catatan, dan agenda harian. Supabase Realtime meneruskan perubahan ke sesi lain yang terbuka.','Saya bisa menyimpan peluang, mencatat konteks, dan menjadwalkan tindak lanjut meski berpindah perangkat.'],
 ['stresssight','Could a phone capture two signals for a research study without a wearable?','A researcher can trace each pair of inputs to one of nine cases and inspect separate stress and readiness scores. These are experimental outputs only.',
 'Riset seluler','Dua sinyal dari satu kamera tanpa perangkat tambahan.','Bisakah kamera ponsel menangkap dua sinyal untuk riset tanpa sensor tambahan?','Saya mengolah perubahan warna dahi dengan rPPG CHROM dan gerakan kelopak mata dengan Eye Aspect Ratio. Matriks 3 × 3 menggabungkan keduanya. Demo portofolio ini memakai model wajah MediaPipe dan data simulasi.','Peneliti dapat menelusuri satu dari sembilan kombinasi sinyal dan membandingkan skor stres serta kesiapan. Hasil ini hanya untuk riset.'],
 ['predictive-saleslead','A sales team needs a call list before it knows how long each conversation will last.','The model achieved a ROC AUC of 0.7817 using information available before the call.',
 'Proyek tim ML','Urutkan prospek dengan data sebelum panggilan.','Tim penjualan membutuhkan urutan prospek sebelum tahu durasi percakapan.','Saya melatih Random Forest tanpa durasi panggilan untuk mencegah kebocoran data dari masa depan. Tim mengintegrasikan model ke portal perbankan.','Model mencapai ROC AUC 0,7817 dengan data yang tersedia sebelum panggilan.'],
 ['j-cash','An updated balance alone does not explain where the money went.','One entry changes the balance and the category chart. Users can filter the chart and find the transaction behind it.',
 'Keuangan pribadi','Lihat dampak setiap transaksi pada saldo dan pengeluaran.','Saldo akhir saja tidak menjelaskan ke mana uang dibelanjakan.','Saya menghubungkan buku transaksi ke Firestore dan membuat grafik yang bisa disaring berdasarkan kategori buatan pengguna.','Satu transaksi memperbarui saldo dan grafik. Pengguna bisa menelusuri pengeluaran hingga ke transaksi asal.'],
 ['sentient-chess','Players had to switch contexts between studying chess and finding a community to play with.','Players can watch a lesson and look up the next event in the same app.',
 'Komunitas catur','Belajar catur dan temukan acara komunitas dalam satu aplikasi.','Pemain harus berpindah tempat untuk belajar catur dan mencari teman bermain.','Saya mengintegrasikan pemutar video dengan pusat komunitas yang memuat artikel, acara, profil, dan item toko tersimpan.','Pemain dapat mengikuti kelas lalu mencari acara berikutnya dari aplikasi yang sama.'],
 ['pasa','A promising job title can hide a location or salary that makes the role impractical.','Applicants can filter out unsuitable roles before spending time reviewing company profiles.',
 'Lowongan dan jasa','Saring pekerjaan berdasarkan lokasi dan gaji.','Judul pekerjaan yang menarik belum tentu sesuai lokasi atau kisaran gaji pelamar.','Saya memisahkan pencarian posisi dari filter kota dan gaji, lalu menautkan lowongan ke profil perusahaan dan jasa profesional.','Pelamar bisa menyisihkan lowongan yang tidak sesuai sebelum membaca profil perusahaan.'],
 ['sinta-journal-scraper','Checking journal scope, fees and editor contacts one page at a time slows down a shortlist.','Researchers can compare candidates and review an inquiry before it goes to an editor.',
 'Riset jurnal','Bandingkan jurnal sebelum menghubungi editor.','Memeriksa cakupan, biaya publikasi, dan kontak editor satu per satu menyita waktu.','Saya mengotomatiskan pengumpulan informasi dengan Beautiful Soup dan pandas, lalu menyajikannya di Streamlit.','Peneliti dapat membandingkan jurnal dan memeriksa draf email sebelum menghubungi editor.'],
 ['metadata-extension','A contributor submitting the same image to several marketplaces has to adapt the metadata each time.','One batch fills forms across four platforms. Contributors can stop the batch to review an entry.',
 'Ekstensi browser','Isi metadata otomatis di empat platform stok.','Kontributor perlu menyesuaikan metadata untuk setiap platform meski mengunggah gambar yang sama.','Saya memakai OpenAI API untuk membuat metadata dan memetakan hasilnya ke Shutterstock, Adobe Stock Contributor, Pond5, dan 123RF, termasuk kategori Adobe serta deskripsi Pond5.','Ekstensi mengisi formulir secara massal. Kontributor dapat menghentikan proses untuk memeriksa isian.'],
 ['constraareports','A supervisor needs the photos, crew records and material counts for the same day in one place.','A daily report keeps labor, materials, safety checks and photos together for handoff.',
 'Laporan lapangan','Satukan data pekerja, material, dan foto dalam laporan harian.','Pengawas perlu mencocokkan foto lapangan dengan jumlah pekerja dan material pada hari yang sama.','Saya membuat jurnal seluler serta halaman web untuk verifikasi email dan pengaturan ulang kata sandi.','Laporan harian menyatukan pekerja, material, pemeriksaan keselamatan, dan foto untuk serah terima.'],
 ['web-arcade-fasil','Learners kept asking where to start a lab and how points counted toward rewards.','Participants can find the next lab step or look up a rule without waiting for a facilitator to reply.',
 'Portal fasilitator','Hubungkan panduan praktik dengan aturan poin dan hadiah.','Peserta sering bertanya cara memulai praktik dan menghitung poin.','Sebagai fasilitator, saya menyusun tutorial, aturan Google Cloud Arcade × Dicoding, riwayat hadiah, dan jawaban atas pertanyaan yang sering muncul.','Peserta dapat mencari langkah berikutnya tanpa menunggu balasan fasilitator.']
]
export function catalog(id){
 return english.map((p,i)=>{
  const [slug,challenge,result,meta,value,problem,decision,outcome]=cases[i]
  const linkLabel=({4:'Repositori tim',10:'Kode halaman web'})[Number(p.n)] || (p.url?.includes('github.com')?'Lihat kode':'Kunjungi situs')
  const detail=i===3?p.detail.split(' ROC AUC')[0]:i===8?p.body+' '+p.detail:p.detail
  return {...p,slug,challenge,result,detail,path:(id?'/id':'')+'/work/'+slug,
    ...(id?{challenge:problem,meta,value,detail:decision,result:outcome,linkLabel}:{})}
 })
}
