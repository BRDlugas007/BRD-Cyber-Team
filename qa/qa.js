(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const testRows = Array.from(document.querySelectorAll("[data-test]"));
  const report = [];
  let targetWindow = null;
  let running = false;

  const sleep = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
  const setConnection = (message, ok) => {
    $("connection-status").textContent = message;
    $("connection-status").className = ok ? "muted connected" : "muted";
    $("run-all").disabled = !ok || running;
  };
  const getTarget = () => {
    if (!targetWindow || targetWindow.closed) throw new Error("Tab preview belum terhubung atau sudah ditutup.");
    if (targetWindow.location.origin !== window.location.origin) throw new Error("Host preview berbeda. Pengujian dihentikan.");
    return targetWindow.document;
  };
  const need = (doc, id) => {
    const el = doc.getElementById(id);
    if (!el) throw new Error("Elemen tidak ditemukan: #" + id);
    return el;
  };
  const click = (doc, id) => need(doc, id).click();
  const setValue = (doc, id, value) => {
    const el = need(doc, id);
    el.value = value;
    el.dispatchEvent(new targetWindow.Event("input", { bubbles: true }));
    el.dispatchEvent(new targetWindow.Event("change", { bubbles: true }));
    return el;
  };
  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  const updateRow = (key, state, detail) => {
    const row = testRows.find((item) => item.dataset.test === key);
    if (!row) return;
    const badge = row.querySelector(".state");
    badge.className = "state " + state.toLowerCase();
    badge.textContent = state;
    if (detail) row.title = detail;
  };
  const finishReport = () => {
    const passed = report.filter((item) => item.status === "PASS").length;
    const failed = report.filter((item) => item.status === "FAIL").length;
    const errors = report.filter((item) => item.status === "ERROR").length;
    $("suite-count").textContent = passed + " PASS / " + (failed + errors) + " GAGAL";
    $("report-status").textContent = new Date().toLocaleString();
    $("report-output").textContent = JSON.stringify({
      project: "BRD Cyber Team",
      suite: "QA Engine D1-D5",
      target: window.location.origin,
      generated_at: new Date().toISOString(),
      summary: { pass: passed, fail: failed, error: errors, total: report.length },
      results: report
    }, null, 2);
    $("copy-report").disabled = report.length === 0;
  };
  async function runCase(key, title, task) {
    updateRow(key, "RUNNING");
    try {
      const detail = await task(getTarget());
      report.push({ id: key, title, status: "PASS", detail: detail || "Sesuai ekspektasi." });
      updateRow(key, "PASS", detail);
    } catch (error) {
      const message = error && error.message ? error.message : String(error);
      report.push({ id: key, title, status: "FAIL", detail: message });
      updateRow(key, "FAIL", message);
    }
    finishReport();
  }
  function cleanup(doc) {
    const clearButtons = ["url-analyzer-clear", "scam-analyzer-clear", "email-analyzer-clear", "ioc-extractor-clear", "qr-reader-clear"];
    clearButtons.forEach((id) => { const el = doc.getElementById(id); if (el) el.click(); });
    const qr = doc.getElementById("qr-reader-output");
    if (qr) { qr.value = ""; qr.dispatchEvent(new targetWindow.Event("input", { bubbles: true })); }
  }

  $("connect-button").addEventListener("click", () => {
    try {
      const previewUrl = new URL("../", window.location.href);
      if (previewUrl.origin !== window.location.origin) throw new Error("Target bukan host yang sama.");
      const opened = window.open(previewUrl.href, "brdQaPreview");
      if (!opened) throw new Error("Browser memblokir tab baru. Izinkan pop-up untuk host preview BRD lalu coba lagi.");
      targetWindow = opened;
      setConnection("Menunggu halaman preview selesai dibuka…", false);
      let attempts = 0;
      const check = window.setInterval(() => {
        attempts += 1;
        try {
          if (targetWindow.closed) throw new Error("Tab preview ditutup sebelum terhubung.");
          if (targetWindow.location.origin === window.location.origin && targetWindow.document.readyState === "complete") {
            window.clearInterval(check);
            const doc = getTarget();
            assert(doc.querySelector("main#main"), "Halaman BRD utama tidak ditemukan.");
            setConnection("Terhubung ke preview BRD pada host yang sama. Tab target: " + targetWindow.location.host, true);
            $("connect-button").textContent = "Hubungkan ulang preview";
            return;
          }
        } catch (error) {
          if (attempts > 30) {
            window.clearInterval(check);
            setConnection(error.message || "Gagal menghubungkan preview.", false);
          }
        }
        if (attempts > 60) {
          window.clearInterval(check);
          setConnection("Waktu tunggu habis. Pastikan tab preview selesai dimuat.", false);
        }
      }, 250);
    } catch (error) {
      setConnection(error.message, false);
    }
  });

  $("run-all").addEventListener("click", async () => {
    if (running) return;
    running = true;
    report.length = 0;
    $("run-all").disabled = true;
    $("clear-results").disabled = true;
    $("suite-count").textContent = "SEDANG BERJALAN";
    try {
      await runCase("structure", "Struktur halaman & elemen D1–D5", (doc) => {
        const ids = [
          "url-analyzer-input","url-analyzer-run","url-analyzer-output","url-analyzer-status",
          "scam-analyzer-input","scam-analyzer-run","scam-analyzer-output","scam-analyzer-status",
          "email-analyzer-input","email-analyzer-run","email-analyzer-output","email-analyzer-status",
          "ioc-extractor-input","ioc-extractor-run","ioc-extractor-output","ioc-extractor-status",
          "qr-reader-output","qr-reader-analyze-url"
        ];
        const missing = ids.filter((id) => !doc.getElementById(id));
        assert(missing.length === 0, "Elemen hilang: " + missing.join(", "));
        return ids.length + " elemen D1–D5 ditemukan.";
      });
      await runCase("d1-valid", "D1 — URL valid", async (doc) => {
        setValue(doc, "url-analyzer-input", "https://example.com/path?a=1&a=2#top");
        click(doc, "url-analyzer-run");
        await sleep(30);
        assert(need(doc, "url-analyzer-status").dataset.i18n === "urlAnalyzerSuccess", "Status D1 tidak menunjukkan sukses.");
        assert(need(doc, "url-analyzer-output").value.includes("example.com"), "Hostname tidak muncul di hasil D1.");
        assert(need(doc, "url-analyzer-output").value.includes("a=1") && need(doc, "url-analyzer-output").value.includes("a=2"), "Parameter duplikat tidak tampil lengkap.");
        return "URL dummy berhasil diparse; hostname dan dua parameter query ditemukan.";
      });
      await runCase("d1-invalid", "D1 — URL tidak valid", async (doc) => {
        setValue(doc, "url-analyzer-input", "bukan alamat URL");
        click(doc, "url-analyzer-run");
        await sleep(30);
        assert(need(doc, "url-analyzer-status").dataset.i18n === "urlAnalyzerInvalid", "URL tidak valid tidak ditolak.");
        return "Input non-URL ditolak dengan status invalid.";
      });
      await runCase("d2", "D2 — Deteksi pola OTP/urgensi", async (doc) => {
        setValue(doc, "scam-analyzer-input", "Akun Anda diblokir. Kirim OTP sekarang untuk menghindari penutupan.");
        click(doc, "scam-analyzer-run");
        await sleep(30);
        const output = need(doc, "scam-analyzer-output").value.toLowerCase();
        assert(need(doc, "scam-analyzer-status").dataset.i18n === "scamAnalyzerSuccess", "Status D2 tidak menunjukkan sukses.");
        assert(output.includes("otp") && (output.includes("sekarang") || output.includes("dibekukan") || output.includes("urgensi")), "Sinyal OTP/urgensi tidak muncul.");
        return "Teks dummy memicu indikator OTP dan urgensi.";
      });
      await runCase("d3", "D3 — Header email & Received multiline", async (doc) => {
        const sample = "From: sender@example.com\nReceived: from relay.example.net\n  by mx.example.net; Tue, 12 Dec 2026 10:00:00 +0000\nReceived: from upstream.example.org; Tue, 12 Dec 2026 09:59:00 +0000\nAuthentication-Results: mx.example.net; spf=pass; dkim=pass\nSubject: QA dummy";
        setValue(doc, "email-analyzer-input", sample);
        click(doc, "email-analyzer-run");
        await sleep(30);
        const output = need(doc, "email-analyzer-output").value;
        assert(need(doc, "email-analyzer-status").dataset.i18n === "emailAnalyzerSuccess", "Status D3 tidak menunjukkan sukses.");
        assert(output.includes("mx.example.net") && output.includes("spf=pass"), "Received/Auth-Results tidak terbaca.");
        assert(/Received/i.test(output), "Field Received tidak muncul.");
        return "Header dummy, Received multiline, dan klaim SPF terbaca.";
      });
      await runCase("d4", "D4 — IOC, defang, dan kandidat hash", async (doc) => {
        const hash = "a".repeat(64);
        setValue(doc, "ioc-extractor-input", "Indikator hxxps://example[.]com/login dan 192.0.2.10 hash " + hash);
        click(doc, "ioc-extractor-run");
        await sleep(30);
        const output = need(doc, "ioc-extractor-output").value.toLowerCase();
        assert(need(doc, "ioc-extractor-status").dataset.i18n === "iocExtractorSuccess", "Status D4 tidak menunjukkan sukses.");
        assert(output.includes("example[.]com"), "Domain/URL tidak terdefang di output.");
        assert(output.includes("192.0.2.10"), "Kandidat IPv4 tidak ditemukan.");
        assert(output.includes("sha-256"), "Kandidat hash 64 karakter tidak ditemukan.");
        return "URL/domain terdefang, IPv4 dokumentasi, dan kandidat SHA-256 terdeteksi.";
      });
      await runCase("d5", "D5 — QR ke D1, tanpa membuka URL", async (doc) => {
        const qrOutput = need(doc, "qr-reader-output");
        qrOutput.value = "https://example.com/qr-test";
        qrOutput.dispatchEvent(new targetWindow.Event("input", { bubbles: true }));
        const bridge = need(doc, "qr-reader-analyze-url");
        assert(!bridge.disabled, "Tombol D5 tidak aktif untuk URL HTTP(S).");
        click(doc, "qr-reader-analyze-url");
        await sleep(30);
        assert(need(doc, "url-analyzer-input").value === "https://example.com/qr-test", "URL QR tidak diteruskan ke D1.");
        assert(need(doc, "url-analyzer-output").value.includes("example.com"), "D1 tidak memproses URL dari QR.");
        qrOutput.value = "teks biasa";
        qrOutput.dispatchEvent(new targetWindow.Event("input", { bubbles: true }));
        assert(bridge.disabled, "Tombol D5 tetap aktif untuk teks biasa.");
        return "URL HTTP(S) dialihkan ke D1; teks biasa ditolak. Tidak ada navigasi ke alamat QR.";
      });
      try { cleanup(getTarget()); } catch (_) {}
    } finally {
      running = false;
      $("clear-results").disabled = false;
      $("run-all").disabled = !targetWindow || targetWindow.closed;
      finishReport();
    }
  });

  $("clear-results").addEventListener("click", () => {
    report.length = 0;
    testRows.forEach((row) => updateRow(row.dataset.test, "PENDING"));
    $("suite-count").textContent = "0 / 7";
    $("report-status").textContent = "Belum ada laporan";
    $("report-output").textContent = "Laporan akan muncul setelah tes dijalankan.";
    $("copy-report").disabled = true;
  });
  $("copy-report").addEventListener("click", async () => {
    const text = $("report-output").textContent;
    try {
      await navigator.clipboard.writeText(text);
      $("report-status").textContent = "Laporan disalin ke clipboard.";
    } catch (_) {
      $("report-status").textContent = "Clipboard tidak tersedia. Pilih dan salin teks laporan secara manual.";
    }
  });
})();