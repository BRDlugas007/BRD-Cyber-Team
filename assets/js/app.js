(() => {
  "use strict";
  const pages = ["home", "tools", "learn", "analysis", "account-audit", "account-defense", "footprint", "about"];
  const toolCategories = ["encoding-token", "password-crypto", "qr-intelligence", "image-privacy", "threat-analysis"];
  const labels = {id:{home:"Beranda",tools:"Tools",learn:"Belajar",analysis:"Analisis","account-audit":"Account Audit","account-defense":"Account Defense Lab",footprint:"Footprint",about:"Tentang BRD"},en:{home:"Home",tools:"Tools",learn:"Learn",analysis:"Analysis","account-audit":"Account Audit","account-defense":"Account Defense Lab",footprint:"Footprint",about:"About BRD"}};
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
    if ((requested === "account-audit" || requested === "account-defense") && window.BRDSensitiveGate && !window.BRDSensitiveGate.isUnlocked()) {
      window.BRDSensitiveGate.show(requested);
      history.replaceState(null, "", location.pathname + location.search + "#home");
      return;
    }
    if (window.BRDSensitiveGate) window.BRDSensitiveGate.syncButton();
    const isToolCategory = toolCategories.includes(requested);
    const page = pages.includes(requested) ? requested : (isToolCategory ? "tools" : "home");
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
    const categoryLinks = document.querySelectorAll(".category-nav .category-link");
    const selectedCategory = isToolCategory ? requested : "tools";
    const groups = document.querySelectorAll(".page-view[data-page='tools'] .tool-group");
    let visibleTools = 0;
    groups.forEach((group) => {
      const count = group.querySelectorAll(".tool-card").length;
      const visible = selectedCategory === "tools" || group.id === selectedCategory;
      group.hidden = !visible;
      if (visible) visibleTools += count;
      const countNode = group.querySelector("[data-group-count]");
      if (countNode) countNode.textContent = count + " " + (language === "id" ? "TOOLS" : "TOOLS");
    });
    const catalogCount = document.getElementById("catalog-count");
    if (catalogCount) catalogCount.textContent = visibleTools + " " + (language === "id" ? "TOOLS" : "TOOLS") + " · " + (selectedCategory === "tools" ? groups.length : 1) + " " + (language === "id" ? "KATEGORI" : "CATEGORY");
    categoryLinks.forEach((link) => {
      const target = link.getAttribute("href").replace(/^#/, "").toLowerCase();
      const active = target === selectedCategory;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    if (document.getElementById("main")) document.getElementById("main").scrollTop = 0;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (isToolCategory) {
      const target = document.getElementById(requested);
      if (target) target.scrollIntoView({behavior, block:"start"});
    } else {
      window.scrollTo({top:0, behavior});
    }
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


  const qrGenInput = document.getElementById("qr-generator-input");
  const qrGenPreview = document.getElementById("qr-generator-preview");
  const qrGenDownload = document.getElementById("qr-generator-download");
  const qrGenStatus = document.getElementById("qr-generator-status");
  const qrGenRun = document.getElementById("qr-generator-run");
  if (document.getElementById("open-qr-generator-tool")) document.getElementById("open-qr-generator-tool").addEventListener("click", () => {
    document.getElementById("qr-generator-tool").scrollIntoView({behavior:"smooth",block:"start"});
    qrGenInput.focus({preventScroll:true});
  });
  if (qrGenRun) qrGenRun.addEventListener("click", () => {
    qrGenPreview.hidden = true; qrGenDownload.hidden = true;
    try {
      const value = qrGenInput.value.trim();
      if (!value || value.length > 1500 || typeof window.qrcode !== "function") throw new Error("invalid");
      if (!window.qrcode.stringToBytesFuncs || !window.qrcode.stringToBytesFuncs["UTF-8"]) throw new Error("utf8-unavailable");
      window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs["UTF-8"];
      const qr = window.qrcode(0, "M");
      qr.addData(value, "Byte"); qr.make();
      const modules = qr.getModuleCount(), cell = 6, margin = 24, size = modules * cell + margin * 2;
      const canvas = document.createElement("canvas"); canvas.width = size; canvas.height = size;
      const context = canvas.getContext("2d"); if (!context) throw new Error("canvas-unavailable");
      context.fillStyle = "#ffffff"; context.fillRect(0, 0, size, size);
      context.fillStyle = "#000000";
      for (let row = 0; row < modules; row++) for (let col = 0; col < modules; col++) {
        if (qr.isDark(row, col)) context.fillRect(margin + col * cell, margin + row * cell, cell, cell);
      }
      const dataUrl = canvas.toDataURL("image/png");
      qrGenPreview.src = dataUrl; qrGenPreview.alt = "Generated QR Code";
      qrGenPreview.hidden = false; qrGenDownload.href = dataUrl; qrGenDownload.hidden = false;
      qrGenStatus.dataset.i18n = "qrGenSuccess"; qrGenStatus.textContent = currentDictionary().qrGenSuccess;
    } catch (error) {
      qrGenStatus.dataset.i18n = "qrGenInvalid"; qrGenStatus.textContent = currentDictionary().qrGenInvalid;
    }
  });
  document.getElementById("qr-generator-clear").addEventListener("click", () => {
    qrGenInput.value = ""; qrGenPreview.removeAttribute("src"); qrGenPreview.hidden = true; qrGenDownload.removeAttribute("href"); qrGenDownload.hidden = true;
    qrGenStatus.dataset.i18n = "qrGenIdle"; qrGenStatus.textContent = currentDictionary().qrGenIdle;
  });

  const exifFile = document.getElementById("exif-file");
  const exifOutput = document.getElementById("exif-output");
  const exifStatus = document.getElementById("exif-status");
  if (document.getElementById("open-exif-tool")) document.getElementById("open-exif-tool").addEventListener("click", () => {
    document.getElementById("exif-tool").scrollIntoView({behavior:"smooth",block:"start"}); exifFile.focus({preventScroll:true});
  });
  function readExif(arrayBuffer) {
    const view = new DataView(arrayBuffer);
    const length = view.byteLength;
    if (length < 4 || view.getUint16(0, false) !== 0xFFD8) throw new Error("not-jpeg");
    let tiff = -1;
    for (let offset = 2; offset + 4 <= length;) {
      if (view.getUint8(offset) !== 0xFF) throw new Error("bad-jpeg");
      while (offset < length && view.getUint8(offset) === 0xFF) offset++;
      const marker = view.getUint8(offset++);
      if (marker === 0xD9 || marker === 0xDA) break;
      if (marker === 0x01 || (marker >= 0xD0 && marker <= 0xD7)) continue;
      if (offset + 2 > length) throw new Error("bad-jpeg");
      const segmentLength = view.getUint16(offset, false);
      if (segmentLength < 2 || offset + segmentLength > length) throw new Error("bad-jpeg");
      const dataStart = offset + 2;
      if (marker === 0xE1 && segmentLength >= 8 &&
          view.getUint8(dataStart) === 0x45 && view.getUint8(dataStart+1) === 0x78 &&
          view.getUint8(dataStart+2) === 0x69 && view.getUint8(dataStart+3) === 0x66 &&
          view.getUint8(dataStart+4) === 0 && view.getUint8(dataStart+5) === 0) { tiff = dataStart + 6; break; }
      offset += segmentLength;
    }
    if (tiff < 0 || tiff + 8 > length) return null;
    const order = view.getUint16(tiff, false);
    const little = order === 0x4949;
    if (!little && order !== 0x4D4D) throw new Error("bad-tiff");
    const u16 = (p) => { if (p < tiff || p+2 > length) throw new Error("bad-tiff"); return view.getUint16(p,little); };
    const u32 = (p) => { if (p < tiff || p+4 > length) throw new Error("bad-tiff"); return view.getUint32(p,little); };
    if (u16(tiff+2) !== 42) throw new Error("bad-tiff");
    const types = {1:1,2:1,3:2,4:4,5:8,7:1,9:4,10:8};
    function ifd(rel) {
      const start = tiff + rel;
      const count = u16(start);
      if (count > 4096 || start + 2 + count*12 + 4 > length) throw new Error("bad-ifd");
      const entries = new Map();
      for (let i=0;i<count;i++) {
        const p=start+2+i*12, tag=u16(p), type=u16(p+2), n=u32(p+4), unit=types[type];
        if (!unit || n > 1000000) continue;
        const bytes=n*unit, data=bytes<=4 ? p+8 : tiff+u32(p+8);
        if (data < tiff || data+bytes > length) continue;
        entries.set(tag,{type,count:n,data});
      }
      return entries;
    }
    function ascii(e) {
      if (!e || e.type!==2) return "";
      let out="";
      for(let i=0;i<Math.min(e.count,256);i++){const ch=view.getUint8(e.data+i);if(ch===0)break;out+=String.fromCharCode(ch);}
      return out.trim();
    }
    function nums(e) {
      if(!e || e.type!==5) return [];
      const out=[];
      for(let i=0;i<Math.min(e.count,3);i++){const n=u32(e.data+i*8),d=u32(e.data+i*8+4);out.push(d?n/d:null);}
      return out;
    }
    const root=ifd(u32(tiff+4));
    const exifPtr=root.get(0x8769),gpsPtr=root.get(0x8825);
    const exif=exifPtr ? ifd(u32(exifPtr.data)) : new Map();
    const gps=gpsPtr ? ifd(u32(gpsPtr.data)) : new Map();
    const rows=[];
    const add=(label,value)=>{if(value!=="" && value!==null && value!==undefined) rows.push(label+": "+value);};
    add("Make",ascii(root.get(0x010F))); add("Model",ascii(root.get(0x0110)));
    add("DateTime",ascii(root.get(0x0132))); add("DateTimeOriginal",ascii(exif.get(0x9003)));
    add("DateTimeDigitized",ascii(exif.get(0x9004))); add("Software",ascii(root.get(0x0131)));
    const orient=root.get(0x0112); if(orient && orient.type===3) add("Orientation",u16(orient.data));
    const lat=nums(gps.get(2)),lon=nums(gps.get(4));
    if(lat.length===3 && lon.length===3 && lat.every(Number.isFinite) && lon.every(Number.isFinite)) {
      let latDec=lat[0]+lat[1]/60+lat[2]/3600,lonDec=lon[0]+lon[1]/60+lon[2]/3600;
      if(ascii(gps.get(1)).toUpperCase()==="S") latDec=-latDec;
      if(ascii(gps.get(3)).toUpperCase()==="W") lonDec=-lonDec;
      add("GPS latitude",latDec.toFixed(6)); add("GPS longitude",lonDec.toFixed(6));
    }
    return rows;
  }
  document.getElementById("exif-run").addEventListener("click", async () => {
    exifOutput.value="";
    const file=exifFile.files && exifFile.files[0];
    if(!file||file.type!=="image/jpeg"||file.size>15*1024*1024){exifStatus.dataset.i18n="exifInvalid";exifStatus.textContent=currentDictionary().exifInvalid;return;}
    try {
      const rows=readExif(await file.arrayBuffer());
      if(rows===null){exifStatus.dataset.i18n="exifNoData";exifStatus.textContent=currentDictionary().exifNoData;return;}
      exifOutput.value=rows.length ? rows.join("\n") : currentDictionary().exifNoData;
      exifStatus.dataset.i18n="exifSuccess";exifStatus.textContent=currentDictionary().exifSuccess;
    } catch(error) { exifOutput.value="";exifStatus.dataset.i18n="exifInvalid";exifStatus.textContent=currentDictionary().exifInvalid; }
  });
  document.getElementById("exif-clear").addEventListener("click",()=>{
    exifFile.value="";exifOutput.value="";exifStatus.dataset.i18n="exifIdle";exifStatus.textContent=currentDictionary().exifIdle;
  });

  function removeWebpIccProfile(buffer) {
    const bytes=new Uint8Array(buffer);
    if(bytes.length<20||String.fromCharCode(...bytes.subarray(0,4))!=="RIFF"||String.fromCharCode(...bytes.subarray(8,12))!=="WEBP") return null;
    const view=new DataView(buffer),chunks=[];
    let offset=12,removed=false;
    while(offset+8<=bytes.length){
      const type=String.fromCharCode(...bytes.subarray(offset,offset+4));
      const size=view.getUint32(offset+4,true),end=offset+8+size;
      if(end>bytes.length) return null;
      if(type==="ICCP"){removed=true;}
      else {
        const chunk=bytes.slice(offset,end+(size&1));
        if(type==="VP8X"&&size>=1) chunk[8]&=~0x20;
        chunks.push(chunk);
      }
      offset=end+(size&1);
    }
    if(!removed||offset!==bytes.length) return null;
    const total=12+chunks.reduce((sum,chunk)=>sum+chunk.length,0);
    const output=new Uint8Array(total),outView=new DataView(output.buffer);
    output.set(bytes.subarray(0,12),0);
    let cursor=12;
    for(const chunk of chunks){output.set(chunk,cursor);cursor+=chunk.length;}
    outView.setUint32(4,total-8,true);
    return new Blob([output],{type:"image/webp"});
  }

  async function loadCleanerImage(file,mime) {
    const decodeBlob=async(blob)=>{
      if(typeof createImageBitmap==="function"){
        try{
          const bitmap=await createImageBitmap(blob);
          if(bitmap.width&&bitmap.height) return {image:bitmap,width:bitmap.width,height:bitmap.height,bitmap:true};
          bitmap.close();
        }catch(error){}
      }
      const url=URL.createObjectURL(blob);
      try{
        const img=new Image();
        await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error("image-decode-failed"));img.src=url;});
        if(!img.naturalWidth||!img.naturalHeight) throw new Error("image-decode-failed");
        return {image:img,width:img.naturalWidth,height:img.naturalHeight,bitmap:false};
      }finally{URL.revokeObjectURL(url);}
    };
    try{return await decodeBlob(file);}
    catch(error){
      if(mime!=="image/webp") throw error;
      const normalized=removeWebpIccProfile(await file.arrayBuffer());
      if(!normalized) throw error;
      return await decodeBlob(normalized);
    }
  }

  const cleanerFile=document.getElementById("cleaner-file"),cleanerPreview=document.getElementById("cleaner-preview");
  const cleanerDownload=document.getElementById("cleaner-download"),cleanerStatus=document.getElementById("cleaner-status");
  let cleanerObjectUrl="";
  if(document.getElementById("open-metadata-cleaner-tool")) document.getElementById("open-metadata-cleaner-tool").addEventListener("click",()=>{
    document.getElementById("metadata-cleaner-tool").scrollIntoView({behavior:"smooth",block:"start"});cleanerFile.focus({preventScroll:true});
  });
  document.getElementById("cleaner-run").addEventListener("click",async()=>{
    cleanerPreview.hidden=true;cleanerDownload.hidden=true;
    const file=cleanerFile.files&&cleanerFile.files[0];
    let stage="validate";
    const showCleanerError=(key)=>{cleanerStatus.dataset.i18n=key;cleanerStatus.textContent=currentDictionary()[key];};
    if(!file||file.size===0){showCleanerError("cleanerEmpty");return;}
    if(file.size>15*1024*1024){showCleanerError("cleanerTooLarge");return;}
    try {
      const header=new Uint8Array(await file.slice(0,12).arrayBuffer());
      const isJpeg=header.length>=3&&header[0]===0xff&&header[1]===0xd8&&header[2]===0xff;
      const isPng=header.length>=8&&header[0]===0x89&&header[1]===0x50&&header[2]===0x4e&&header[3]===0x47&&header[4]===0x0d&&header[5]===0x0a&&header[6]===0x1a&&header[7]===0x0a;
      const isWebp=header.length>=12&&header[0]===0x52&&header[1]===0x49&&header[2]===0x46&&header[3]===0x46&&header[8]===0x57&&header[9]===0x45&&header[10]===0x42&&header[11]===0x50;
      const mime=isJpeg?"image/jpeg":isPng?"image/png":isWebp?"image/webp":"";
      if(!mime) throw new Error("unsupported-image-signature");
      stage="decode";
      const decoded=await loadCleanerImage(file,mime);
      const img=decoded.image;
      const width=decoded.width,height=decoded.height;
      if(!width||!height) throw new Error("image-decode-failed");
      if(width>10000||height>10000||width*height>40000000) throw new Error("image-dimensions-too-large");
      stage="canvas";
      const canvas=document.createElement("canvas");canvas.width=width;canvas.height=height;
      const ctx=canvas.getContext("2d");if(!ctx) throw new Error("canvas-unavailable");
      ctx.drawImage(img,0,0);
      if(decoded.bitmap) img.close();
      stage="export";
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,mime,mime==="image/jpeg"?0.92:undefined));
      if(!blob) throw new Error("encode-failed");
      if(cleanerObjectUrl) URL.revokeObjectURL(cleanerObjectUrl);
      cleanerObjectUrl=URL.createObjectURL(blob);
      cleanerPreview.src=cleanerObjectUrl;cleanerPreview.hidden=false;
      const actualMime=blob.type||mime;const ext=actualMime==="image/png"?"png":actualMime==="image/webp"?"webp":"jpg";
      cleanerDownload.href=cleanerObjectUrl;cleanerDownload.download=(file.name.replace(/\.[^.]+$/,"")||"image")+"-cleaned."+ext;cleanerDownload.hidden=false;
      cleanerStatus.dataset.i18n="cleanerSuccess";cleanerStatus.textContent=currentDictionary().cleanerSuccess;
    } catch(error) {
      const code=error&&error.message||"unknown";
      const key=code==="unsupported-image-signature"?"cleanerUnsupported":code==="image-dimensions-too-large"?"cleanerDimensions":code==="canvas-unavailable"?"cleanerCanvas":stage==="decode"?"cleanerDecode":stage==="export"?"cleanerExport":stage==="canvas"?"cleanerCanvas":"cleanerUnknown";
      showCleanerError(key);
      console.warn("BRD Metadata Cleaner:",stage,code);
    }
    finally {}
  });
  document.getElementById("cleaner-clear").addEventListener("click",()=>{
    cleanerFile.value="";cleanerPreview.removeAttribute("src");cleanerPreview.hidden=true;cleanerDownload.removeAttribute("href");cleanerDownload.hidden=true;
    if(cleanerObjectUrl){URL.revokeObjectURL(cleanerObjectUrl);cleanerObjectUrl="";}
    cleanerStatus.dataset.i18n="cleanerIdle";cleanerStatus.textContent=currentDictionary().cleanerIdle;
  });

  const qrReaderFile=document.getElementById("qr-reader-file"),qrReaderOutput=document.getElementById("qr-reader-output"),qrReaderStatus=document.getElementById("qr-reader-status");
  if(document.getElementById("open-qr-reader-tool")) document.getElementById("open-qr-reader-tool").addEventListener("click",()=>{
    document.getElementById("qr-reader-tool").scrollIntoView({behavior:"smooth",block:"start"});qrReaderFile.focus({preventScroll:true});
  });
  document.getElementById("qr-reader-run").addEventListener("click",async()=>{
    qrReaderOutput.value="";
    const file=qrReaderFile.files&&qrReaderFile.files[0];
    if(!file||file.size===0||file.size>15*1024*1024){qrReaderStatus.dataset.i18n="qrReaderInvalid";qrReaderStatus.textContent=currentDictionary().qrReaderInvalid;return;}
    let canvas=null,decoded=null;
    try {
      if(typeof window.jsQR!=="function") throw new Error("decoder-unavailable");
      const header=new Uint8Array(await file.slice(0,12).arrayBuffer());
      const isJpeg=header.length>=3&&header[0]===0xff&&header[1]===0xd8&&header[2]===0xff;
      const isPng=header.length>=8&&header[0]===0x89&&header[1]===0x50&&header[2]===0x4e&&header[3]===0x47&&header[4]===0x0d&&header[5]===0x0a&&header[6]===0x1a&&header[7]===0x0a;
      const isWebp=header.length>=12&&header[0]===0x52&&header[1]===0x49&&header[2]===0x46&&header[3]===0x46&&header[8]===0x57&&header[9]===0x45&&header[10]===0x42&&header[11]===0x50;
      const mime=isJpeg?"image/jpeg":isPng?"image/png":isWebp?"image/webp":"";
      if(!mime) throw new Error("unsupported-image-signature");
      decoded=await loadCleanerImage(file,mime);
      const img=decoded.image,width0=decoded.width,height0=decoded.height;
      if(!width0||!height0||width0>10000||height0>10000||width0*height0>40000000)throw new Error("image-too-large");
      const scale=Math.min(1,1600/Math.max(width0,height0));
      const width=Math.max(1,Math.round(width0*scale)),height=Math.max(1,Math.round(height0*scale));
      canvas=document.createElement("canvas");canvas.width=width;canvas.height=height;
      const ctx=canvas.getContext("2d",{willReadFrequently:true});if(!ctx)throw new Error("canvas-unavailable");
      ctx.drawImage(img,0,0,width,height);
      if(decoded.bitmap){img.close();decoded=null;}
      const imageData=ctx.getImageData(0,0,width,height);
      const result=window.jsQR(imageData.data,width,height,{inversionAttempts:"attemptBoth"});
      if(!result){qrReaderStatus.dataset.i18n="qrReaderNotFound";qrReaderStatus.textContent=currentDictionary().qrReaderNotFound;}
      else {qrReaderOutput.value=result.data;qrReaderStatus.dataset.i18n="qrReaderSuccess";qrReaderStatus.textContent=currentDictionary().qrReaderSuccess;}
    } catch(error) {
      qrReaderOutput.value="";
      qrReaderStatus.dataset.i18n="qrReaderInvalid";
      qrReaderStatus.textContent=currentDictionary().qrReaderInvalid;
      console.warn("BRD QR Reader:",error&&error.message||"unknown");
    } finally {
      if(decoded&&decoded.bitmap) decoded.image.close();
      if(canvas){canvas.width=0;canvas.height=0;}
    }
  });
  document.getElementById("qr-reader-clear").addEventListener("click",()=>{
    qrReaderFile.value="";qrReaderOutput.value="";qrReaderStatus.dataset.i18n="qrReaderIdle";qrReaderStatus.textContent=currentDictionary().qrReaderIdle;
  });


  // Phase D1: URL anatomy and explainable attention indicators.
  const urlInput=document.getElementById("url-analyzer-input"),urlOutput=document.getElementById("url-analyzer-output"),urlStatus=document.getElementById("url-analyzer-status");
  const openUrlTool=document.getElementById("open-url-analyzer");
  if(openUrlTool) openUrlTool.addEventListener("click",()=>{document.getElementById("url-analyzer-tool").scrollIntoView({behavior:"smooth",block:"start"});urlInput.focus({preventScroll:true});});
  function analyzeBrdUrl(){
    urlOutput.value="";
    const raw=urlInput.value.trim(),d=currentDictionary();
    if(!raw||raw.length>8192){urlStatus.dataset.i18n="urlAnalyzerInvalid";urlStatus.textContent=d.urlAnalyzerInvalid;return;}
    try{
      const parsed=new URL(raw);
      if(!["http:","https:"].includes(parsed.protocol)) throw new Error("unsupported-scheme");
      const findings=[];let score=0;
      const add=(points,key)=>{score=Math.min(100,score+points);findings.push("+ "+points+" — "+d[key]);};
      if(parsed.protocol!=="https:")add(10,"urlFlagHttp");
      if(parsed.username||parsed.password)add(25,"urlFlagCredentials");
      if(/^xn--|\.xn--|xn--/i.test(parsed.hostname))add(15,"urlFlagIdn");
      if(/^\d{1,3}(?:\.\d{1,3}){3}$/.test(parsed.hostname)&&parsed.hostname.split(".").every(x=>Number(x)<=255))add(15,"urlFlagIp");
      if(parsed.port)add(10,"urlFlagPort");
      if(["bit.ly","tinyurl.com","t.co","is.gd","cutt.ly","tiny.cc"].includes(parsed.hostname.toLowerCase()))add(10,"urlFlagShortener");
      const params=Array.from(parsed.searchParams.entries()).map(([k,v])=>"  "+k+" = "+v);
      const level=score>=70?d.urlLevelVeryHigh:score>=40?d.urlLevelHigh:score>=20?d.urlLevelAttention:d.urlLevelLow;
      const lines=[d.urlResultHeading, d.urlScore+": "+score+"/100 ("+level+")", "",d.urlParts,
        "Protocol: "+parsed.protocol,"Hostname: "+parsed.hostname,"Port: "+(parsed.port||d.urlDefaultPort),
        "Username: "+(parsed.username||"—"),"Password: "+(parsed.password?d.urlPresent:d.urlAbsent),
        "Path: "+(parsed.pathname||"/"),"Query: "+(params.length?params.length+" "+d.urlParameters:d.urlNoParameters),...params,
        "Fragment: "+(parsed.hash||"—"),"",d.urlFindings];
      lines.push(...(findings.length?findings:[d.urlNoFlags]));
      lines.push("",d.urlHeuristicNote);
      urlOutput.value=lines.join("\n");urlStatus.dataset.i18n="urlAnalyzerSuccess";urlStatus.textContent=d.urlAnalyzerSuccess;
    }catch(error){urlStatus.dataset.i18n="urlAnalyzerInvalid";urlStatus.textContent=d.urlAnalyzerInvalid;}
  }
  document.getElementById("url-analyzer-run").addEventListener("click",analyzeBrdUrl);
  document.getElementById("url-analyzer-clear").addEventListener("click",()=>{urlInput.value="";urlOutput.value="";urlStatus.dataset.i18n="urlAnalyzerIdle";urlStatus.textContent=currentDictionary().urlAnalyzerIdle;urlInput.focus();});

  // Phase D2: local pattern-based scam text indicators; no remote lookups.
  const scamInput=document.getElementById("scam-analyzer-input"),scamOutput=document.getElementById("scam-analyzer-output"),scamStatus=document.getElementById("scam-analyzer-status");
  const openScamTool=document.getElementById("open-scam-analyzer");
  if(openScamTool) openScamTool.addEventListener("click",()=>{document.getElementById("scam-analyzer-tool").scrollIntoView({behavior:"smooth",block:"start"});scamInput.focus({preventScroll:true});});
  const scamRules=[
    {key:"scamFlagUrgency",re:/\b(sekarang|segera|darurat|terakhir|dibekukan|diblokir|within\s+\d+\s+hours?|immediately|urgent|suspended|blocked|act now|final warning)\b/i},
    {key:"scamFlagSecret",re:/\b(otp|kode verifikasi|pin|password|kata sandi|passcode|one[- ]time password)\b/i},
    {key:"scamFlagMoney",re:/\b(transfer|biaya admin|uang muka|kirim uang|pembayaran|rekening|bank transfer|payment|processing fee)\b/i},
    {key:"scamFlagPrize",re:/\b(menang|pemenang|hadiah|undian|lotre|prize|winner|won|giveaway|claim reward)\b/i},
    {key:"scamFlagImpersonation",re:/\b(bank|kurir|bea cukai|pajak|polisi|dukcapil|customer service|support|admin resmi|official account)\b/i},
    {key:"scamFlagLink",re:/https?:\/\/|www\./i}
  ];
  function analyzeScamText(){
    scamOutput.value="";const raw=scamInput.value,d=currentDictionary();
    if(!raw.trim()||raw.length>20000){scamStatus.dataset.i18n="scamAnalyzerInvalid";scamStatus.textContent=d.scamAnalyzerInvalid;return;}
    const found=scamRules.map(rule=>({rule,match:raw.match(rule.re)})).filter(item=>item.match);
    scamOutput.value=d.scamSummary+": "+(found.length>=2?d.scamAttentionMore:found.length===1?d.scamAttentionOne:d.scamAttentionNone)+" ("+found.length+")\n\n"+(found.length?found.map((item,i)=>(i+1)+". "+d[item.rule.key]+"\n   “"+item.match[0]+"”").join("\n"):"— "+d.scamNoFlags);
    scamOutput.value+="\n\n"+d.scamPatternNote;
    scamStatus.dataset.i18n="scamAnalyzerSuccess";scamStatus.textContent=d.scamAnalyzerSuccess;
  }
  document.getElementById("scam-analyzer-run").addEventListener("click",analyzeScamText);
  document.getElementById("scam-analyzer-clear").addEventListener("click",()=>{scamInput.value="";scamOutput.value="";scamStatus.dataset.i18n="scamAnalyzerIdle";scamStatus.textContent=currentDictionary().scamAnalyzerIdle;scamInput.focus();});


  // Phase D3: RFC 5322-style header unfolding and field inspection.
  const emailInput=document.getElementById("email-analyzer-input"),emailOutput=document.getElementById("email-analyzer-output"),emailStatus=document.getElementById("email-analyzer-status");
  const openEmailTool=document.getElementById("open-email-analyzer");
  if(openEmailTool)openEmailTool.addEventListener("click",()=>{document.getElementById("email-analyzer-tool").scrollIntoView({behavior:"smooth",block:"start"});emailInput.focus({preventScroll:true});});
  function analyzeEmailHeader(){
    emailOutput.value="";const raw=emailInput.value,d=currentDictionary();
    if(!raw.trim()||raw.length>50000){emailStatus.dataset.i18n="emailAnalyzerInvalid";emailStatus.textContent=d.emailAnalyzerInvalid;return;}
    const lines=raw.split(/\r?\n/),fields=[],malformed=[];let bodyFound=false;
    for(const line of lines){
      if(!line.trim()){bodyFound=true;break;}
      if(/^[ \t]/.test(line)&&fields.length){fields[fields.length-1].value+=" "+line.trim();continue;}
      const match=line.match(/^([A-Za-z0-9-]+):[ \t]*(.*)$/);
      if(match)fields.push({name:match[1].toLowerCase(),display:match[1],value:match[2]});
      else malformed.push(line);
    }
    if(!fields.length){emailStatus.dataset.i18n="emailAnalyzerInvalid";emailStatus.textContent=d.emailAnalyzerInvalid;return;}
    const pick=name=>fields.filter(f=>f.name===name).map(f=>f.value);
    const linesOut=[d.emailResultHeading,"",d.emailAllFields];
    fields.forEach(field=>linesOut.push(field.display+": "+field.value));
    linesOut.push("",d.emailKeyFields);
    ["from","sender","reply-to","return-path","date","message-id"].forEach(name=>pick(name).forEach(value=>linesOut.push(name+": "+value)));
    linesOut.push("",d.emailReceived);
    const received=pick("received");linesOut.push(...(received.length?received.map((v,i)=>(i+1)+". "+v):[d.emailNone]));
    linesOut.push("",d.emailAuthResults);
    const auth=pick("authentication-results");
    if(auth.length){
      auth.forEach((value,i)=>{linesOut.push((i+1)+". "+value);const re=/\b(spf|dkim|dmarc)\s*=\s*([a-z0-9_-]+)/gi;let m;while((m=re.exec(value)))linesOut.push("   "+m[1].toUpperCase()+" = "+m[2]);});
    }else linesOut.push(d.emailNone);
    const duplicates=fields.map(f=>f.name).filter((name,i,all)=>all.indexOf(name)!==i);
    linesOut.push("",d.emailMeta+": "+fields.length+" "+d.emailFields+", "+duplicates.length+" "+d.emailDuplicates);
    if(duplicates.length)linesOut.push(Array.from(new Set(duplicates)).join(", "));
    if(malformed.length)linesOut.push("",d.emailMalformed+": "+malformed.length);
    linesOut.push("",d.emailTrustNote);
    emailOutput.value=linesOut.join("\n");emailStatus.dataset.i18n="emailAnalyzerSuccess";emailStatus.textContent=d.emailAnalyzerSuccess;
  }
  document.getElementById("email-analyzer-run").addEventListener("click",analyzeEmailHeader);
  document.getElementById("email-analyzer-clear").addEventListener("click",()=>{emailInput.value="";emailOutput.value="";emailStatus.dataset.i18n="emailAnalyzerIdle";emailStatus.textContent=currentDictionary().emailAnalyzerIdle;emailInput.focus();});

  // Phase D4: conservative local IOC candidate extraction and text defanging.
  const iocInput=document.getElementById("ioc-extractor-input"),iocOutput=document.getElementById("ioc-extractor-output"),iocStatus=document.getElementById("ioc-extractor-status");
  const openIocTool=document.getElementById("open-ioc-extractor");
  if(openIocTool)openIocTool.addEventListener("click",()=>{document.getElementById("ioc-extractor-tool").scrollIntoView({behavior:"smooth",block:"start"});iocInput.focus({preventScroll:true});});
  function defangIoc(value){return value.replace(/^https?:\/\//i,match=>match.toLowerCase().startsWith("https")?"hxxps://":"hxxp://").replace(/\./g,"[.]");}
  function extractIocs(){
    iocOutput.value="";const raw=iocInput.value,d=currentDictionary();
    if(!raw.trim()||raw.length>50000){iocStatus.dataset.i18n="iocExtractorInvalid";iocStatus.textContent=d.iocExtractorInvalid;return;}
    const normalized=raw.replace(/hxxps?/gi,m=>m.toLowerCase()==="hxxps"?"https":"http").replace(/\[\.\]|\(\.\)/g,".").replace(/\[:\]/g,":");
    const found=[],seen=new Map();
    const add=(type,value,index)=>{const key=type+"|"+value.toLowerCase();if(seen.has(key)){seen.get(key).count++;return;}const item={type,value,count:1,index};seen.set(key,item);found.push(item);};
    for(const m of normalized.matchAll(/https?:\/\/[^\s<>"']+/gi)){const value=m[0].replace(/[),.;!?]+$/,"");if(value)add("URL",value,m.index);}
    for(const m of normalized.matchAll(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g)){if(m[0].split(".").every(part=>Number(part)<=255))add("IPv4",m[0],m.index);}
    for(const m of normalized.matchAll(/\b[a-f0-9]{32}(?:[a-f0-9]{8}|[a-f0-9]{32}|[a-f0-9]{96})?\b/gi)){const type=({32:"MD5 candidate",40:"SHA-1 candidate",64:"SHA-256 candidate",128:"SHA-512 candidate"})[m[0].length];if(type)add(type,m[0],m.index);}
    for(const m of normalized.matchAll(/\b(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}\b/gi))add("Domain candidate",m[0].toLowerCase(),m.index);
    found.sort((x,y)=>x.index-y.index);
    iocOutput.value=found.length?found.map((item,i)=>(i+1)+". ["+item.type+"] "+defangIoc(item.value)+(item.count>1?" ("+item.count+" "+d.iocOccurrences+")":"")).join("\n"):d.iocNone;
    iocOutput.value+="\n\n"+d.iocNote;iocStatus.dataset.i18n="iocExtractorSuccess";iocStatus.textContent=d.iocExtractorSuccess;
  }
  document.getElementById("ioc-extractor-run").addEventListener("click",extractIocs);
  document.getElementById("ioc-extractor-clear").addEventListener("click",()=>{iocInput.value="";iocOutput.value="";iocStatus.dataset.i18n="iocExtractorIdle";iocStatus.textContent=currentDictionary().iocExtractorIdle;iocInput.focus();});


  // Phase D5: explicit QR-to-URL handoff; never navigate to the QR destination.
  const qrBridgeButton=document.getElementById("qr-reader-analyze-url");
  function updateQrBridge(){
    if(!qrBridgeButton)return;
    const value=qrReaderOutput.value.trim();
    try{const parsed=new URL(value);qrBridgeButton.disabled=!(parsed.protocol==="http:"||parsed.protocol==="https:");}
    catch(error){qrBridgeButton.disabled=true;}
  }
  if(qrBridgeButton)qrBridgeButton.addEventListener("click",()=>{
    if(qrBridgeButton.disabled)return;
    urlInput.value=qrReaderOutput.value.trim();
    document.getElementById("url-analyzer-tool").scrollIntoView({behavior:"smooth",block:"start"});
    analyzeBrdUrl();
    urlInput.focus({preventScroll:true});
  });
  qrReaderOutput.addEventListener("input",updateQrBridge);
  document.getElementById("qr-reader-clear").addEventListener("click",updateQrBridge);
  const qrRunForBridge=document.getElementById("qr-reader-run");
  qrRunForBridge.addEventListener("click",()=>window.setTimeout(updateQrBridge,0));

  // Phase I: local-first Digital Footprint Workspace. No network calls are made here.
  const fpEvidence=[];
  const fpIdentity=window.IdentityAnalyzer;
  const fpRelations=window.EvidenceRelations;
  const fpTypes=["phone","email","username","name"];
  const fpNodes={};
  fpTypes.forEach(type=>{fpNodes[type]={input:document.getElementById("fp-"+type),status:document.getElementById("fp-"+type+"-status"),links:document.getElementById("fp-"+type+"-links"),button:document.getElementById("fp-"+type+"-prepare")};});
  const fpDict=()=>currentDictionary();
  function fpSetStatus(node,key){const d=fpDict();node.dataset.i18n=key;node.textContent=d&&d[key]?d[key]:key;}
  function fpNormalize(type,value){
    const raw=value.trim();
    if(!raw)return {ok:false,key:"fpErrEmpty"};
    if(type==="email"){if(raw.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw))return {ok:false,key:"fpErrEmail"};return {ok:true,value:raw.toLowerCase()};}
    if(type==="phone"){const normalized=raw.replace(/[\s().-]/g,"").replace(/^00/,"+");if(!/^\+?[0-9]{7,15}$/.test(normalized))return {ok:false,key:"fpErrPhone"};return {ok:true,value:normalized};}
    if(type==="username"){const normalized=raw.replace(/^@/,"");if(!/^[A-Za-z0-9._-]{2,64}$/.test(normalized))return {ok:false,key:"fpErrUsername"};return {ok:true,value:normalized};}
    if(type==="name"){if(raw.length<2||raw.length>120)return {ok:false,key:"fpErrName"};return {ok:true,value:raw};}
    return {ok:false,key:"fpErrName"};
  }
  function fpExactQuery(value){return '"'+value.replace(/["\r\n]/g," ").trim()+'"';}
  function fpSearchUrl(query){return "https://www.google.com/search?"+new URLSearchParams({q:query}).toString();}
  function fpCreateLink(label,url,description){
    const anchor=document.createElement("a");anchor.className="fp-link";anchor.href=url;anchor.target="_blank";anchor.rel="noopener noreferrer";
    const left=document.createElement("span");left.textContent=label;
    const right=document.createElement("span");right.textContent=description||"↗";
    anchor.append(left,right);
    anchor.addEventListener("click",event=>{
      const d=fpDict();const message=(d&&d.fpExternalConfirm?d.fpExternalConfirm:"This search sends your entered value to the external search provider. Continue?")+"\n\n"+label;
      if(!window.confirm(message)){event.preventDefault();event.stopPropagation();}
    });
    return anchor;
  }
  function fpPrepare(type){
    const node=fpNodes[type],d=fpDict();node.links.replaceChildren();
    const checked=fpNormalize(type,node.input.value);
    if(!checked.ok){fpSetStatus(node.status,checked.key);return;}
    node.input.value=checked.value;
    const phrase=fpExactQuery(checked.value);
    const groups=[];
    const webLinks=[[d.fpGoogleExact,fpSearchUrl(phrase),"Google"]];
    if(type==="phone"){
      groups.push({title:d.fpSearchGroup,links:webLinks});
      groups.push({title:d.fpOfficialGroup,links:[["AduanNomor — portal resmi","https://aduannomor.id/","Portal resmi"]]});
    }else if(type==="email"){
      groups.push({title:d.fpSearchGroup,links:webLinks});
      groups.push({title:d.fpOfficialGroup,links:[["HIBP — masukkan email sendiri","https://haveibeenpwned.com/","Portal resmi"]]});
    }else if(type==="username"){
      groups.push({title:d.fpSearchGroup,links:webLinks});
      const platformLinks=[];
      [["Instagram","instagram.com"],["Facebook","facebook.com"],["TikTok","tiktok.com"],["X","x.com"],["YouTube","youtube.com"],["Reddit","reddit.com"],["GitHub","github.com"],["LinkedIn","linkedin.com"]].forEach(([name,domain])=>platformLinks.push([d.fpSearchPlatform+" "+name,fpSearchUrl("site:"+domain+" "+phrase),domain]));
      groups.push({title:d.fpPlatformGroup,links:platformLinks});
    }else{
      groups.push({title:d.fpSearchGroup,links:webLinks});
    }
    groups.forEach(group=>{
      const section=document.createElement("section");section.className="fp-link-group";
      const heading=document.createElement("h4");heading.className="fp-link-group-title";heading.textContent=group.title;
      const grid=document.createElement("div");grid.className="fp-link-grid";
      group.links.forEach(([label,url,desc])=>grid.appendChild(fpCreateLink(label,url,desc)));
      section.append(heading,grid);node.links.appendChild(section);
    });
    const note=document.createElement("p");note.className="fp-prepared-note";note.textContent=d.fpPreparedNotice;node.links.appendChild(note);
    fpSetStatus(node.status,"fpReady");
  }
  fpTypes.forEach(type=>fpNodes[type].button.addEventListener("click",()=>fpPrepare(type)));
  const fpEvidenceTitle=document.getElementById("fp-evidence-title"),fpEvidenceUrl=document.getElementById("fp-evidence-url"),fpEvidenceType=document.getElementById("fp-evidence-type"),fpEvidenceNote=document.getElementById("fp-evidence-note");
  const fpEvidenceList=document.getElementById("fp-evidence-list"),fpEvidenceStatus=document.getElementById("fp-evidence-status");
  const fpEntityList=document.getElementById("fp-entity-list"),fpRelationList=document.getElementById("fp-relation-list");
  const fpEvidenceEntity=document.getElementById("fp-evidence-entity"),fpRelationSource=document.getElementById("fp-relation-source"),fpRelationTarget=document.getElementById("fp-relation-target");
  function fpLocalDate(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")+" "+[String(d.getHours()).padStart(2,"0"),String(d.getMinutes()).padStart(2,"0")].join(":");}
  function fpRenderEvidence(){
    fpEvidenceList.replaceChildren();const d=fpDict();
    const total=fpEvidence.length,matched=fpEvidence.filter(item=>item.type==="exact"||item.type==="context").length,possible=fpEvidence.filter(item=>item.type==="possible").length;
    document.getElementById("fp-stat-total").textContent=String(total);
    document.getElementById("fp-stat-match").textContent=String(matched);
    document.getElementById("fp-stat-possible").textContent=String(possible);
    if(!total){const empty=document.createElement("div");empty.className="fp-empty";empty.textContent=d.fpNoEvidence;fpEvidenceList.appendChild(empty);fpSetStatus(fpEvidenceStatus,"fpNoEvidence");return;}
    fpEvidence.forEach((item,index)=>{
      const card=document.createElement("article");card.className="fp-evidence-item";
      const top=document.createElement("div");top.className="fp-evidence-top";
      const title=document.createElement("strong");title.textContent=(index+1)+". "+item.title;
      const badge=document.createElement("span");badge.className="fp-result-badge"+(item.type==="possible"?" possible":item.type==="rejected"?" rejected":item.type==="notfound"?" notfound":"");badge.textContent=item.typeLabel;
      const link=document.createElement("a");link.href=item.url;link.target="_blank";link.rel="noopener noreferrer";link.textContent=item.url;
      const meta=document.createElement("small");meta.textContent=item.time;
      top.append(title,badge);card.append(top,link,meta);
      if(item.entityId){const entity=fpIdentity.getEntity(item.entityId);if(entity){const parent=document.createElement("small");parent.textContent=(d.fpEvidenceEntity||"Entity")+": "+entity.type+" — "+entity.value;card.appendChild(parent);}}
      if(item.note){const note=document.createElement("p");note.textContent=item.note;card.appendChild(note);}
      fpEvidenceList.appendChild(card);
    });
    fpEvidenceStatus.textContent=d.fpEvidenceCount+" "+total;
  }
  document.getElementById("fp-evidence-add").addEventListener("click",()=>{
    const title=fpEvidenceTitle.value.trim(),rawUrl=fpEvidenceUrl.value.trim(),note=fpEvidenceNote.value.trim();
    let parsed;
    try{parsed=new URL(rawUrl);}catch(error){fpSetStatus(fpEvidenceStatus,"fpErrUrl");return;}
    if(!title||title.length>160||parsed.protocol!=="https:"||!parsed.hostname||note.length>1200){fpSetStatus(fpEvidenceStatus,"fpErrEvidence");return;}
    const d=fpDict(),type=fpEvidenceType.value,typeLabels={exact:d.fpMatchExact,context:d.fpMatchContext,possible:d.fpMatchPossible,rejected:d.fpMatchRejected,notfound:d.fpMatchNotFound};
    fpEvidence.push({id:"evidence-"+(fpEvidence.length+1),title,url:parsed.href,type,typeLabel:typeLabels[type]||type,note,time:fpLocalDate(),entityId:fpEvidenceEntity.value||null,verified:false,verificationLog:[]});
    fpEvidenceTitle.value="";fpEvidenceUrl.value="";fpEvidenceNote.value="";fpRenderEvidence();
  });

  function fpRenderEntities(){
    const d=fpDict(),entities=fpIdentity.getEntities();
    fpEntityList.replaceChildren();
    [fpRelationSource,fpRelationTarget,fpEvidenceEntity].forEach(select=>{
      const keep=select.value;select.replaceChildren();const empty=document.createElement("option");empty.value="";
      empty.textContent=select===fpEvidenceEntity?(d.fpNoEntity||"Not linked"):(d.fpChooseEntity||"Choose entity");select.appendChild(empty);
      entities.forEach(entity=>{const option=document.createElement("option");option.value=entity.id;option.textContent=entity.type+" — "+entity.value;select.appendChild(option);});
      if(entities.some(entity=>entity.id===keep))select.value=keep;
    });
    if(!entities.length){const empty=document.createElement("p");empty.textContent=d.fpNoEntities||"No entities yet.";fpEntityList.appendChild(empty);}
    entities.forEach(entity=>{const row=document.createElement("div");row.className="fp-entity-item";const label=document.createElement("strong");label.textContent=entity.type.toUpperCase();const value=document.createElement("span");value.textContent=entity.value;row.append(label,value);fpEntityList.appendChild(row);});
    fpRelationList.replaceChildren();const relations=fpRelations.getRelations();
    if(!relations.length){const empty=document.createElement("p");empty.textContent=d.fpNoRelations||"No relations yet.";fpRelationList.appendChild(empty);}
    relations.forEach(relation=>{const a=fpIdentity.getEntity(relation.sourceId),b=fpIdentity.getEntity(relation.targetId);if(!a||!b)return;const row=document.createElement("p");row.textContent=a.type+": "+a.value+" ↔ "+b.type+": "+b.value+(relation.note?" — "+relation.note:"");fpRelationList.appendChild(row);});
  }
  document.getElementById("fp-build-entities").addEventListener("click",()=>{
    let added=0,existing=0,invalid=0;
    fpTypes.forEach(type=>{
      const value=fpNodes[type].input.value.trim();
      if(!value)return;
      const checked=fpNormalize(type,value);
      if(!checked.ok){invalid++;return;}
      const result=fpIdentity.addFootprint(type,checked.value);
      if(result.created)added++;else existing++;
    });
  
  // BRD local threat evidence analyzer: pattern matching only; never collects secrets or contacts targets.
  const evidenceInput=document.getElementById("brd-evidence-input"), evidenceResults=document.getElementById("brd-evidence-results");
  const evidenceRules=[
    {id:"session-cookie",name:"Session / Cookie exposure",patterns:[/document\\s*\\.\\s*cookie/i,/set-cookie|cookie\\s*header/i,/webhook\\.site|cookie.?grabber/i,/session.?cookie|session.?token/i],advice:"Periksa kebocoran sesi pada log aplikasi dan konfigurasi cookie (HttpOnly, Secure, SameSite). Cabut sesi aktif melalui kanal resmi bila ada indikasi paparan."},
    {id:"oauth",name:"OAuth redirect / state abuse",patterns:[/redirect_uri|redirect\\s*uri/i,/oauth.{0,30}(state|callback|token)/i,/invalid.?state|state.?mismatch/i,/untrusted.?redirect|open.?redirect/i],advice:"Validasi redirect URI dengan allowlist exact-match, ikat state ke sesi, gunakan PKCE, dan audit callback serta consent aplikasi."},
    {id:"trusted-device",name:"Trusted device anomaly",patterns:[/trusted.?device|recognized.?device|perangkat.{0,20}(baru|asing|tidak dikenal)/i,/new.?login|new.?device|unknown.?device/i,/device.?approval|login.?approval/i],advice:"Tinjau riwayat login/perangkat dari pengaturan resmi, cabut sesi asing, dan aktifkan notifikasi login."},
    {id:"android-remote",name:"Android remote access / RAT indicator",patterns:[/androrat|phonesploit|remote.?access.?trojan|\\brat\\b/i,/adb.{0,20}(tcp|debug)|usb.?debugging/i,/remote.?shell|unknown.?service|akses jarak jauh/i,/outbound.{0,30}(unknown|suspicious)|koneksi keluar.{0,30}(asing|tidak dikenal)/i],advice:"Periksa aplikasi dan izin yang tidak dikenal, audit debugging/aksesibilitas, simpan log, lalu isolasi perangkat bila ada aktivitas aktif."},
    {id:"phishing-2fa",name:"Phishing / adversary-in-the-middle / 2FA",patterns:[/evilginx|adversary.?in.?the.?middle|aitm/i,/credential.?phish|phishing|halaman login palsu/i,/otp.{0,30}(forward|relay|capture|intercept)|2fa.{0,30}(relay|bypass|intercept)/i,/password.{0,30}(capture|harvest|submit)/i],advice:"Jangan gunakan tautan pesan untuk login. Periksa domain, cabut sesi mencurigakan, ganti kredensial dari perangkat bersih, dan prioritaskan passkey."},
    {id:"cookie-collector",name:"Cookie collector / receiver endpoint",patterns:[/flask.{0,30}(cookie|request)/i,/request\\.headers.{0,20}cookie/i,/ngrok|cloudflare.?tunnel/i,/webhook.{0,20}(post|cookie)/i],advice:"Cari endpoint penerima data yang tidak sah di konfigurasi dan access log. Batasi endpoint, rotasi rahasia yang mungkin terekspos, dan simpan bukti."},
    {id:"sim-swap",name:"SIM swap / nomor kehilangan layanan",patterns:[/sim.?swap|sim.?replacement|penggantian sim/i,/sim.{0,20}(hilang|diblokir|diganti)|no service|layanan seluler.{0,20}(hilang|terputus)/i,/port.?out|number.?transfer|perubahan sim/i],advice:"Hubungi operator melalui kanal resmi, minta pengamanan akun operator, dan pindahkan pemulihan akun penting dari SMS bila memungkinkan."},
    {id:"network-token",name:"Network sniffing / token exposure",patterns:[/bettercap|dsniff|packet.?capture|traffic.?sniff/i,/c_user|ds_user_id|authorization:\\s*bearer/i,/http.{0,20}(plaintext|cleartext)|token.{0,20}(leak|expos|logged)/i,/mitm|man.?in.?the.?middle/i],advice:"Tinjau log proxy dan endpoint untuk token yang tercatat. Jangan bagikan token; batalkan sesi/credential terdampak melalui platform resmi."}
  ];
  let lastEvidenceReport=null;
  function analyzeEvidence(){
    if(!evidenceInput||!evidenceResults)return;
    const raw=evidenceInput.value||"";
    if(!raw.trim()){evidenceResults.textContent="Masukkan catatan insiden yang sudah disanitasi terlebih dahulu.";lastEvidenceReport=null;return;}
    const findings=evidenceRules.map(rule=>({id:rule.id,name:rule.name,matches:rule.patterns.filter(p=>p.test(raw)).length,advice:rule.advice})).filter(x=>x.matches>0);
    lastEvidenceReport={schema:"brd-threat-evidence-report/v1",generatedAt:new Date().toISOString(),inputCharacters:raw.length,matchedCategories:findings.length,findings:findings.map(({id,name,matches,advice})=>({id,name,matches,advice})),limitations:"Local text-pattern triage only. No raw input, credentials, cookies, tokens, OTPs, device data, or personal data are included. Not proof of compromise."};
    evidenceResults.replaceChildren();
    const summary=document.createElement("div");summary.className="account-audit-summary";
    const number=document.createElement("strong");number.textContent=String(findings.length)+"/8";
    const label=document.createElement("span");label.textContent=findings.length?"Kategori indikator terdeteksi":"Tidak ada pola yang cocok";
    summary.append(number,label);evidenceResults.append(summary);
    const note=document.createElement("p");note.textContent=findings.length?"Pola teks cocok pada kategori berikut. Kecocokan bukan bukti serangan.":"Tidak ada indikator yang cocok dengan aturan sederhana BRD. Ini tidak membuktikan sistem bersih.";
    evidenceResults.append(note);
    const list=document.createElement("ul");
    (findings.length?findings:evidenceRules.map(r=>({name:r.name,matches:0,advice:"Tidak terdeteksi oleh pola teks yang tersedia; pemeriksaan manual tetap diperlukan."}))).forEach(item=>{
      const li=document.createElement("li"),strong=document.createElement("strong");
      strong.textContent=item.name+" — "+item.matches+" pola cocok. ";li.append(strong,document.createTextNode(item.advice));list.append(li);
    });
    evidenceResults.append(list);
  }
  const evidenceAnalyze=document.getElementById("brd-evidence-analyze");
  if(evidenceAnalyze)evidenceAnalyze.addEventListener("click",analyzeEvidence);
  const evidenceClear=document.getElementById("brd-evidence-clear");
  if(evidenceClear)evidenceClear.addEventListener("click",()=>{evidenceInput.value="";evidenceResults.textContent="Input dan hasil dibersihkan.";lastEvidenceReport=null;evidenceInput.focus();});
  const evidenceExport=document.getElementById("brd-evidence-export");
  if(evidenceExport)evidenceExport.addEventListener("click",()=>{if(!lastEvidenceReport){evidenceResults.textContent="Jalankan analisis sebelum mengekspor laporan.";return;}const blob=new Blob([JSON.stringify(lastEvidenceReport,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),link=document.createElement("a");link.href=url;link.download="brd-threat-evidence-report.json";document.body.append(link);link.click();link.remove();URL.revokeObjectURL(url);});

  fpRenderEntities();
    fpRenderEvidence();
    const d=fpDict();
    fpEvidenceStatus.textContent=(d.fpEntityBuildDone||"Entities updated")+": "+added+" "+(d.fpEntityAdded||"added")+", "+existing+" "+(d.fpEntityExisting||"already existed")+(invalid?" · "+invalid+" "+(d.fpEntityInvalid||"invalid skipped"):"");
  });
  document.getElementById("fp-link-entities").addEventListener("click",()=>{
    try{fpRelations.createRelation(fpRelationSource.value,fpRelationTarget.value,document.getElementById("fp-relation-note").value);document.getElementById("fp-relation-note").value="";fpRenderEntities();}
    catch(error){fpSetStatus(fpEvidenceStatus,"fpRelationError");}
  });
  function fpReport(){
    const d=fpDict(),lines=[ "BRD DIGITAL FOOTPRINT INTELLIGENCE", "Generated locally: "+fpLocalDate(), "", "IMPORTANT: This report contains user-entered personal data. Store and share it carefully.", "", "IDENTITY INPUTS" ];
    fpTypes.forEach(type=>{const label=d["fp"+type.charAt(0).toUpperCase()+type.slice(1)+"Title"];lines.push(label+": "+fpNodes[type].input.value.trim());});
    lines.push("","EVIDENCE ("+fpEvidence.length+")");
    fpEvidence.forEach((item,index)=>lines.push("",(index+1)+". "+item.title,"URL: "+item.url,"Match: "+item.typeLabel,"Checked: "+item.time,"Notes: "+item.note));
    lines.push("","ENTITIES");
    fpIdentity.getEntities().forEach(entity=>lines.push(entity.id+" | "+entity.type+" | "+entity.value));
    lines.push("","RELATIONS");
    fpRelations.getRelations().forEach(relation=>lines.push(relation.sourceId+" -> "+relation.targetId+" | "+relation.note));
    lines.push("","No automatic internet scan was performed. Search results are not exhaustive; matches do not prove identity or account ownership.");
    return lines.join("\n");
  }
  document.getElementById("fp-export").addEventListener("click",()=>{
    const blob=new Blob([fpReport()],{type:"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob),anchor=document.createElement("a");
    anchor.href=url;anchor.download="brd-footprint-report.txt";document.body.appendChild(anchor);anchor.click();anchor.remove();URL.revokeObjectURL(url);
    fpSetStatus(fpEvidenceStatus,"fpExported");
  });

  document.getElementById("fp-export-json").addEventListener("click",()=>{
    const report={schema:"brd-footprint-case/v1",generatedAt:new Date().toISOString(),inputs:Object.fromEntries(fpTypes.map(type=>[type,fpNodes[type].input.value.trim()])),entities:fpIdentity.getEntities(),relations:fpRelations.getRelations(),evidence:fpEvidence.map(item=>({...item,verificationLog:[...item.verificationLog]})),notice:"User-entered case data. No automatic identity verification or internet scan was performed."};
    const blob=new Blob([JSON.stringify(report,null,2)],{type:"application/json;charset=utf-8"}),url=URL.createObjectURL(blob),anchor=document.createElement("a");anchor.href=url;anchor.download="brd-footprint-case.json";document.body.appendChild(anchor);anchor.click();anchor.remove();URL.revokeObjectURL(url);fpSetStatus(fpEvidenceStatus,"fpExported");
  });
  document.getElementById("fp-reset").addEventListener("click",()=>{
    if(!window.confirm(fpDict().fpResetConfirm))return;
    fpTypes.forEach(type=>{fpNodes[type].input.value="";fpNodes[type].links.replaceChildren();fpSetStatus(fpNodes[type].status,"fpIdle");});
    fpEvidence.length=0;fpIdentity.clear();fpRelations.clear();fpEvidenceTitle.value="";fpEvidenceUrl.value="";fpEvidenceNote.value="";document.getElementById("fp-relation-note").value="";fpRenderEntities();fpRenderEvidence();
  });

  // Restricted training lab: deterministic dummy-data simulations only.
  const simResults={};
  const simRender=(id,html)=>{const node=document.getElementById(id);if(node)node.innerHTML=html;};
  const simRecord=(key,status,detail)=>{simResults[key]={status,detail,at:new Date().toISOString()};const box=document.getElementById("brd-sim-summary");if(box){const rows=Object.entries(simResults).map(([k,v])=>"<li><strong>"+k+"</strong>: "+v.status+" — "+v.detail+"</li>").join("");box.innerHTML="<p>Skenario selesai: "+Object.keys(simResults).length+"/6</p><ul>"+rows+"</ul>";}};
  document.getElementById("brd-sim-cookie-run").addEventListener("click",()=>{simRender("brd-sim-cookie","<p>1. Browser lab menampilkan cookie dummy <code>demo_session=FAKE_ONLY_7F31</code>.</p><p>2. Skenario menjelaskan risiko jika sesi bocor.</p><p>3. Mitigasi: cookie HttpOnly/Secure/SameSite, rotasi sesi, logout semua perangkat, dan pemantauan anomali.</p><p><strong>Hasil:</strong> simulasi selesai; tidak membaca document.cookie dan tidak mengirim data.</p>");simRecord("Cookie/session","Selesai","Dummy cookie saja; tidak ada eksfiltrasi.");});
  document.getElementById("brd-sim-cookie-reset").addEventListener("click",()=>{simRender("brd-sim-cookie","<p>Browser demo: <strong>demo.invalid</strong></p><p>Cookie dummy: <code>demo_session=FAKE_ONLY_7F31</code></p><p>Status: belum disimulasikan.</p>");delete simResults["Cookie/session"];});
  document.getElementById("brd-sim-oauth-run").addEventListener("click",()=>{simRender("brd-sim-oauth","<p><strong>Skenario A — redirect terdaftar:</strong> diterima oleh validasi allowlist.</p><p><strong>Skenario B — redirect asing:</strong> ditolak karena origin tidak cocok.</p><p><strong>State:</strong> nilai demo cocok untuk request ini; implementasi nyata wajib mengikat state ke sesi dan memvalidasinya sekali pakai.</p><p><strong>Token:</strong> <code>FAKE_TOKEN_NOT_VALID</code> hanya placeholder, bukan kredensial.</p><p>Hasil: tidak ada OAuth request atau token yang dibuat.</p>");simRecord("OAuth","Selesai","Redirect asing ditolak dalam simulasi; token hanya dummy.");});
  document.getElementById("brd-sim-oauth-reset").addEventListener("click",()=>{simRender("brd-sim-oauth","<p>Client: <code>brd-training-client</code></p><p>Redirect terdaftar: <code>https://client.demo.invalid/callback</code></p><p>State: <code>STATE-DEMO-001</code></p><p>Token demo: <code>FAKE_TOKEN_NOT_VALID</code></p><p>Status: menunggu simulasi.</p>");delete simResults.OAuth;});
  document.getElementById("brd-sim-device-approve").addEventListener("click",()=>{simRender("brd-sim-device","<p>BRD-LAB-VM: persetujuan simulasi dicatat.</p><p>Pelajaran: jangan menyetujui perangkat yang tidak dikenali; periksa notifikasi login dan cabut sesi asing melalui pengaturan resmi.</p>");simRecord("Trusted device","Perlu ditolak","Persetujuan dummy ditandai; tindakan nyata tidak dilakukan.");});
  document.getElementById("brd-sim-device-deny").addEventListener("click",()=>{simRender("brd-sim-device","<p>BRD-LAB-VM: <strong>ditolak</strong> dalam simulasi.</p><p>Pelajaran: konfirmasi hanya perangkat yang sedang kamu gunakan dan kenali.</p>");simRecord("Trusted device","Ditolak","Perangkat demo tidak dipercaya.");});
  document.getElementById("brd-sim-device-reset").addEventListener("click",()=>{simRender("brd-sim-device","<p>Perangkat dikenal: TECNO Spark 20 · status: dipercaya</p><p>Perangkat baru: BRD-LAB-VM · status: belum dipercaya</p><p>Status: menunggu keputusan.</p>");delete simResults["Trusted device"];});
  document.getElementById("brd-sim-rat-run").addEventListener("click",()=>{simRender("brd-sim-rat","<p><code>09:00:00</code> — proses tidak dikenal muncul pada daftar aplikasi.</p><p><code>09:01:12</code> — aplikasi meminta izin akses yang tidak relevan.</p><p><code>09:02:40</code> — koneksi keluar ke host demo yang tidak dikenal.</p><p><strong>Respons:</strong> isolasi perangkat, dokumentasikan indikator, hapus aplikasi melalui prosedur tepercaya, lalu ganti kredensial dari perangkat bersih.</p><p>Log ini statis; tidak menjalankan shell atau mengakses file.</p>");simRecord("Remote access","Selesai","Event log sintetis ditampilkan; tidak ada koneksi.");});
  document.getElementById("brd-sim-rat-reset").addEventListener("click",()=>{simRender("brd-sim-rat","<p>Device: LAB-ANDROID-01 · owner: trainee</p><p>Remote service: <code>demo-agent.invalid</code> · status: inactive</p><p>File access: none · shell: disabled</p>");delete simResults["Remote access"];});
  document.getElementById("brd-sim-phish-run").addEventListener("click",()=>{simRender("brd-sim-phish","<p>1. Periksa hostname, bukan hanya logo/tampilan.</p><p>2. Pastikan domain tepat dan HTTPS tidak dianggap bukti identitas.</p><p>3. Jangan masukkan password atau OTP melalui tautan dari pesan.</p><p>4. Gunakan passkey bila tersedia dan laporkan halaman tiruan.</p><p><strong>Hasil:</strong> domain latihan berbeda dari domain pembanding; tandai sebagai mencurigakan. Tidak ada form kredensial atau OTP.</p>");simRecord("Phishing / 2FA","Selesai","Indikator domain tiruan dianalisis; tidak ada kredensial dikumpulkan.");});
  document.getElementById("brd-sim-phish-reset").addEventListener("click",()=>{simRender("brd-sim-phish","<p>Halaman latihan: <code>login.training.invalid</code></p><p>Domain resmi pembanding: <code>accounts.example.com</code></p><p>Indikator: domain tidak cocok · konteks tautan tidak tepercaya.</p><p>Status: belum dianalisis.</p>");delete simResults["Phishing / 2FA"];});
  document.getElementById("brd-sim-sim-run").addEventListener("click",()=>{simRender("brd-sim-sim","<p><strong>Keputusan operator (simulasi):</strong> tahan permintaan sampai verifikasi identitas berlapis selesai.</p><p><strong>Respons pemilik:</strong> hubungi operator melalui kanal resmi, pasang PIN akun operator bila tersedia, aktifkan notifikasi perubahan SIM, dan amankan email pemulihan.</p><p><strong>Jika layanan seluler mendadak hilang:</strong> hubungi operator dari kanal resmi dan segera amankan akun penting.</p><p>Tidak ada nomor atau identitas asli yang diproses.</p>");simRecord("SIM swap","Selesai","Keputusan verifikasi dan respons pemilik disimulasikan.");});
  document.getElementById("brd-sim-sim-reset").addEventListener("click",()=>{simRender("brd-sim-sim","<p>Kasus: permintaan penggantian SIM yang tidak dikenali.</p><p>Kontrol: verifikasi identitas berlapis, notifikasi perubahan SIM, dan kanal pemulihan alternatif.</p><p>Status: menunggu skenario.</p>");delete simResults["SIM swap"];});
  document.getElementById("brd-sim-export").addEventListener("click",()=>{const report={schema:"brd-account-takeover-simulation/v1",generatedAt:new Date().toISOString(),simulations:simResults,notice:"Training-only deterministic simulations. No real account, cookie, token, credential, OTP, device, carrier, network, or platform was accessed."};const blob=new Blob([JSON.stringify(report,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="brd-account-takeover-simulation.json";document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url);});
  document.getElementById("brd-sim-reset-all").addEventListener("click",()=>{Object.keys(simResults).forEach(k=>delete simResults[k]);["brd-sim-cookie","brd-sim-oauth","brd-sim-device","brd-sim-rat","brd-sim-phish","brd-sim-sim"].forEach(id=>{const el=document.getElementById(id);if(el)el.querySelectorAll("p").forEach((p,i)=>{if(i>0)p.remove();});});location.hash="#account-defense";location.reload();});

  const auditFields=document.getElementById("account-audit-fields"), auditResult=document.getElementById("account-audit-result");
  const auditLabels={mfa:"Aktifkan 2FA, utamakan aplikasi autentikator atau passkey.",unique:"Ganti password yang dipakai ulang dengan password unik dari password manager.",sessions:"Periksa sesi aktif, keluarkan perangkat tak dikenal, lalu ganti password jika ada aktivitas asing.",recovery:"Amankan email pemulihan dan pastikan nomor masih dikuasai.",apps:"Cabut izin aplikasi yang tidak dikenal atau tidak lagi digunakan.",passkey:"Pertimbangkan passkey atau metode tahan phishing jika tersedia.",codes:"Buat kode pemulihan dan simpan offline; jangan kirim ke siapa pun.",device:"Perbarui sistem/aplikasi, aktifkan kunci layar, dan hapus aplikasi yang tidak dipercaya."};
  let lastAudit=null;
  function collectAudit(){const answers={};auditFields.querySelectorAll("select[data-audit]").forEach(s=>answers[s.dataset.audit]=s.value);return answers;}
  document.getElementById("account-audit-run").addEventListener("click",()=>{const answers=collectAudit(),items=Object.entries(answers),weak=items.filter(x=>x[1]==="no"),unknown=items.filter(x=>x[1]==="unknown"),score=Math.round(((items.length-weak.length-unknown.length*.5)/items.length)*100),level=score>=85&&!weak.length&&!unknown.length?"Checklist kuat":score>=60?"Perlu perbaikan":"Risiko checklist tinggi";lastAudit={schema:"brd-account-security-audit/v1",generatedAt:new Date().toISOString(),answers,score,level,limitations:"Self-assessment only. No account login, credential collection, platform API access, or remote verification."};auditResult.replaceChildren();const summary=document.createElement("div");summary.className="account-audit-summary";const n=document.createElement("strong");n.textContent=score+"/100";const l=document.createElement("span");l.textContent=level;summary.append(n,l);auditResult.append(summary);const p=document.createElement("p");p.textContent=weak.length+" area perlu tindakan · "+unknown.length+" belum diverifikasi.";auditResult.append(p);const ul=document.createElement("ul");items.forEach(([key,value])=>{if(value==="yes")return;const li=document.createElement("li");const b=document.createElement("strong");b.textContent=key.toUpperCase()+": ";li.append(b,document.createTextNode(value==="no"?auditLabels[key]:"Periksa pengaturan ini sebelum menganggap akun terlindungi."));ul.append(li);});if(!ul.children.length){const li=document.createElement("li");li.textContent="Semua item checklist ditandai selesai. Tetap waspada terhadap phishing dan tinjau aktivitas akun berkala.";ul.append(li);}auditResult.append(ul);});
  document.getElementById("account-audit-reset").addEventListener("click",()=>{auditFields.querySelectorAll("select").forEach(s=>s.value="unknown");lastAudit=null;auditResult.textContent="Jawaban direset.";});
  document.getElementById("account-audit-export").addEventListener("click",()=>{if(!lastAudit){auditResult.textContent="Jalankan audit sebelum mengekspor laporan.";return;}const blob=new Blob([JSON.stringify(lastAudit,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="brd-account-security-audit.json";document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url);});

  fpRenderEntities();
  document.getElementById("language-toggle").addEventListener("click", () => {
    language = language === "id" ? "en" : "id";
    translate();
  });
  window.addEventListener("hashchange", updateRoute);
  document.getElementById("year").textContent = String(new Date().getFullYear());
  translate();
})();