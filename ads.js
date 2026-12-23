// Pengatur Slot Iklan Terpusat NusaTools (aman untuk async/defer, anti-duplikasi loader, & jarak aman)
(function () {
  // Isi URL loader global sekali saja saat AdSense sudah disetujui, misal:
  // "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXX"
  const AD_LOADER_SRC = "";
  // Isi markup unit iklan per slot (tanpa menyertakan ulang <script src="..."> loader global)
  const AD_SLOT_HTML = "";

  function loadGlobalScriptOnce(src) {
    if (!src.trim()) return;
    if (document.querySelector('script[data-nt-ad-loader="true"]')) return;
    const s = document.createElement("script");
    s.async = true;
    s.crossOrigin = "anonymous";
    s.src = src.trim();
    s.dataset.ntAdLoader = "true";
    document.head.appendChild(s);
  }

  function initAds() {
    if (!AD_SLOT_HTML.trim()) return;
    const adSlots = document.querySelectorAll(".ad-slot-container");
    if (!adSlots.length) return;

    loadGlobalScriptOnce(AD_LOADER_SRC);

    adSlots.forEach(function (slot) {
      if (slot.dataset.adLoaded === "true") return;
      slot.dataset.adLoaded = "true";

      const wrapper = document.createElement("aside");
      wrapper.setAttribute("aria-label", "Iklan");
      wrapper.className = "mt-8 pt-6 border-t border-zinc-800/60 text-center";

      const label = document.createElement("span");
      label.className = "text-[10px] uppercase tracking-widest text-zinc-400 block mb-2";
      label.textContent = "Iklan";
      wrapper.appendChild(label);

      const inner = document.createElement("div");
      wrapper.appendChild(inner);

      try {
        const range = document.createRange();
        range.selectNodeContents(inner);
        const fragment = range.createContextualFragment(AD_SLOT_HTML);
        inner.appendChild(fragment);
        slot.appendChild(wrapper);
      } catch (e) {
        // Lewati slot secara senyap jika diblokir kebijakan CSP/Trusted Types
        slot.dataset.adLoaded = "error";
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAds);
  } else {
    initAds();
  }
})();
