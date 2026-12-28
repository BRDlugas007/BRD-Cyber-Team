(() => {
  "use strict";
  const STORAGE_KEY = "brd_sensitive_session_v1";
  const SALT = "QlJELUN5YmVyLVRlYW0tc2Vuc2ktMjAyNi12MQ==";
  const EXPECTED = "mSGzFYFrQRR5bf0eMIMSQsGdllMK4JiC2o5e/mDJCUg=";
  const ITERATIONS = 310000;
  let requestedRoute = "account-audit";

  const decode = (value) => Uint8Array.from(atob(value), (char) => char.charCodeAt(0));
  const encode = (value) => btoa(String.fromCharCode(...new Uint8Array(value)));
  const unlocked = () => {
    try { return sessionStorage.getItem(STORAGE_KEY) === "unlocked"; }
    catch (_) { return false; }
  };
  const root = document.createElement("div");
  root.className = "brd-gate-backdrop";
  root.hidden = true;
  root.innerHTML = '<section class="brd-gate-card" role="dialog" aria-modal="true" aria-labelledby="brd-gate-title"><span class="brd-gate-kicker">BRD / RESTRICTED ACCESS</span><div class="brd-gate-mark" aria-hidden="true">◆</div><h2 id="brd-gate-title">Indonesian Cyber Security</h2><p>Area sensitif BRD dikunci. Masukkan sandi untuk melanjutkan.</p><form id="brd-gate-form"><label for="brd-gate-password">Sandi akses</label><input id="brd-gate-password" type="password" autocomplete="current-password" required maxlength="128"><button class="button button-primary" type="submit">Buka akses</button><p class="brd-gate-error" id="brd-gate-error" role="alert" aria-live="polite"></p></form><button class="brd-gate-cancel" id="brd-gate-cancel" type="button">Kembali ke beranda</button><small>Akses ini hanya berlaku selama sesi tab browser.</small></section>';
  document.body.appendChild(root);

  const form = root.querySelector("#brd-gate-form");
  const input = root.querySelector("#brd-gate-password");
  const error = root.querySelector("#brd-gate-error");
  const lockButton = document.createElement("button");
  lockButton.type = "button";
  lockButton.className = "brd-lock-button";
  lockButton.textContent = "Kunci tools";
  lockButton.hidden = true;
  lockButton.setAttribute("aria-label", "Kunci tools sensitif");
  const topActions = document.querySelector(".top-actions");
  if (topActions) topActions.insertBefore(lockButton, topActions.firstChild);

  function show(route) {
    requestedRoute = route || "account-audit";
    root.hidden = false;
    error.textContent = "";
    input.value = "";
    window.setTimeout(() => input.focus(), 0);
  }
  function hide() { root.hidden = true; }
  function syncButton() { lockButton.hidden = !unlocked(); }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    error.textContent = "";
    const password = input.value;
    if (!password || !window.crypto || !window.crypto.subtle) {
      error.textContent = "Browser tidak mendukung pemeriksaan sandi ini.";
      return;
    }
    const submit = form.querySelector("button[type='submit']");
    submit.disabled = true;
    submit.textContent = "Memeriksa…";
    try {
      const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
      const bits = await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:decode(SALT),iterations:ITERATIONS}, material, 256);
      if (encode(bits) !== EXPECTED) {
        error.textContent = "Sandi salah. Akses tetap terkunci.";
        input.select();
        return;
      }
      try { sessionStorage.setItem(STORAGE_KEY, "unlocked"); } catch (_) {}
      hide();
      syncButton();
      location.hash = "#" + requestedRoute;
    } catch (_) {
      error.textContent = "Pemeriksaan sandi gagal. Coba lagi.";
    } finally {
      submit.disabled = false;
      submit.textContent = "Buka akses";
    }
  });

  root.querySelector("#brd-gate-cancel").addEventListener("click", () => {
    hide();
    location.hash = "#home";
  });
  lockButton.addEventListener("click", () => {
    try { sessionStorage.removeItem(STORAGE_KEY); } catch (_) {}
    syncButton();
    hide();
    location.hash = "#home";
  });
  window.BRDSensitiveGate = { isUnlocked: unlocked, show, syncButton };
  syncButton();
})();