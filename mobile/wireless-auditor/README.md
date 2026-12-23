# BRD Wireless Auditor — Android companion

Aplikasi native Android yang berdiri terpisah dari website BRD Cyber Team. Source berada di folder ini; tidak menambahkan runtime, backend, atau dependency ke website statis.

## Status
- Fondasi Gradle Android tersedia.
- Layar discovery Wi-Fi native tersedia.
- Pemindaian memakai Android `WifiManager` dan hasil `ScanResult`.
- APK belum dibangun atau diuji pada perangkat fisik.
- Ekspor JSON lokal dengan konfirmasi privasi sudah tersedia.
- Import JSON di web belum dibuat.

## Build lokal
Buka folder `mobile/wireless-auditor` menggunakan Android Studio yang kompatibel dengan Android Gradle Plugin 9.5.0. Gunakan Gradle 9.6.0 dan JDK 17. Android SDK Platform 37 diperlukan oleh konfigurasi saat ini.

Build variant `debug` untuk pengujian lokal. Jangan mengunggah APK atau menandatangani rilis produksi sebelum pengujian perangkat dan review izin selesai.

## Batas kemampuan saat ini
Android mengatur izin, pembaruan scan, dan throttling. `startScan()` dapat ditolak atau dibatasi; aplikasi tidak boleh menganggap data lama sebagai hasil scan baru. Pemindaian standar ini tidak menyediakan monitor mode, packet injection, atau capture frame mentah.
