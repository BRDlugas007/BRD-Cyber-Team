/* BRD Defensive URL & OAuth Inspector
 * Local-only parsing. Never fetches URLs or stores credential/token values.
 */
(() => {
  "use strict";
  const init = () => {
    const input = document.getElementById("brd-oauth-url");
    const result = document.getElementById("brd-oauth-result");
    const analyze = document.getElementById("brd-oauth-analyze");
    const clear = document.getElementById("brd-oauth-clear");
    const exportButton = document.getElementById("brd-oauth-export");
    if (!input || !result || !analyze || !clear || !exportButton) return;

    let lastReport = null;
    const sensitiveKeys = /^(access_token|refresh_token|id_token|token|code|otp|password|passwd|session|cookie|auth)$/i;
    const setMessage = (message) => {
      result.replaceChildren();
      const p = document.createElement("p");
      p.textContent = message;
      result.append(p);
    };
    const addFinding = (list, severity, title, detail) => list.push({severity, title, detail});

    function inspect(raw) {
      const findings = [];
      let parsed;
      try { parsed = new URL(raw.trim()); }
      catch (_) { return {ok:false, error:"URL tidak valid. Masukkan URL lengkap, termasuk https://."}; }
      if (!["https:", "http:"].includes(parsed.protocol)) {
        return {ok:false, error:"Skema URL tidak didukung. Hanya HTTP dan HTTPS yang dapat diperiksa."};
      }
      if (parsed.username || parsed.password) addFinding(findings, "high", "Kredensial tertanam di URL", "URL berisi userinfo. Hapus username/password dari URL dan rotasi rahasia jika URL sudah dibagikan.");
      if (parsed.protocol !== "https:") addFinding(findings, "high", "Koneksi bukan HTTPS", "Gunakan HTTPS untuk endpoint autentikasi dan callback OAuth.");
      if (parsed.hostname === "localhost" || parsed.hostname.endsWith(".localhost") || parsed.hostname.endsWith(".invalid")) {
        addFinding(findings, "info", "Host pengujian", "Host lokal atau domain .invalid bukan bukti layanan produksi.");
      }
      const params = parsed.searchParams;
      const redirectValues = [];
      for (const key of ["redirect_uri", "redirect", "return_to", "next", "continue", "callback"]) {
        for (const value of params.getAll(key)) redirectValues.push({key, value});
      }
      if (redirectValues.length) {
        for (const item of redirectValues) {
          try {
            const target = new URL(item.value, parsed.origin);
            const sameOrigin = target.origin === parsed.origin;
            if (!["https:", "http:"].includes(target.protocol)) {
              addFinding(findings, "high", "Skema redirect tidak aman", item.key + " memakai skema " + target.protocol);
            } else if (!sameOrigin) {
              addFinding(findings, "review", "Redirect lintas origin", item.key + " mengarah ke " + target.hostname + ". Pastikan tujuan cocok dengan allowlist exact-match milik client.");
            } else {
              addFinding(findings, "info", "Redirect satu origin", item.key + " tetap berada pada origin URL yang diperiksa; validasi server tetap diperlukan.");
            }
          } catch (_) {
            addFinding(findings, "high", "Nilai redirect tidak valid", item.key + " bukan URL yang dapat diparse.");
          }
        }
      } else {
        addFinding(findings, "info", "Parameter redirect tidak ditemukan", "Tidak ada redirect_uri/redirect/return_to/callback pada query URL ini.");
      }
      if (params.has("state")) {
        addFinding(findings, params.get("state") ? "info" : "review", "Parameter state ditemukan", params.get("state") ? "Keberadaan state saja tidak membuktikan validasi. Server harus mengikat state ke sesi pemulai dan menolak nilai yang salah atau dipakai ulang." : "Parameter state kosong; periksa implementasi OAuth.");
      } else {
        addFinding(findings, "high", "Parameter state tidak terlihat", "Untuk authorization request OAuth, pastikan perlindungan CSRF dengan state tervalidasi atau mekanisme setara yang sesuai profil.");
      }
      if (params.has("code_challenge")) {
        const method = params.get("code_challenge_method") || "tidak disebutkan";
        addFinding(findings, method.toUpperCase() === "S256" ? "info" : "review", "PKCE challenge ditemukan", "Metode: " + method + ". Untuk public client, verifikasi PKCE S256 dan validasi code_verifier di token endpoint.");
      } else {
        addFinding(findings, "review", "PKCE challenge tidak terlihat", "Periksa apakah alur ini memerlukan PKCE; public client sebaiknya menggunakan PKCE.");
      }
      const exposed = [];
      for (const [key] of params.entries()) if (sensitiveKeys.test(key)) exposed.push(key);
      if (parsed.hash) {
        const hashParams = new URLSearchParams(parsed.hash.slice(1));
        for (const [key] of hashParams.entries()) if (sensitiveKeys.test(key)) exposed.push(key);
      }
      if (exposed.length) addFinding(findings, "high", "Parameter sensitif berada di URL", "Nama parameter sensitif terdeteksi (" + [...new Set(exposed)].join(", ") + "). Nilai sengaja tidak ditampilkan atau disimpan. Hapus URL dari log/riwayat yang dapat diakses dan tangani token sesuai prosedur rotasi/revokasi.");
      if (parsed.hash) addFinding(findings, "review", "Fragment URL terisi", "Periksa apakah data autentikasi atau data privat ditempatkan di fragment; hindari menyalin URL lengkap ke tiket atau log.");
      if (!findings.some(f => f.severity === "high" || f.severity === "review")) addFinding(findings, "info", "Tidak ada indikator kuat pada pemeriksaan statis", "Ini hanya pemeriksaan bentuk URL. Bukan verifikasi konfigurasi server, redirect allowlist, state, PKCE, atau keamanan akun.");
      return {
        ok:true,
        report:{
          schema:"brd-oauth-url-review/v1",
          checkedAt:new Date().toISOString(),
          origin:parsed.origin,
          path:parsed.pathname,
          queryParameterNames:[...new Set([...params.keys()])],
          findings,
          limitations:"Local static URL parsing only. No network request, account access, token validation, or server-side configuration test was performed."
        }
      };
    }

    analyze.addEventListener("click", () => {
      const checked = inspect(input.value);
      if (!checked.ok) { lastReport = null; setMessage(checked.error); return; }
      lastReport = checked.report;
      result.replaceChildren();
      const summary = document.createElement("p");
      const high = lastReport.findings.filter(f => f.severity === "high").length;
      const review = lastReport.findings.filter(f => f.severity === "review").length;
      summary.textContent = "Pemeriksaan selesai · " + high + " prioritas tinggi · " + review + " perlu ditinjau. Origin: " + lastReport.origin;
      result.append(summary);
      const list = document.createElement("ul");
      for (const finding of lastReport.findings) {
        const item = document.createElement("li");
        const title = document.createElement("strong");
        title.textContent = "[" + finding.severity.toUpperCase() + "] " + finding.title + ": ";
        item.append(title, document.createTextNode(finding.detail));
        list.append(item);
      }
      result.append(list);
    });
    clear.addEventListener("click", () => {
      input.value = "";
      lastReport = null;
      setMessage("Input dan hasil dibersihkan.");
    });
    exportButton.addEventListener("click", () => {
      if (!lastReport) { setMessage("Jalankan pemeriksaan sebelum mengekspor laporan."); return; }
      const blob = new Blob([JSON.stringify(lastReport, null, 2)], {type:"application/json"});
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "brd-oauth-url-review.json";
      document.body.append(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once:true});
  else init();
})();
