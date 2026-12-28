(() => {
  "use strict";
  const FEED_URL = "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json";
  const SOURCE_URL = "https://www.cisa.gov/known-exploited-vulnerabilities-catalog";
  const state = { items: [], meta: null, fetchedAt: null, busy: false };
  const $ = (id) => document.getElementById(id);
  const copy = {
    id: {
      title:"CISA Known Exploited Vulnerabilities", desc:"Katalog CVE yang diketahui telah dieksploitasi di dunia nyata. Data diambil langsung dari feed publik CISA saat kamu menekan tombol.",
      load:"Ambil data terbaru", export:"Ekspor hasil JSON", search:"Cari CVE, vendor, produk, atau deskripsi…", ransomware:"Diketahui dipakai ransomware", all:"Semua entri",
      idle:"Belum ada data diambil. Tekan Ambil data terbaru untuk menghubungi feed CISA.", loading:"Mengambil feed CISA…", loaded:"Feed berhasil diambil langsung dari CISA.", empty:"Tidak ada entri yang cocok dengan filter.", error:"Gagal mengambil feed CISA. Periksa koneksi atau coba lagi. Tidak ada data contoh yang ditampilkan.",
      total:"Entri katalog", version:"Versi katalog", released:"Dirilis feed", fetched:"Diambil pada", due:"Batas mitigasi", action:"Tindakan yang disarankan", ransomwareKnown:"Ransomware: diketahui", ransomwareUnknown:"Ransomware: tidak diketahui", openNvd:"Buka detail NVD", source:"Sumber data: CISA KEV · Data aktual dari feed langsung",
      count:"hasil ditampilkan", timeout:"Permintaan melewati batas waktu. Coba lagi."
    },
    en: {
      title:"CISA Known Exploited Vulnerabilities", desc:"CVE entries known to have been exploited in the wild. Data is fetched directly from CISA's public feed when you press the button.",
      load:"Fetch latest data", export:"Export JSON results", search:"Search CVE, vendor, product, or description…", ransomware:"Known ransomware use", all:"All entries",
      idle:"No data fetched yet. Press Fetch latest data to request the CISA feed.", loading:"Fetching CISA feed…", loaded:"Feed fetched directly from CISA.", empty:"No entries match this filter.", error:"Could not fetch the CISA feed. Check your connection and retry. No sample data is shown.",
      total:"Catalog entries", version:"Catalog version", released:"Feed release", fetched:"Fetched at", due:"Mitigation due", action:"Required action", ransomwareKnown:"Ransomware: known", ransomwareUnknown:"Ransomware: unknown", openNvd:"Open NVD details", source:"Data source: CISA KEV · Live feed data",
      count:"results shown", timeout:"Request timed out. Try again."
    }
  };
  let lang = document.documentElement.lang === "en" ? "en" : "id";
  const t = (key) => copy[lang][key] || key;
  const safeText = (value) => String(value == null ? "" : value);
  const fmtTime = (value) => {
    try { return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", { dateStyle:"medium", timeStyle:"short" }).format(new Date(value)); }
    catch (_) { return safeText(value); }
  };
  function setStatus(message, kind) {
    const node = $("kev-status");
    if (!node) return;
    node.textContent = message;
    node.dataset.state = kind || "idle";
  }
  function filteredItems() {
    const query = $("kev-search").value.trim().toLowerCase();
    const ransomwareOnly = $("kev-ransomware").checked;
    return state.items.filter((item) => {
      if (ransomwareOnly && item.knownRansomwareCampaignUse !== "Known") return false;
      if (!query) return true;
      return [item.cveID,item.vendorProject,item.product,item.vulnerabilityName,item.shortDescription,item.requiredAction]
        .some((value) => safeText(value).toLowerCase().includes(query));
    }).sort((a,b) => safeText(b.dateAdded).localeCompare(safeText(a.dateAdded)));
  }
  function render() {
    const list = $("kev-results");
    if (!list) return;
    const items = filteredItems();
    $("kev-total").textContent = state.meta ? safeText(state.meta.count) : "—";
    $("kev-version").textContent = state.meta ? safeText(state.meta.catalogVersion) : "—";
    $("kev-release").textContent = state.meta ? safeText(state.meta.dateReleased).slice(0,10) : "—";
    $("kev-result-count").textContent = state.items.length ? items.length + " " + t("count") : "";
    list.replaceChildren();
    if (!state.items.length) {
      const empty = document.createElement("p");
      empty.className = "kev-empty";
      empty.textContent = t("idle");
      list.appendChild(empty);
      return;
    }
    if (!items.length) {
      const empty = document.createElement("p");
      empty.className = "kev-empty";
      empty.textContent = t("empty");
      list.appendChild(empty);
      return;
    }
    const fragment = document.createDocumentFragment();
    items.slice(0,50).forEach((item) => {
      const card = document.createElement("article");
      card.className = "kev-item";
      const head = document.createElement("div"); head.className = "kev-item-head";
      const title = document.createElement("strong"); title.textContent = item.cveID;
      const date = document.createElement("time"); date.textContent = safeText(item.dateAdded);
      head.append(title,date);
      const product = document.createElement("p"); product.className = "kev-product";
      product.textContent = safeText(item.vendorProject) + " / " + safeText(item.product) + " — " + safeText(item.vulnerabilityName);
      const desc = document.createElement("p"); desc.textContent = safeText(item.shortDescription);
      const action = document.createElement("p"); action.className = "kev-action";
      action.textContent = t("action") + ": " + safeText(item.requiredAction);
      const meta = document.createElement("div"); meta.className = "kev-meta";
      const ransomware = document.createElement("span");
      ransomware.textContent = item.knownRansomwareCampaignUse === "Known" ? t("ransomwareKnown") : t("ransomwareUnknown");
      const due = document.createElement("span"); due.textContent = t("due") + ": " + safeText(item.dueDate);
      const link = document.createElement("a"); link.href = "https://nvd.nist.gov/vuln/detail/" + encodeURIComponent(item.cveID);
      link.target = "_blank"; link.rel = "noopener noreferrer"; link.textContent = t("openNvd");
      meta.append(ransomware,due,link);
      card.append(head,product,desc,action,meta);
      fragment.appendChild(card);
    });
    list.appendChild(fragment);
  }
  async function load() {
    if (state.busy) return;
    state.busy = true;
    const button = $("kev-load"); button.disabled = true;
    setStatus(t("loading"),"loading");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(FEED_URL, { method:"GET", mode:"cors", cache:"no-store", headers:{ "Accept":"application/json" }, signal:controller.signal });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const payload = await response.json();
      if (!payload || !Array.isArray(payload.vulnerabilities) || !Number.isFinite(Number(payload.count))) throw new Error("Unexpected CISA feed schema");
      const required = ["cveID","vendorProject","product","vulnerabilityName","dateAdded","shortDescription","requiredAction","dueDate"];
      const valid = payload.vulnerabilities.filter((item) => item && required.every((key) => typeof item[key] === "string"));
      if (!valid.length && Number(payload.count) > 0) throw new Error("No valid entries in CISA feed");
      state.items = valid;
      state.meta = { count:payload.count, catalogVersion:payload.catalogVersion, dateReleased:payload.dateReleased };
      state.fetchedAt = new Date().toISOString();
      $("kev-fetched").textContent = t("fetched") + ": " + fmtTime(state.fetchedAt);
      setStatus(t("loaded") + " (" + valid.length + ")", "success");
      render();
    } catch (error) {
      setStatus(error && error.name === "AbortError" ? t("timeout") : t("error") + (error && error.message ? " [" + error.message + "]" : ""), "error");
      if (!state.items.length) render();
    } finally {
      window.clearTimeout(timeout);
      state.busy = false;
      button.disabled = false;
    }
  }
  function exportJson() {
    if (!state.meta) { setStatus(t("idle"),"error"); return; }
    const report = { schema:"brd-cisa-kev/v1", source:SOURCE_URL, fetchedAt:state.fetchedAt, catalog:state.meta, filter:{ query:$("kev-search").value.trim(), ransomwareKnown:$("kev-ransomware").checked }, results:filteredItems() };
    const blob = new Blob([JSON.stringify(report,null,2)],{type:"application/json;charset=utf-8"});
    const url = URL.createObjectURL(blob), anchor = document.createElement("a");
    anchor.href=url; anchor.download="brd-cisa-kev-report.json"; document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url);
  }
  function updateLanguage() {
    lang = document.documentElement.lang === "en" ? "en" : "id";
    const map = { "kev-title":"title","kev-desc":"desc","kev-load":"load","kev-export":"export","kev-search":"search","kev-ransomware-label":"ransomware","kev-status-default":"idle","kev-source":"source" };
    Object.entries(map).forEach(([id,key]) => { const el=$(id); if(!el)return; if(el.tagName==="INPUT")el.placeholder=t(key); else el.textContent=t(key); });
    if(state.fetchedAt) $("kev-fetched").textContent=t("fetched")+": "+fmtTime(state.fetchedAt);
    render();
  }
  function init() {
    if (!$("kev-load")) return;
    $("kev-load").addEventListener("click",load);
    $("kev-export").addEventListener("click",exportJson);
    $("kev-search").addEventListener("input",render);
    $("kev-ransomware").addEventListener("change",render);
    const observer = new MutationObserver(updateLanguage);
    observer.observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
    updateLanguage();
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",init,{once:true}); else init();
})();