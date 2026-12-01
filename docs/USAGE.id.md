# Penggunaan

Tinjau aktivitas akun dan laporan peristiwa milik modul tanpa layanan analitik pihak ketiga.

## Prasyarat

Masuk sebagai administrator setelah modul diaktifkan. Layanan basis data dan akun diperlukan agar laporan lengkap.

## Contoh

1. Masuk sebagai administrator dan buka Administration → Analytics.
2. Pilih rentang laporan 7, 30, atau 90 hari lalu tekan Segarkan. Tunggu permintaan grafik dan laporan selesai sebelum membaca hasilnya.
3. Bandingkan jumlah akun, akun aktif, aktivitas tujuh hari, akun tidak aktif selama 30 hari, dan pembagian peran dengan grafik pendaftaran harian. Ringkasan peristiwa hanya mencakup catatan yang dikirim ke Analytics, bukan seluruh tindakan Cognis.
4. Periksa peristiwa terbaru. Setelah penyegaran gagal, kontrol tetap tersedia untuk mencoba lagi; mengganti rentang saja tidak memperbarui laporan yang sudah dimuat.

Perintah administrator terpasang menyediakan laporan yang sama:

```sh
cognisctl modules:analytics:metrics
cognisctl modules:analytics:series 30
cognisctl modules:analytics:eventSummary 30
cognisctl modules:analytics:activityLog 20
```

Catat peristiwa administrator lalu baca hasilnya:

```sh
cognisctl modules:analytics:activityLog:record report_exported '{"format":"csv"}'
cognisctl modules:analytics:activityLog 1
```

Contoh ini menyimpan peristiwa modul dengan metadata yang tidak rahasia. Tidak ada berkas ekspor yang diperiksa atau dikirim ke layanan analitik eksternal. Menghilangkan batas log aktivitas meminta seluruh catatan yang cocok.

## Hasil yang Diharapkan

Laporan menampilkan informasi akun yang diizinkan dan peristiwa milik modul dalam rentang pilihan. Pengiriman peristiwa tidak mengirim telemetri ke penyedia analitik eksternal.

## Pemecahan Masalah

Segarkan grafik lama, pastikan akses administrator, dan periksa ketersediaan layanan jika laporan gagal. Jangan memasukkan rahasia atau pesan pribadi ke metadata peristiwa.
