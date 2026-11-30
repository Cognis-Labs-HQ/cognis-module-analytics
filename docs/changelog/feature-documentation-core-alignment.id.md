# Dokumentasi dan Kontrak Host

**Cabang Fitur:** feature-documentation-core-alignment

## Struktur Panduan Kontributor Bersama

Panduan kontributor mengikuti acuan X SSO yang telah digabungkan, dengan persyaratan khusus modul di bagian tersendiri. Kerangka penulisan dan validasi dokumentasi memakai struktur yang sama untuk setiap jenis dokumen. Format XML memakai indentasi empat spasi tanpa mengubah nilai terjemahan. Validasi metadata rute mewajibkan keterangan jalur dan akses secara eksplisit; pemeriksaan keamanan khusus modul yang sudah ada tetap dipertahankan.

## Templat Penulisan per Jenis

Kerangka kontributor menyebut README, USAGE, dan TECHNICAL pada judul serta petunjuk penulisan yang terlihat. Setiap bagian menjelaskan pembaca dan isi yang diperlukan. Validasi menolak penanda penulisan yang belum diisi dalam dokumen terbit, termasuk komentar dan contoh kode; pengujian juga menolak petunjuk berulang atau untuk jenis dokumen yang keliru.

## Dokumentasi Khusus Modul

Tampilan Info, Penggunaan, dan Teknis menjelaskan tugas, penyiapan, antarmuka publik, dan batas operasional modul ini dalam empat bahasa. Penggunaan memuat prosedur dan hasil; Teknis mencantumkan kolom administrator, sintaks perintah terpasang, dan sumber milik modul. Tautan Marketplace menuju bundel yang sama. Validasi menolak teks pengisi dan membandingkan kolom serta perintah dengan manifes dan registrasi CLI sebenarnya.

## Dokumentasi terstruktur

Info, Penggunaan, dan Teknis menjadi keluarga dokumen terlokalisasi lengkap yang dideklarasikan manifes modul. Pengantar pengguna, prosedur praktis, serta kontrak API/konfigurasi memiliki tampilan terpisah. Pemeriksaan ketat susunan, referensi, dan nama berkas berjalan dalam pengujian mandiri serta CI. Tautan sumber mengikuti cabang bawaan; label tautan changelog memakai referensi komit singkat.

## Diagnostik gateway

Diagnostik runtime memakai gerbang logging host beserta kebijakan keluarannya. Laporan perintah memakai aliran terminal, dan pemeriksaan konsol native mencakup JavaScript modul, alias, serta akses terhitung. Kepemilikan penyedia, otorisasi, dan identitas penyelesaian tutorial tetap dipertahankan.

## Laporan untuk Layar Ringkas

Baris laporan memakai tampilan ringkas Composer untuk menempatkan bilah peristiwa di bawah label dan jumlah. Total dan filter dapat berpindah baris; tabel dengan proporsi kolom tetap membungkus stempel waktu pada layar sempit sambil mempertahankan pengaturan tipografi dan tema host.

## Nama binding deskriptif

Validasi nama berbasis pohon sintaks memindai sumber JavaScript dan TypeScript, perkakas, pengujian, dan fixture tanpa daftar pengecualian lama atau pengecualian per berkas. Pemeriksaan mencakup binding waktu jalan, label parameter tanda tangan, anggota privat, serta nama tipe dan metode gabungan milik komponen. Bentuk singkat lazim tetap sah sebagai nama langsung seperti `db`, `this.db`, `args`, dan LDAP `dn`. Nama gabungan memperluas singkatan selain satuan ukuran, termasuk nama dari upstream: `DatabaseExecutor`, `KeyringDatabaseExecutor`, `createDatabaseExecutor`, `baseDistinguishedName`, dan `registerStaticDirectory`. Singkatan tidak jelas, pengganti bernomor, dan penggunaan binding yang diabaikan menggagalkan validasi. `_` yang tidak digunakan dan tidak diekspor, `id`, serta penghitung aritmetika `i`/`j`/`k` mempertahankan peran yang ditentukan. Parameter tipe generik, nama dependensi/platform kanonis, dan kunci muatan publik mempertahankan kontraknya. Deklarasi API, impor, ekspor, dan pemanggil milik komponen memakai nama yang konsisten; alias yang hanya mengganti nama, termasuk alias tipe, menggagalkan validasi. Fixture regresi melindungi perbedaan nama langsung/gabungan dan API platform kanonis. Manual teknis terlokalisasi, petunjuk kontribusi, versi modul, berkas kunci, dan hash paket diselaraskan. Token satuan ukuran seperti `ms`, `sec`, `px`, `rad`, dan `deg` tetap disingkat dalam nama gabungan; perluasan nama waktu dan piksel dikembalikan ke bentuk seperti `INVITE_EXPIRY_MS`, `timeoutMs`, dan `widthPx`. Fixture regresi menegakkan pengecualian satuan tanpa mengizinkan kata tetangga yang tidak jelas.

## Commit

- [3e91917](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/3e9191776d8df2cb1a3e0f57b18efd76a124b894)
- [5cf0109](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/5cf0109d1f912d473d87a82758ac2aca033a8ddf)
- [278e8c9](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/278e8c9371ad3dd631671314d29ef1fce8b541c3)
- [9ae1d59](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/9ae1d590121911358a6a7aa6666d1b8e5f3299b7)
- [c0cf61b](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/c0cf61b731fc0a709e187fef06067d98b9375aee)
- [d6f2060](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/d6f2060e9b2c06821febc6bc94fc4798b5f4cae2)
- [44c7fc6](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/44c7fc6b349718ccee1fc1e8f63f29479a0474a5)
- [53ed596](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/53ed596f1fcaede0f2ba17699167e74bc9d73aa4)
- [7809a08](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/7809a089fc4a7f221b5b8b467df5e4c5b417705f)
