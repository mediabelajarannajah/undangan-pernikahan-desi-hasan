# Undangan Digital Desi & Hasan — GitHub Pages

Versi ini menggunakan HTML/CSS/JavaScript statis, animasi scroll reveal, dan backsound MP3 yang Anda unggah. Bagian ucapan/selamat dari tamu dihapus.

## Deploy ke GitHub Pages (tanpa watermark)

1. Login ke https://github.com lalu buat repository baru, misalnya `undangan-desi-hasan`.
2. Pilih **Public** agar GitHub Pages gratis dapat digunakan.
3. Upload seluruh isi folder ini ke root repository. Pastikan `index.html`, `style.css`, `script.js`, `.nojekyll`, dan folder `assets` berada di root yang sama.
4. Buka **Settings → Pages**.
5. Pada **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
7. Tunggu proses publikasi. Alamatnya biasanya `https://USERNAME.github.io/undangan-desi-hasan/`.

GitHub Pages tidak menambahkan watermark pada halaman. Repository publik berarti file audio dan aset situs dapat diakses publik.

## Audio
- File audio sudah disertakan di `assets/backsound.mp3`.
- Musik mulai saat pengunjung menekan tombol **Buka Undangan**, karena browser umumnya memblokir autoplay sebelum ada interaksi.
- Tombol **♫ Putar Musik / Jeda Musik** tersedia di kanan bawah untuk kontrol manual.
- Musik akan berulang selama halaman terbuka.

## Animasi
Teks dan elemen tiap bagian muncul perlahan ketika pengunjung scroll ke area tersebut. Animasi memakai Intersection Observer dan menghormati pengaturan reduced motion perangkat.

## Google Sites
Google Sites tidak dapat langsung meng-host folder HTML/CSS/JS dan file MP3 sebagai situs statis seperti GitHub Pages. Anda bisa menyematkan URL GitHub Pages melalui **Insert → Embed → By URL**, tetapi tampilan akan berada di dalam frame Google Sites. Untuk desain undangan penuh dan kontrol audio, GitHub Pages lebih disarankan.

## Mengubah detail
- Teks/tanggal/alamat: `index.html`
- Tanggal countdown: `script.js`
- Warna dan animasi: `style.css`
- Backsound: ganti `assets/backsound.mp3` dengan file audio lain menggunakan nama yang sama.
