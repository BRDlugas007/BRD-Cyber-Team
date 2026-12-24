# BRD Wireless Auditor — Spesifikasi audit Wi-Fi nyata

## Tujuan
Mengumpulkan bukti teknis nyata, menjalankan pemeriksaan yang dapat diulang, menjelaskan temuan, menghasilkan laporan, memberi rekomendasi, dan memverifikasi perbaikan melalui retest. Bukan generator tautan pencarian.

## Batas penting tentang password
SSID adalah nama jaringan. Scan SSID/BSSID standar Android TIDAK dapat mengungkap password. Fitur 'scan SSID → password keluar' tidak realistis dan tidak boleh dipalsukan. Tidak ada cracking, brute force, WPS PIN attack, ekstraksi password tersimpan, credential harvesting, deauth, evil twin, atau packet injection.
Audit hanya untuk jaringan milik pengguna atau yang memiliki izin eksplisit. Untuk password, tool hanya boleh memeriksa kebijakan/kekuatan password milik pengguna secara lokal tanpa menyimpan atau memasukkannya ke laporan.

## Arsitektur realistis
- Website statis: import JSON lokal, validasi bukti, rule audit deterministik, findings, laporan, rekomendasi, dan retest.
- Companion APK Android: discovery pasif dan data yang memang diizinkan Android API/perangkat; ekspor JSON lokal setelah konfirmasi.
- Tidak ada backend, upload, telemetry, API, atau layanan berbayar. Biaya wajib Rp0.
- Browser statis tidak memiliki raw socket/monitor mode/packet injection universal. Jangan mengklaim kemampuan itu.

## Data discovery pasif
Jika tersedia pada perangkat/OS: SSID, BSSID, RSSI, frekuensi, channel turunan, channel width, capabilities/security advertisement, timestamp, status izin, status scan, model perangkat, versi Android/API. Scan ditolak/throttled, data lama, hasil kosong, dan informasi yang tidak tersedia harus ditandai eksplisit. BSSID/OUI bukan bukti pasti model atau firmware.

## Pemeriksaan nyata
1. Security advertisement: identifikasi Open/WEP/WPA/WPA2/WPA3 berdasarkan capabilities yang terlihat; ini bukan audit konfigurasi router lengkap.
2. Risiko konfigurasi: tandai jaringan terbuka/protokol lama hanya jika bukti mendukung.
3. Radio quality: kanal, frekuensi, RSSI, dan potensi overlap sebagai indikator kualitas, bukan vulnerability.
4. Inventaris dan perubahan: bandingkan SSID/BSSID/security/channel antar-scan; perubahan bukan otomatis rogue AP.
5. Router review: periksa WPA mode, WPS, remote admin, firmware, guest isolation, dan kebijakan admin hanya dari data yang diberikan pemilik.
6. Advisory/CVE: cocokkan model dan versi firmware yang dikonfirmasi pemilik dengan sumber resmi; jangan menebak dari OUI.

## Standar temuan dan laporan
Setiap run mencatat target/scope dan deklarasi otorisasi, waktu, versi tool/perangkat, metode, status completed/partial/blocked/failed, bukti mentah, rule ID, severity, confidence, keterbatasan, rekomendasi, dan langkah retest. Severity dan confidence harus terpisah. Jangan menyimpan password, PSK, OTP, token, atau payload pribadi.
Skema evidence v2: schema, scan_id, created_at, device, authorization, scan_status, observations[], checks[], findings[], limitations[], tool_version. Setiap finding memiliki finding_id, rule_id, title, severity, confidence, status, evidence_refs, observed_at, method, impact, recommendation, retest_steps.
Laporan lokal JSON/HTML/TXT memuat scope, waktu, metode, temuan, bukti tersanitasi, keterbatasan, rekomendasi, dan status retest.

## Siklus perbaikan
Baseline → temuan berbukti → rekomendasi spesifik → pemilik memperbaiki melalui admin router resmi → scan ulang dengan scope/metode sama → bandingkan. Status: fixed, unresolved, changed, inconclusive, not-retested. Jangan menyebut fixed tanpa bukti retest.

## QA wajib
Build APK debug; uji fisik TECNO KJ5n; uji izin ditolak, Wi-Fi/lokasi mati, throttling, hasil kosong, SSID tersembunyi, WPA2/WPA3/Open, berbagai band, JSON invalid/oversized, redaksi data, dan alur baseline-perbaikan-retest pada router lab milik sendiri. Fitur yang belum diuji berstatus planned/experimental, bukan pass.