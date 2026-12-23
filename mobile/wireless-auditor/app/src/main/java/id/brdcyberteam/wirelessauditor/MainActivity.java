package id.brdcyberteam.wirelessauditor;

import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageManager;
import android.location.LocationManager;
import android.net.wifi.ScanResult;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.Bundle;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;

public final class MainActivity extends Activity {
    private static final int REQUEST_WIFI_PERMISSIONS = 4101;
    private static final int REQUEST_CREATE_JSON = 4102;

    private WifiManager wifiManager;
    private TextView statusView;
    private TextView resultsView;
    private Button scanButton;
    private Button exportButton;
    private List<ScanResult> latestResults = new ArrayList<>();
    private long latestScanTimestamp;
    private boolean receiverRegistered;

    private final BroadcastReceiver scanReceiver = new BroadcastReceiver() {
        @Override
        public void onReceive(Context context, Intent intent) {
            if (!WifiManager.SCAN_RESULTS_AVAILABLE_ACTION.equals(intent.getAction())) {
                return;
            }

            boolean updated = intent.getBooleanExtra(
                    WifiManager.EXTRA_RESULTS_UPDATED, false);

            if (!updated) {
                statusView.setText(
                        "Pemindaian tidak menghasilkan data baru. Hasil lama tidak ditampilkan sebagai hasil terbaru.");
                resultsView.setText("");
                scanButton.setEnabled(true);
                return;
            }

            displayFreshResults();
        }
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        statusView = findViewById(R.id.scanStatus);
        resultsView = findViewById(R.id.scanResults);
        scanButton = findViewById(R.id.scanButton);
        exportButton = findViewById(R.id.exportButton);
        exportButton.setEnabled(false);
        wifiManager = (WifiManager) getApplicationContext()
                .getSystemService(Context.WIFI_SERVICE);

        IntentFilter filter = new IntentFilter(
                WifiManager.SCAN_RESULTS_AVAILABLE_ACTION);

        if (Build.VERSION.SDK_INT >= 33) {
            registerReceiver(scanReceiver, filter, Context.RECEIVER_NOT_EXPORTED);
        } else {
            registerReceiver(scanReceiver, filter);
        }
        receiverRegistered = true;

        scanButton.setOnClickListener(view -> beginScan());
        exportButton.setOnClickListener(view -> confirmExport());
    }

    private void beginScan() {
        latestResults.clear();
        latestScanTimestamp = 0L;
        exportButton.setEnabled(false);

        if (!hasRequiredPermissions()) {
            requestWifiPermissions();
            return;
        }

        if (wifiManager == null || !wifiManager.isWifiEnabled()) {
            statusView.setText("Wi-Fi belum aktif. Aktifkan Wi-Fi lalu coba lagi.");
            resultsView.setText("");
            return;
        }

        if (!isLocationServiceEnabled()) {
            statusView.setText(
                    "Layanan Lokasi Android perlu aktif agar Android mengizinkan hasil pemindaian Wi-Fi.");
            resultsView.setText("");
            return;
        }

        scanButton.setEnabled(false);
        statusView.setText("Meminta pemindaian dari Android…");
        resultsView.setText("");

        try {
            boolean accepted = wifiManager.startScan();
            if (!accepted) {
                statusView.setText(
                        "Android menolak permintaan scan atau sedang membatasi frekuensi scan. Tidak ada hasil baru yang diklaim.");
                scanButton.setEnabled(true);
            }
        } catch (SecurityException exception) {
            statusView.setText(
                    "Izin Wi-Fi tidak tersedia. Periksa izin aplikasi lalu coba lagi.");
            scanButton.setEnabled(true);
        }
    }

    private boolean hasRequiredPermissions() {
        if (checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION)
                != PackageManager.PERMISSION_GRANTED) {
            return false;
        }

        return Build.VERSION.SDK_INT < 33
                || checkSelfPermission(Manifest.permission.NEARBY_WIFI_DEVICES)
                == PackageManager.PERMISSION_GRANTED;
    }

    private void requestWifiPermissions() {
        if (Build.VERSION.SDK_INT >= 33) {
            requestPermissions(new String[] {
                    Manifest.permission.ACCESS_FINE_LOCATION,
                    Manifest.permission.NEARBY_WIFI_DEVICES
            }, REQUEST_WIFI_PERMISSIONS);
        } else {
            requestPermissions(new String[] {
                    Manifest.permission.ACCESS_FINE_LOCATION
            }, REQUEST_WIFI_PERMISSIONS);
        }
    }

    @Override
    public void onRequestPermissionsResult(
            int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);

        if (requestCode != REQUEST_WIFI_PERMISSIONS) {
            return;
        }

        if (hasRequiredPermissions()) {
            statusView.setText("Izin diberikan. Tekan Pindai Wi-Fi untuk mulai.");
        } else {
            statusView.setText(
                    "Izin belum lengkap. Pemindaian tidak dijalankan.");
        }
    }

    private boolean isLocationServiceEnabled() {
        if (Build.VERSION.SDK_INT < 28) {
            return true;
        }

        LocationManager locationManager =
                (LocationManager) getSystemService(Context.LOCATION_SERVICE);

        return locationManager != null && locationManager.isLocationEnabled();
    }

    private void displayFreshResults() {
        try {
            List<ScanResult> scanResults = wifiManager.getScanResults();
            if (scanResults == null || scanResults.isEmpty()) {
                statusView.setText(
                        "Scan selesai, tetapi Android tidak memberikan access point. Coba lagi nanti.");
                resultsView.setText("");
                scanButton.setEnabled(true);
                return;
            }

            List<ScanResult> sorted = new ArrayList<>(scanResults);
            latestResults = new ArrayList<>(sorted);
            latestScanTimestamp = System.currentTimeMillis();
            exportButton.setEnabled(true);
            Collections.sort(sorted, Comparator.comparingInt(
                    (ScanResult result) -> result.level).reversed());

            StringBuilder output = new StringBuilder();
            int index = 1;

            for (ScanResult result : sorted) {
                String ssid = result.SSID == null || result.SSID.isEmpty()
                        ? "(SSID disembunyikan)" : result.SSID;

                output.append(index++)
                        .append(". ").append(ssid).append('\n')
                        .append("BSSID: ").append(result.BSSID).append('\n')
                        .append("Keamanan teriklankan: ")
                        .append(securityLabel(result.capabilities)).append('\n')
                        .append("Frekuensi: ").append(result.frequency).append(" MHz")
                        .append(" | Channel: ").append(channelFor(result.frequency)).append('\n')
                        .append("Sinyal: ").append(result.level).append(" dBm")
                        .append(" | Lebar kanal: ").append(channelWidthLabel(result.channelWidth))
                        .append('\n')
                        .append("Info mentah: ").append(result.capabilities)
                        .append("\n\n");
            }

            statusView.setText("Android menyediakan hasil scan yang diperbarui • "
                    + sorted.size() + " access point.");
            resultsView.setText(output.toString());
        } catch (SecurityException exception) {
            statusView.setText(
                    "Android menolak akses hasil scan. Periksa izin dan pengaturan perangkat.");
            resultsView.setText("");
        } finally {
            scanButton.setEnabled(true);
        }
    }

    private void confirmExport() {
        if (latestResults.isEmpty() || latestScanTimestamp == 0L) {
            statusView.setText("Belum ada hasil scan baru untuk diekspor.");
            return;
        }

        new AlertDialog.Builder(this)
                .setTitle("Ekspor bukti Wi-Fi?")
                .setMessage("File JSON berisi SSID, BSSID, frekuensi, sinyal, dan informasi keamanan access point yang terlihat. Simpan dan bagikan hanya jika Anda berwenang.")
                .setNegativeButton("Batal", (dialog, which) -> dialog.dismiss())
                .setPositiveButton("Lanjut", (dialog, which) -> createJsonDocument())
                .show();
    }

    private void createJsonDocument() {
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("application/json");
        intent.putExtra(Intent.EXTRA_TITLE,
                "brd-wireless-scan-" + latestScanTimestamp + ".json");
        startActivityForResult(intent, REQUEST_CREATE_JSON);
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);

        if (requestCode != REQUEST_CREATE_JSON || resultCode != RESULT_OK
                || data == null || data.getData() == null) {
            return;
        }

        try {
            JSONObject document = new JSONObject();
            document.put("schema", "brd-wireless-scan");
            document.put("schemaVersion", 1);
            document.put("captureStatus", "android_scan_results_updated");
            document.put("capturedAtEpochMs", latestScanTimestamp);
            document.put("deviceManufacturer", Build.MANUFACTURER);
            document.put("deviceModel", Build.MODEL);
            document.put("androidApi", Build.VERSION.SDK_INT);

            JSONArray accessPoints = new JSONArray();
            for (ScanResult result : latestResults) {
                JSONObject point = new JSONObject();
                point.put("ssid", result.SSID == null ? "" : result.SSID);
                point.put("bssid", result.BSSID == null ? "" : result.BSSID);
                point.put("capabilities", result.capabilities == null ? "" : result.capabilities);
                point.put("frequencyMhz", result.frequency);
                point.put("channel", channelFor(result.frequency));
                point.put("rssiDbm", result.level);
                point.put("channelWidth", result.channelWidth);
                point.put("seenTimestampUs", result.timestamp);
                point.put("centerFrequency0Mhz", result.centerFreq0);
                point.put("centerFrequency1Mhz", result.centerFreq1);
                accessPoints.put(point);
            }
            document.put("accessPoints", accessPoints);

            try (OutputStream output = getContentResolver()
                    .openOutputStream(data.getData())) {
                if (output == null) {
                    throw new IllegalStateException("Output stream unavailable");
                }
                output.write(document.toString(2).getBytes(StandardCharsets.UTF_8));
                output.flush();
            }

            statusView.setText("JSON lokal berhasil disimpan. Tidak ada data yang dikirim ke server.");
        } catch (Exception exception) {
            statusView.setText("Ekspor JSON gagal. Coba pilih lokasi penyimpanan lain.");
        }
    }

    private String securityLabel(String capabilities) {
        if (capabilities == null || capabilities.isEmpty()) return "Tidak diketahui";
        String value = capabilities.toUpperCase(Locale.ROOT);

        if (value.contains("SAE")) return "WPA3-Personal / SAE teriklankan";
        if (value.contains("EAP")) return "Enterprise / EAP teriklankan";
        if (value.contains("PSK")) return "Personal / PSK teriklankan";
        if (value.contains("OWE")) return "Enhanced Open / OWE teriklankan";
        if (value.contains("WEP")) return "WEP teriklankan (usang)";
        if (value.contains("ESS")) return "Open atau tidak teridentifikasi";
        return "Tidak teridentifikasi";
    }

    private int channelFor(int frequencyMhz) {
        if (frequencyMhz == 2484) return 14;
        if (frequencyMhz >= 2412 && frequencyMhz <= 2472) {
            return (frequencyMhz - 2407) / 5;
        }
        if (frequencyMhz >= 5000 && frequencyMhz < 5925) {
            return (frequencyMhz - 5000) / 5;
        }
        if (frequencyMhz >= 5955 && frequencyMhz <= 7115) {
            return (frequencyMhz - 5950) / 5;
        }
        return -1;
    }

    private String channelWidthLabel(int width) {
        switch (width) {
            case ScanResult.CHANNEL_WIDTH_20MHZ: return "20 MHz";
            case ScanResult.CHANNEL_WIDTH_40MHZ: return "40 MHz";
            case ScanResult.CHANNEL_WIDTH_80MHZ: return "80 MHz";
            case ScanResult.CHANNEL_WIDTH_160MHZ: return "160 MHz";
            case ScanResult.CHANNEL_WIDTH_320MHZ: return "320 MHz";
            case ScanResult.CHANNEL_WIDTH_80MHZ_PLUS_MHZ: return "80+80 MHz";
            default: return "Tidak diketahui";
        }
    }

    @Override
    protected void onDestroy() {
        if (receiverRegistered) {
            unregisterReceiver(scanReceiver);
            receiverRegistered = false;
        }
        super.onDestroy();
    }
}
