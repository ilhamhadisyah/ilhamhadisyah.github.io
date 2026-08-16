# ilhamhadisyah.github.io

Fondasi portofolio pribadi untuk GitHub Pages.

## Menjalankan secara lokal

Proyek ini tidak membutuhkan instalasi dependency atau proses build.

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Mempublikasikan

1. Push perubahan ke branch `main`.
2. Buka **Settings → Pages** pada repository GitHub.
3. Pada **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch `main`, folder `/(root)`, lalu simpan.
5. Situs akan tersedia di `https://ilhamhadisyah.github.io`.

Karena repository ini adalah repository situs pengguna (`<username>.github.io`),
halaman utama harus berada di `index.html` pada root branch publikasi.

## Struktur

```text
.
├── index.html      # Halaman utama
├── 404.html        # Halaman ketika alamat tidak ditemukan
├── styles.css      # Seluruh tampilan situs
├── script.js       # Interaksi ringan
├── robots.txt      # Instruksi untuk mesin pencari
├── sitemap.xml     # Daftar halaman untuk mesin pencari
└── .nojekyll       # Menonaktifkan pemrosesan Jekyll
```

## Mengubah isi

Profil, pengalaman, pendidikan, keahlian, dan kontak berada di `index.html`.
Semua warna, tipografi, dan pengaturan responsif berada di `styles.css`.
