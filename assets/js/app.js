(() => {
  "use strict";
  const pages = ["home", "tools", "learn", "analysis", "about", "privacy", "contact", "support", "notfound"];
  const labels = {id:{home:"Beranda",tools:"Tools",learn:"Belajar",analysis:"Analisis",about:"Tentang BRD",privacy:"Kebijakan Privasi",contact:"Kontak",support:"Dukung BRD",notfound:"Tidak ditemukan"},en:{home:"Home",tools:"Tools",learn:"Learn",analysis:"Analysis",about:"About BRD",privacy:"Privacy Policy",contact:"Contact",support:"Support BRD",notfound:"Not found"}};
  let language = "id";

  function translate() {
    const dictionary = window.BRD_STRINGS && window.BRD_STRINGS[language];
    if (!dictionary) return;
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = dictionary[node.dataset.i18n];
      if (typeof value === "string") node.textContent = value;
    });
    document.querySelectorAll("[data-i18n-html]").forEach((node) => {
      const value = dictionary[node.dataset.i18nHtml];
      if (typeof value === "string") node.innerHTML = value;
    });
    document.getElementById("language-toggle").textContent = language === "id" ? "EN" : "ID";
    updateRoute();
  }

  function updateRoute() {
    const requested = location.hash.replace(/^#/, "").toLowerCase();
    const page = requested === "" ? "home" : (pages.includes(requested) ? requested : "notfound");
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

  document.getElementById("language-toggle").addEventListener("click", () => {
    language = language === "id" ? "en" : "id";
    translate();
  });
  window.addEventListener("hashchange", updateRoute);
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((item) => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      document.querySelectorAll(".tool-card[data-category]").forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });
  document.getElementById("year").textContent = String(new Date().getFullYear());
  translate();
})();