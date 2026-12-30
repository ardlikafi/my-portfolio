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
