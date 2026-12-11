(() => {
  "use strict";
  const pages = ["home", "tools", "learn", "analysis", "about"];
  const labels = {id:{home:"Beranda",tools:"Tools",learn:"Belajar",analysis:"Analisis",about:"Tentang BRD"},en:{home:"Home",tools:"Tools",learn:"Learn",analysis:"Analysis",about:"About BRD"}};
  let language = "id";

  function translate() {
    const dictionary = window.BRD_STRINGS && window.BRD_STRINGS[language];
    if (!dictionary) return;
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = dictionary[node.dataset.i18n];
      if (typeof value === "string") node.textContent = value;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const value = dictionary[node.dataset.i18nPlaceholder];
      if (typeof value === "string") node.setAttribute("placeholder", value);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((node) => {
      const value = dictionary[node.dataset.i18nHtml];
      if (typeof value === "string") node.innerHTML = value;
    });
    document.getElementById("language-toggle").textContent = language === "id" ? "EN" : "ID";
    updateRoute();
    if (jwtInput && jwtInput.value.trim()) processJwt();
  }

  function updateRoute() {
    const requested = location.hash.replace(/^#/, "").toLowerCase();
    const page = pages.includes(requested) ? requested : "home";
    document.querySelectorAll("[data-page]").forEach((section) => {
      const active = section.dataset.page === page;
      section.classList.toggle("active", active);
      section.setAttribute("aria-hidden", String(!active));
    });
    document.querySelectorAll("[data-route]").forEach((link) => {
      const active = link.dataset.route === page;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    const title = document.getElementById("current-section");
    if (title) title.textContent = labels[language][page];
    document.title = labels[language][page] + " — BRD Cyber Team";
    if (document.getElementById("main")) document.getElementById("main").scrollTop = 0;
    window.scrollTo({top:0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  }

  const encoderInput = document.getElementById("encoder-input");
  const encoderOutput = document.getElementById("encoder-output");
  const encoderStatus = document.getElementById("encoder-status");
  const openEncoderTool = document.getElementById("open-encoder-tool");
  if (openEncoderTool) openEncoderTool.addEventListener("click", () => {
    const panel = document.getElementById("encoder-tool");
    if (panel) panel.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start"});
    if (encoderInput) encoderInput.focus({preventScroll:true});
  });
  let encoderMode = "base64-encode";

  function currentDictionary() {
    return window.BRD_STRINGS && window.BRD_STRINGS[language];
  }

  function bytesToBase64(bytes) {
    let binary = "";
    const chunkSize = 0x8000;
    for (let offset = 0; offset < bytes.length; offset += chunkSize) {
      const chunk = bytes.subarray(offset, offset + chunkSize);
      binary += String.fromCharCode(...chunk);
    }
    return btoa(binary);
  }

  function encodeBase64Utf8(value) {
    return bytesToBase64(new TextEncoder().encode(value));
  }

  function decodeBase64Utf8(value) {
    const compact = value.replace(/\s+/g, "");
    if (compact === "") return "";
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(compact)) throw new Error("invalid-base64");
    const unpadded = compact.replace(/=+$/, "");
    const padding = compact.length - unpadded.length;
    const remainder = unpadded.length % 4;
    if (remainder === 1 || (padding > 0 && (compact.length % 4 !== 0 || padding !== (4 - remainder)))) {
      throw new Error("invalid-base64");
    }
    const normalized = unpadded + "=".repeat((4 - remainder) % 4);
    if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(normalized)) {
      throw new Error("invalid-base64");
    }
    const binary = atob(normalized);
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    return new TextDecoder("utf-8", {fatal:true}).decode(bytes);
  }

  function processEncoder() {
    if (!encoderInput || !encoderOutput || !encoderStatus) return;
    const input = encoderInput.value;
    try {
      let result;
      switch (encoderMode) {
        case "base64-encode": result = encodeBase64Utf8(input); break;
        case "base64-decode": result = decodeBase64Utf8(input); break;
        case "url-encode": result = encodeURIComponent(input); break;
        case "url-decode": result = decodeURIComponent(input); break;
        default: throw new Error("unknown-mode");
      }
      encoderOutput.value = result;
      const dictionary = currentDictionary();
      encoderStatus.dataset.i18n = "encoderSuccess";
      encoderStatus.textContent = dictionary ? dictionary.encoderSuccess : "Selesai.";
    } catch (error) {
      encoderOutput.value = "";
      const dictionary = currentDictionary();
      encoderStatus.dataset.i18n = "encoderInvalid";
      encoderStatus.textContent = dictionary ? dictionary.encoderInvalid : "Input tidak valid.";
    }
  }

  document.querySelectorAll("[data-encoder-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      encoderMode = button.dataset.encoderMode;
      document.querySelectorAll("[data-encoder-mode]").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
        item.classList.toggle("button-primary", item === button);
      });
      if (encoderInput) encoderInput.focus();
    });
  });
  const encoderRun = document.getElementById("encoder-run");
  if (encoderRun) encoderRun.addEventListener("click", processEncoder);
  const encoderClear = document.getElementById("encoder-clear");
  if (encoderClear) encoderClear.addEventListener("click", () => {
    encoderInput.value = "";
    encoderOutput.value = "";
    encoderStatus.dataset.i18n = "encoderIdle";
    encoderStatus.textContent = currentDictionary().encoderIdle;
    encoderInput.focus();
  });

  const jwtInput = document.getElementById("jwt-input");
  const jwtHeader = document.getElementById("jwt-header");
  const jwtPayload = document.getElementById("jwt-payload");
  const jwtStatus = document.getElementById("jwt-status");
  const jwtTimeInfo = document.getElementById("jwt-time-info");
  const openJwtTool = document.getElementById("open-jwt-tool");
  if (openJwtTool) openJwtTool.addEventListener("click", () => {
    const panel = document.getElementById("jwt-tool");
    if (panel) panel.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start"});
    if (jwtInput) jwtInput.focus({preventScroll:true});
  });

  function decodeJwtJsonPart(segment) {
    if (!/^[A-Za-z0-9_-]+$/.test(segment) || segment.length % 4 === 1) throw new Error("invalid-jwt");
    const base64 = segment.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - segment.length % 4) % 4);
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    const value = JSON.parse(new TextDecoder("utf-8", {fatal:true}).decode(bytes));
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("invalid-jwt");
    return value;
  }

  function processJwt() {
    if (!jwtInput || !jwtHeader || !jwtPayload || !jwtStatus) return;
    try {
      const parts = jwtInput.value.trim().split(".");
      if (parts.length !== 3 || !parts[0] || !parts[1] || (parts[2] && (!/^[A-Za-z0-9_-]+$/.test(parts[2]) || parts[2].length % 4 === 1))) {
        throw new Error("invalid-jwt");
      }
      const header = decodeJwtJsonPart(parts[0]);
      const payload = decodeJwtJsonPart(parts[1]);
      jwtHeader.value = JSON.stringify(header, null, 2);
      jwtPayload.value = JSON.stringify(payload, null, 2);
      const dictionary = currentDictionary();
      const timeLabels = [];
      ["exp", "iat", "nbf"].forEach((claim) => {
        if (Object.prototype.hasOwnProperty.call(payload, claim)) {
          const value = payload[claim];
          const date = typeof value === "number" && Number.isFinite(value) ? new Date(value * 1000) : null;
          const formatted = date && Number.isFinite(date.getTime())
            ? new Intl.DateTimeFormat(language === "id" ? "id-ID" : "en-US", {dateStyle:"medium", timeStyle:"medium", timeZone:"UTC"}).format(date) + " UTC"
            : (dictionary ? dictionary.jwtInvalidTime : "invalid timestamp");
          const label = dictionary ? dictionary["jwt" + claim.toUpperCase()] : claim;
          timeLabels.push(label + ": " + formatted);
        }
      });
      jwtTimeInfo.textContent = timeLabels.length ? timeLabels.join(" · ") : (dictionary ? dictionary.jwtNoTimeClaims : "No exp, iat, or nbf claims found.");
      jwtStatus.dataset.i18n = "jwtSuccess";
      jwtStatus.textContent = dictionary ? dictionary.jwtSuccess : "Header and payload decoded.";
    } catch (error) {
      jwtHeader.value = "";
      jwtPayload.value = "";
      jwtTimeInfo.textContent = "";
      jwtStatus.dataset.i18n = "jwtInvalid";
      const dictionary = currentDictionary();
      jwtStatus.textContent = dictionary ? dictionary.jwtInvalid : "Invalid JWT format or JSON.";
    }
  }

  const jwtRun = document.getElementById("jwt-run");
  if (jwtRun) jwtRun.addEventListener("click", processJwt);
  const jwtClear = document.getElementById("jwt-clear");
  if (jwtClear) jwtClear.addEventListener("click", () => {
    jwtInput.value = "";
    jwtHeader.value = "";
    jwtPayload.value = "";
    jwtTimeInfo.textContent = "";
    jwtStatus.dataset.i18n = "jwtIdle";
    jwtStatus.textContent = currentDictionary().jwtIdle;
    jwtInput.focus();
  });

  const passwordLength = document.getElementById("password-length");
  const passwordOutput = document.getElementById("password-output");
  const passwordStatus = document.getElementById("password-status");
  const openPasswordTool = document.getElementById("open-password-tool");
  if (openPasswordTool) openPasswordTool.addEventListener("click", () => {
    const panel = document.getElementById("password-tool");
    if (panel) panel.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start"});
    if (passwordLength) passwordLength.focus({preventScroll:true});
  });

  function secureRandomIndex(max) {
    const limit = Math.floor(256 / max) * max;
    const sample = new Uint8Array(1);
    while (true) {
      window.crypto.getRandomValues(sample);
      if (sample[0] < limit) return sample[0] % max;
    }
  }

  function generatePassword() {
    if (!passwordLength || !passwordOutput || !passwordStatus) return;
    passwordOutput.value = "";
    const dictionary = currentDictionary();
    try {
      const length = Number(passwordLength.value);
      if (!Number.isInteger(length) || length < 8 || length > 128) throw new Error("invalid-length");
      if (!window.crypto || typeof window.crypto.getRandomValues !== "function") throw new Error("crypto-unavailable");
      const groups = [];
      if (document.getElementById("password-uppercase").checked) groups.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
      if (document.getElementById("password-lowercase").checked) groups.push("abcdefghijklmnopqrstuvwxyz");
      if (document.getElementById("password-digits").checked) groups.push("0123456789");
      if (document.getElementById("password-symbols").checked) groups.push("!@#$%^&*()-_=+[]{}:,.?");
      if (groups.length === 0) throw new Error("no-character-set");
      const pool = groups.join("");
      const characters = groups.map((group) => group[secureRandomIndex(group.length)]);
      while (characters.length < length) characters.push(pool[secureRandomIndex(pool.length)]);
      for (let i = characters.length - 1; i > 0; i--) {
        const j = secureRandomIndex(i + 1);
        [characters[i], characters[j]] = [characters[j], characters[i]];
      }
      passwordOutput.value = characters.join("");
      passwordStatus.dataset.i18n = "passwordSuccess";
      passwordStatus.textContent = dictionary ? dictionary.passwordSuccess : "Password generated.";
    } catch (error) {
      passwordStatus.dataset.i18n = "passwordInvalid";
      passwordStatus.textContent = dictionary ? dictionary.passwordInvalid : "Check length and character options.";
    }
  }

  const passwordGenerate = document.getElementById("password-generate");
  if (passwordGenerate) passwordGenerate.addEventListener("click", generatePassword);
  const passwordClear = document.getElementById("password-clear");
  if (passwordClear) passwordClear.addEventListener("click", () => {
    passwordOutput.value = "";
    passwordStatus.dataset.i18n = "passwordIdle";
    passwordStatus.textContent = currentDictionary().passwordIdle;
    passwordLength.focus();
  });

  const hashAlgorithm = document.getElementById("hash-algorithm");
  const hashSource = document.getElementById("hash-source");
  const hashTextWrap = document.getElementById("hash-text-wrap");
  const hashFileWrap = document.getElementById("hash-file-wrap");
  const hashText = document.getElementById("hash-text");
  const hashFile = document.getElementById("hash-file");
  const hashOutput = document.getElementById("hash-output");
  const hashStatus = document.getElementById("hash-status");
  const hashRun = document.getElementById("hash-run");
  const openHashTool = document.getElementById("open-hash-tool");
  if (openHashTool) openHashTool.addEventListener("click", () => {
    const panel = document.getElementById("hash-tool");
    if (panel) panel.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start"});
    if (hashAlgorithm) hashAlgorithm.focus({preventScroll:true});
  });

  if (hashSource) hashSource.addEventListener("change", () => {
    const useFile = hashSource.value === "file";
    hashTextWrap.hidden = useFile;
    hashFileWrap.hidden = !useFile;
  });

  async function processHash() {
    if (!hashAlgorithm || !hashSource || !hashOutput || !hashStatus || !hashRun) return;
    hashOutput.value = "";
    const dictionary = currentDictionary();
    hashRun.disabled = true;
    hashStatus.dataset.i18n = "hashWorking";
    hashStatus.textContent = dictionary ? dictionary.hashWorking : "Calculating...";
    try {
      if (!window.crypto || !window.crypto.subtle || typeof window.crypto.subtle.digest !== "function") {
        throw new Error("crypto-unavailable");
      }
      const algorithm = hashAlgorithm.value;
      if (!["SHA-1", "SHA-256", "SHA-384", "SHA-512"].includes(algorithm)) throw new Error("invalid-algorithm");
      let data;
      if (hashSource.value === "file") {
        const file = hashFile.files && hashFile.files[0];
        if (!file) throw new Error("missing-file");
        data = await file.arrayBuffer();
      } else {
        data = new TextEncoder().encode(hashText.value);
      }
      const digest = await window.crypto.subtle.digest(algorithm, data);
      hashOutput.value = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
      hashStatus.dataset.i18n = "hashSuccess";
      hashStatus.textContent = dictionary ? dictionary.hashSuccess : "Hash complete.";
    } catch (error) {
      hashOutput.value = "";
      hashStatus.dataset.i18n = "hashInvalid";
      hashStatus.textContent = dictionary ? dictionary.hashInvalid : "Could not calculate hash. Check the input and browser support.";
    } finally {
      hashRun.disabled = false;
    }
  }

  const hashClear = document.getElementById("hash-clear");
  if (hashRun) hashRun.addEventListener("click", processHash);
  if (hashClear) hashClear.addEventListener("click", () => {
    hashText.value = "";
    hashFile.value = "";
    hashOutput.value = "";
    hashSource.value = "text";
    hashTextWrap.hidden = false;
    hashFileWrap.hidden = true;
    hashStatus.dataset.i18n = "hashIdle";
    hashStatus.textContent = currentDictionary().hashIdle;
    hashAlgorithm.focus();
  });

  document.getElementById("language-toggle").addEventListener("click", () => {
    language = language === "id" ? "en" : "id";
    translate();
  });
  window.addEventListener("hashchange", updateRoute);
  document.getElementById("year").textContent = String(new Date().getFullYear());
  translate();
})();