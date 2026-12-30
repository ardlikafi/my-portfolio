# Audit Hero Museum of Digital Craft

## Perbedaan implementasi live vs referensi
- Geometry: hero live bertumpuk vertikal, galeri di bawah teks; referensi kiri 41 persen, kanan galeri 59 persen dalam satu viewport.
- Typography: headline live menabrak area galeri pada scroll; referensi headline 110-140px terkendali di kolom kiri.
- Spacing: margin live tidak konsisten, section saling menimpa karena min-height dan margin negatif lantai.
- Lighting: spotlight live berupa kerucut kuning keras; referensi cahaya lembut jatuh ke artwork dari track hitam.
- Material: frame live kotak gradasi polos; referensi frame hitam tipis, mat putih, bayangan dalam, dinding galeri hangat, lantai kayu, bangku hitam.
- Image quality: artwork live teks dan gradasi, bukan visual produk autentik.
- Composition: bangku dan lantai live menabrak section berikutnya; referensi keduanya menutup komposisi ruang di dasar hero.
- Responsiveness: menu live disembunyikan di mobile tanpa pengganti; referensi mobile perlu recompose.
- Interaction: modal live dua kalimat; referensi artwork menuntut studi kasus informatif.

## Aset
- Calm Trading: foto autentik kelas komunitas dari web-masjo.vercel.app dipakai sebagai artwork.
- King Ardli Room: situs di balik login, screenshot autentik diminta dari Ardli, tidak dibuat pengganti palsu.
- StressSight: aplikasi Flutter, screenshot autentik diminta dari Ardli, tidak dibuat fake chart.
- Binary WebP tidak dapat lewat snapshot-push UTF-8; aset biner perlu route sah lain atau URL publik autentik.

## Tokens
Wall #f4f1ec, wall light #fbf9f5, paper #fffdf8, ink #111110, secondary #55524c, red #d92323, frame #171716 5px, nav 64px, margin clamp 20-72px.

## Iterasi kesatuan ruang (penilaian Ardli 49/100)

Perbaikan: dinding tekstur plaster grain, spotlight wash lebar lembut satu arah cahaya, frame fisik dengan matboard dan bayangan dinding, bangku berkaki dengan contact shadow di bidang lantai, lantai perspektif rotateX dengan papan kayu, artwork Calm Trading foto autentik (URL terverifikasi HTTP 200, render lokal memakai salinan file yang sama karena headless tanpa proxy), panel presentasi editorial jujur untuk King Ardli Room dan StressSight (bukan screenshot, diberi label), tipografi Archivo grotesk, galeri desktop lebih pendek, mobile karya pertama terlihat lebih cepat.

## Keputusan teknologi

package.json branch terverifikasi memuat three ^0.184.0, @react-three/fiber ^8.18.0, @react-three/drei ^9.122.0, framer-motion ^12.40.0, gsap ^3.15.0, lenis ^1.3.23. Kombinasi paling efektif untuk kesatuan ruang hero tahap ini: CSS 2.5D satu perspektif (dinding, cahaya, frame, bangku, lantai) karena bukti rendernya bisa diverifikasi sekarang tanpa risiko bundle WebGL dan fallback. R3F/Drei adalah langkah berikutnya bila Ardli menyetujui arah hero dan menginginkan ruang 3D sungguhan dengan kamera dan pencahayaan fisik; GSAP ScrollTrigger, Motion, dan Lenis untuk section berikutnya; Remotion untuk product showcase di studi kasus. Teknologi yang belum diimplementasikan tidak diklaim. Build dan lint belum dijalankan karena persetujuan eksplisit Ardli untuk menjalankan clone belum ada di konteks.

## POC ruang museum 3D fisik (R3F) — 30 Dec 2026
- Versi 8442f82 hanya CSS 2.5D, Archivo, SVG turbulence, foto remote. three/R3F/Drei/gsap/lenis/framer-motion ada di package.json tetapi tidak diimplementasikan. Itu belum eksplorasi technical freedom.
- Perbandingan: CSS 2.5D murah dan tajam untuk teks, tetapi cahaya, bayangan, perspektif lantai, dan bangku hanya ilusi terpisah. R3F memberi satu kamera, spotLight castShadow PCFSoft, material PBR, dan contact shadow dalam satu ruang fisik; biayanya bundle JS besar (POC 1.027 kB, gzip 285 kB) dan perlu fallback WebGL.
- Implementasi POC: React Three Fiber Canvas shadows, Drei ContactShadows dan RoundedBox, Three.js CanvasTexture prosedural untuk plaster, lantai kayu, dan panel presentasi jujur King Ardli Room/StressSight. Foto Calm Trading autentik dari web-masjo (URL terverifikasi HTTP 200, ACAO *); screenshot POC memakai salinan lokal file yang sama karena headless tanpa proxy tidak memuat remote.
- Teks editorial tetap HTML/CSS. Artwork klik di canvas dan tombol caption HTML untuk keyboard/focus. Fallback poster CSS bila WebGL gagal. Reduced motion mematikan parallax kamera.
- Build/lint repo clone tidak dijalankan tanpa persetujuan eksplisit Ardli. Bukti render dari POC terpisah di /tmp dengan kode yang sama, build Vite POC berhasil.
- Belum dipakai: GSAP, ScrollTrigger, Motion/framer-motion, Lenis, Remotion, Rive, Spline, Blender, custom shader. Screenshot autentik King Ardli Room dan StressSight tetap diminta dari Ardli.
