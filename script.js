/* ==========================================================================
   Dr. Kanagaraj Rajagopal - Personal Academic Website Interactivity
   ========================================================================== */

const PUBLICATIONS = [
  {
    year: 2026,
    type: "journal",
    typeLabel: "Journal Article",
    authors: "Rajagopal, K., Gupta, A., Gupta, A., Jha, S., Sharma, M. & Mishra, R.K.",
    title: "Air quality management during the G20 summit: strategies for urban pollution reduction",
    venue: "Environmental Monitoring and Assessment, 198, 795",
    linkLabel: "DOI",
    url: "https://doi.org/10.1007/s10661-026-15624-3",
    citation: "Rajagopal, K., Gupta, A., Gupta, A., Jha, S., Sharma, M. & Mishra, R.K. (2026). Air quality management during the G20 summit: strategies for urban pollution reduction. Environmental Monitoring and Assessment, 198, 795. https://doi.org/10.1007/s10661-026-15624-3"
  },
  {
    year: 2025,
    type: "journal",
    typeLabel: "Journal Article",
    authors: "Rajagopal, K., Mohan, V., Sharma, M., Yadav, S.K., Sahu, V., Mishra, R.K., et al.",
    title: "Impact of the odd-even scheme on particulate matter reduction in Delhi traffic intersections",
    venue: "Particulate Science and Technology, 1-12",
    linkLabel: "DOI",
    url: "https://doi.org/10.1080/02726351.2025.2558979",
    citation: "Rajagopal, K., Mohan, V., Sharma, M., Yadav, S.K., Sahu, V., Mishra, R.K., et al. (2025). Impact of the odd-even scheme on particulate matter reduction in Delhi traffic intersections. Particulate Science and Technology, 1-12. https://doi.org/10.1080/02726351.2025.2558979"
  },
  {
    year: 2025,
    type: "journal",
    typeLabel: "Journal Article",
    authors: "Saxena, M., Rajagopal, K. & Mishra, R.K.",
    title: "Air pollution associated health impact assessment in a higher educational institution of South Asian megacity Delhi",
    venue: "Aerosol Science and Engineering",
    linkLabel: "DOI",
    url: "https://doi.org/10.1007/s41810-025-00337-w",
    citation: "Saxena, M., Rajagopal, K. & Mishra, R.K. (2025). Air pollution associated health impact assessment in a higher educational institution of South Asian megacity Delhi. Aerosol Science and Engineering. https://doi.org/10.1007/s41810-025-00337-w"
  },
  {
    year: 2025,
    type: "journal",
    typeLabel: "Journal Article",
    authors: "Sharma, K., Goyal, M., Mishra, R.K., Vijayakumar, T., Kumar, P. & Rajagopal, K.",
    title: "Air quality status and estimated health exposure in major metropolitan Indian cities",
    venue: "Aerosol Science and Engineering",
    linkLabel: "DOI",
    url: "https://doi.org/10.1007/s41810-024-00278-w",
    citation: "Sharma, K., Goyal, M., Mishra, R.K., Vijayakumar, T., Kumar, P. & Rajagopal, K. (2025). Air quality status and estimated health exposure in major metropolitan Indian cities. Aerosol Science and Engineering. https://doi.org/10.1007/s41810-024-00278-w"
  },
  {
    year: 2024,
    type: "journal",
    typeLabel: "Journal Article",
    authors: "Rajagopal, K., Ramachandran, S. & Mishra, R.K.",
    title: "Traffic-induced nanoparticle emissions and associated respiratory risk analysis using measurements conducted in a roadside environment",
    venue: "Air Quality, Atmosphere & Health",
    linkLabel: "DOI",
    url: "https://doi.org/10.1007/s11869-024-01689-x",
    citation: "Rajagopal, K., Ramachandran, S. & Mishra, R.K. (2024). Traffic-induced nanoparticle emissions and associated respiratory risk analysis using measurements conducted in a roadside environment. Air Quality, Atmosphere & Health. https://doi.org/10.1007/s11869-024-01689-x"
  },
  {
    year: 2024,
    type: "journal",
    typeLabel: "Journal Article",
    authors: "Rajagopal, K., Ramachandran, S. & Mishra, R.K.",
    title: "Influence of local meteorology and gaseous emission on atmospheric nanoparticle concentrations in the pedestrian way in the urban region",
    venue: "Atmospheric Pollution Research, 102358",
    linkLabel: "DOI",
    url: "https://doi.org/10.1016/j.apr.2024.102358",
    citation: "Rajagopal, K., Ramachandran, S. & Mishra, R.K. (2024). Influence of local meteorology and gaseous emission on atmospheric nanoparticle concentrations in the pedestrian way in the urban region. Atmospheric Pollution Research, 102358. https://doi.org/10.1016/j.apr.2024.102358"
  },
  {
    year: 2024,
    type: "journal",
    typeLabel: "Journal Article",
    authors: "Rajagopal, K., Ramachandran, S. & Mishra, R.K.",
    title: "Seasonal variation of particle number concentration in a busy urban street with exposure assessment and deposition in human respiratory tract",
    venue: "Chemosphere, 366, 143470",
    linkLabel: "DOI",
    url: "https://doi.org/10.1016/j.chemosphere.2024.143470",
    citation: "Rajagopal, K., Ramachandran, S. & Mishra, R.K. (2024). Seasonal variation of particle number concentration in a busy urban street with exposure assessment and deposition in human respiratory tract. Chemosphere, 366, 143470. https://doi.org/10.1016/j.chemosphere.2024.143470"
  },
  {
    year: 2024,
    type: "journal",
    typeLabel: "Journal Article",
    authors: "Rajagopal, K., Ramachandran, S. & Mishra, R.K.",
    title: "Size-resolved particle contribution to vehicle-induced ultrafine particle number concentration in a metropolitan curbside region",
    venue: "Atmospheric Environment, 337, 120773",
    linkLabel: "DOI",
    url: "https://doi.org/10.1016/j.atmosenv.2024.120773",
    citation: "Rajagopal, K., Ramachandran, S. & Mishra, R.K. (2024). Size-resolved particle contribution to vehicle-induced ultrafine particle number concentration in a metropolitan curbside region. Atmospheric Environment, 337, 120773. https://doi.org/10.1016/j.atmosenv.2024.120773"
  },
  {
    year: 2024,
    type: "journal",
    typeLabel: "Journal Article",
    authors: "Rajagopal, K., Mohan, V. & Mishra, R.K.",
    title: "Are Delhi residents exposed to lesser particle number concentration due to the firework ban in the city?",
    venue: "Air Quality, Atmosphere & Health, 17, 1617-1627",
    linkLabel: "DOI",
    url: "https://doi.org/10.1007/s11869-024-01532-3",
    citation: "Rajagopal, K., Mohan, V. & Mishra, R.K. (2024). Are Delhi residents exposed to lesser particle number concentration due to the firework ban in the city? Air Quality, Atmosphere & Health, 17, 1617-1627. https://doi.org/10.1007/s11869-024-01532-3"
  },
  {
    year: 2023,
    type: "journal",
    typeLabel: "Journal Article",
    authors: "Rajagopal, K., Ramachandran, S. & Mishra, R.K.",
    title: "Roadside measurements of nanoparticles and their dynamics in relation to traffic sources in Delhi: Impact of restrictions and pollution events",
    venue: "Urban Climate, 51, 101625",
    linkLabel: "DOI",
    url: "https://doi.org/10.1016/j.uclim.2023.101625",
    citation: "Rajagopal, K., Ramachandran, S. & Mishra, R.K. (2023). Roadside measurements of nanoparticles and their dynamics in relation to traffic sources in Delhi: Impact of restrictions and pollution events. Urban Climate, 51, 101625. https://doi.org/10.1016/j.uclim.2023.101625"
  },
  {
    year: 2025,
    type: "chapter",
    typeLabel: "Book Chapter",
    authors: "Goyal, M., Sharma, K., Mishra, R.K., Kumar, T.V. & Rajagopal, K.",
    title: "Fuel usage policy implementation toward sustainability and household air pollution reduction in Indian Subcontinent",
    venue: "In: Gautam, S. et al. (Eds.), Blue Sky, Blue Water, Springer, Cham",
    linkLabel: "DOI",
    url: "https://doi.org/10.1007/978-3-031-82559-0_7",
    citation: "Goyal, M., Sharma, K., Mishra, R.K., Kumar, T.V. & Rajagopal, K. (2025). Fuel usage policy implementation toward sustainability and household air pollution reduction in Indian Subcontinent. In: Gautam, S. et al. (Eds.), Blue Sky, Blue Water. Springer, Cham. https://doi.org/10.1007/978-3-031-82559-0_7"
  },
  {
    year: 2020,
    type: "chapter",
    typeLabel: "Book Chapter",
    authors: "Yadav, S.K., Rajagopal, K., Priya, A.K. & Sharma, G.D.",
    title: "Smart waste management and energy extraction from waste in Indian Smart Cities - a review",
    venue: "In: Contaminants and Clean Technologies, CRC Press, pp. 321-330",
    linkLabel: "",
    url: "",
    citation: "Yadav, S.K., Rajagopal, K., Priya, A.K. & Sharma, G.D. (2020). Smart waste management and energy extraction from waste in Indian Smart Cities - a review. In: Contaminants and Clean Technologies. CRC Press, pp. 321-330."
  },
  {
    year: 2019,
    type: "chapter",
    typeLabel: "Book Chapter",
    authors: "Yadav, S.K. & Rajagopal, K.",
    title: "Hydroponic treatment system plant for canteen wastewater treatment",
    venue: "In: Zero Waste, CRC Press, pp. 187-202",
    linkLabel: "DOI",
    url: "https://doi.org/10.1201/9780429059247-12",
    citation: "Yadav, S.K. & Rajagopal, K. (2019). Hydroponic treatment system plant for canteen wastewater treatment. In: Zero Waste. CRC Press, pp. 187-202. https://doi.org/10.1201/9780429059247-12"
  },
  {
    year: 2019,
    type: "chapter",
    typeLabel: "Book Chapter",
    authors: "Kumar, P. & Rajagopal, K.",
    title: "Plastic for sustainability - fundamentals of plastic waste management",
    venue: "DBH Publishers & Distributors, Vol. 12, pp. 142-144",
    linkLabel: "",
    url: "",
    citation: "Kumar, P. & Rajagopal, K. (2019). Plastic for sustainability - fundamentals of plastic waste management. DBH Publishers & Distributors, Vol. 12, pp. 142-144."
  },
  {
    year: 2023,
    type: "conference",
    typeLabel: "Conference Proceedings",
    authors: "Rajagopal, K., Ramachandran, S. & Mishra, R.K.",
    title: "Traffic-induced ultrafine particle concentration in megacity Delhi",
    venue: "Lecture Notes in Civil Engineering, 582, Springer",
    linkLabel: "DOI",
    url: "https://doi.org/10.1007/978-981-96-2359-4_8",
    citation: "Rajagopal, K., Ramachandran, S. & Mishra, R.K. (2023). Traffic-induced ultrafine particle concentration in megacity Delhi. Lecture Notes in Civil Engineering, 582, Springer. https://doi.org/10.1007/978-981-96-2359-4_8"
  },
  {
    year: 2022,
    type: "conference",
    typeLabel: "Conference Proceedings",
    authors: "Rajagopal, K., Ramachandran, S. & Mishra, R.K.",
    title: "Measurements of size-resolved nanoparticle concentration and its distribution in polluted urban environment during induced firework event",
    venue: "Lecture Notes in Civil Engineering, 582, Springer",
    linkLabel: "DOI",
    url: "https://doi.org/10.1007/978-981-96-2359-4_24",
    citation: "Rajagopal, K., Ramachandran, S. & Mishra, R.K. (2022). Measurements of size-resolved nanoparticle concentration and its distribution in polluted urban environment during induced firework event. Lecture Notes in Civil Engineering, 582, Springer. https://doi.org/10.1007/978-981-96-2359-4_24"
  }
];

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "absolute";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    document.body.removeChild(area);
    showToast(successMsg);
  }
}

/* ---------- Theme Toggle ---------- */
function initTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem("kr-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = saved || (prefersDark ? "dark" : "light");
  root.setAttribute("data-theme", initial);

  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("kr-theme", next);
  });
}

/* ---------- Mobile Navigation & Scroll Spy ---------- */
function initNavigation() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  const links = document.querySelectorAll(".nav-link");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const sections = document.querySelectorAll("main section[id]");
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        links.forEach((lnk) => {
          lnk.classList.toggle("active", lnk.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ---------- Helper: Highlight Author Safely ---------- */
function buildAuthorsNode(authorsText) {
  const p = document.createElement("p");
  p.className = "pub-authors";
  const target = "Rajagopal, K.";
  const parts = authorsText.split(target);
  parts.forEach((part, idx) => {
    if (part) p.append(document.createTextNode(part));
    if (idx < parts.length - 1) {
      const strong = document.createElement("strong");
      strong.textContent = target;
      p.append(strong);
    }
  });
  return p;
}

/* ---------- Publications Filter & Rendering ---------- */
function initPublications() {
  const listEl = document.getElementById("pub-list");
  const countEl = document.getElementById("pub-count");
  const emptyEl = document.getElementById("pub-empty");
  const searchEl = document.getElementById("pub-search");
  const typeBtns = document.querySelectorAll(".filter-btn");
  const yearBtns = document.querySelectorAll(".year-btn");
  const resetBtn = document.getElementById("reset-filters");

  if (!listEl) return;

  const state = {
    type: "all",
    year: "all",
    query: ""
  };

  function createPubCard(pub) {
    const article = document.createElement("article");
    article.className = "card pub-item";

    const info = document.createElement("div");

    const badges = document.createElement("div");
    badges.className = "pub-badges";

    const yearSpan = document.createElement("span");
    yearSpan.className = "pub-year";
    yearSpan.textContent = String(pub.year);

    const typeSpan = document.createElement("span");
    typeSpan.className = "pub-type";
    typeSpan.textContent = pub.typeLabel;

    badges.append(yearSpan, typeSpan);

    const titleEl = document.createElement("h3");
    titleEl.className = "pub-title";
    titleEl.textContent = pub.title;

    const authorsEl = buildAuthorsNode(pub.authors);

    const venueEl = document.createElement("p");
    venueEl.className = "pub-venue";
    venueEl.textContent = pub.venue;

    info.append(badges, titleEl, authorsEl, venueEl);

    const actions = document.createElement("div");
    actions.className = "pub-actions";

    if (pub.url) {
      const link = document.createElement("a");
      link.className = "btn btn-primary btn-sm";
      link.href = pub.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${pub.linkLabel} ↗`;
      actions.append(link);
    }

    const citeBtn = document.createElement("button");
    citeBtn.type = "button";
    citeBtn.className = "btn btn-secondary btn-sm";
    citeBtn.textContent = "Copy Citation";
    citeBtn.addEventListener("click", () => {
      copyText(pub.citation, "Citation copied to clipboard");
    });

    actions.append(citeBtn);
    article.append(info, actions);
    return article;
  }

  function render() {
    const q = state.query.trim().toLowerCase();
    const filtered = PUBLICATIONS.filter((pub) => {
      const matchType = state.type === "all" || pub.type === state.type;
      const matchYear =
        state.year === "all" ||
        (state.year === "earlier" ? pub.year <= 2022 : String(pub.year) === state.year);
      const matchQuery =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        pub.typeLabel.toLowerCase().includes(q) ||
        String(pub.year).includes(q);
      return matchType && matchYear && matchQuery;
    });

    listEl.replaceChildren(...filtered.map(createPubCard));
    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${PUBLICATIONS.length} publications`;
    }
    if (emptyEl) {
      emptyEl.classList.toggle("hidden", filtered.length > 0);
    }
  }

  typeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      typeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.type = btn.dataset.type || "all";
      render();
    });
  });

  yearBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      yearBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.year = btn.dataset.year || "all";
      render();
    });
  });

  if (searchEl) {
    searchEl.addEventListener("input", (e) => {
      state.query = e.target.value;
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state.type = "all";
      state.year = "all";
      state.query = "";
      if (searchEl) searchEl.value = "";
      typeBtns.forEach((b) => b.classList.toggle("active", b.dataset.type === "all"));
      yearBtns.forEach((b) => b.classList.toggle("active", b.dataset.year === "all"));
      render();
    });
  }

  render();
}

/* ---------- Multi-Modal Atmospheric Aerosol Dispersion Canvas ---------- */
function initAerosolCanvas() {
  const canvas = document.getElementById("aerosol-canvas");
  if (!canvas) return;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let particles = [];
  let rafId = null;
  const mouse = { x: -9999, y: -9999 };
  canvas.parentElement?.addEventListener("mousemove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  canvas.parentElement?.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.max(24, Math.min(48, Math.floor(rect.width / 28)));
    particles = Array.from({ length: count }, (_, idx) => {
      const modeRoll = idx % 10;
      const mode = modeRoll < 6 ? "ufp" : (modeRoll < 9 ? "acc" : "coarse");
      const r = mode === "ufp" ? (1.2 + Math.random() * 1.4) : (mode === "acc" ? (2.2 + Math.random() * 1.4) : (3.4 + Math.random() * 1.5));
      return {
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        r,
        mode,
        vx: 0.12 + (Math.random() - 0.3) * 0.28,
        vy: (Math.random() - 0.5) * 0.24
      };
    });
  }

  function step() {
    if (document.hidden) {
      rafId = requestAnimationFrame(step);
      return;
    }

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const colors = {
      ufp: isDark ? "rgba(45, 212, 191, 0.38)" : "rgba(13, 148, 136, 0.28)",
      acc: isDark ? "rgba(56, 189, 248, 0.30)" : "rgba(11, 45, 92, 0.20)",
      coarse: isDark ? "rgba(245, 158, 11, 0.28)" : "rgba(180, 83, 9, 0.20)"
    };
    const lineColor = isDark ? "rgba(56, 189, 248, 0.10)" : "rgba(11, 45, 92, 0.07)";
    const mouseLineColor = isDark ? "rgba(45, 212, 191, 0.24)" : "rgba(13, 148, 136, 0.18)";

    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x > w + 10) p.x = -10;
      if (p.x < -10) p.x = w + 10;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = colors[p.mode];
      ctx.fill();

      const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (md < 145) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = mouseLineColor;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 125) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = lineColor;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    rafId = requestAnimationFrame(step);
  }

  resize();
  window.addEventListener("resize", resize);
  rafId = requestAnimationFrame(step);
  window.addEventListener("beforeunload", () => cancelAnimationFrame(rafId));
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initPublications();
  initMediaCoverage();
  initScrollEffects();
  initRevealAnimations();
  initHeroCounters();
  initPodcastEmbed();
  initParticleScale();
  initAerosolCanvas();

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.copy;
      const msg = btn.dataset.msg || "Copied to clipboard";
      if (value) copyText(value, msg);
    });
  });

  const yearNow = document.getElementById("year-now");
  if (yearNow) {
    yearNow.textContent = String(new Date().getFullYear());
  }
});

/* ---------- Media Coverage Data & Explorer ---------- */
const MEDIA_ARTICLES = [
  {
    "id": 1,
    "date": "27 May 2025",
    "studyKey": "study4",
    "studyShort": "May 2025 · Infant & Respiratory Risk",
    "journal": "Air Quality, Atmosphere & Health (2025)",
    "studyDoi": "https://doi.org/10.1007/s11869-024-01689-x",
    "outlet": "The Times of India",
    "language": "English",
    "langGroup": "english",
    "headline": "Fineprint of Pollution: Why Roadsides Tell a Toxic Tale",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": true,
    "url": "https://timesofindia.indiatimes.com/city/delhi/fineprint-of-pollution-why-roadsides-tell-a-toxic-tale/articleshow/121419995.cms",
    "statusLabel": "Live Link"
  },
  {
    "id": 2,
    "date": "27 May 2025",
    "studyKey": "study4",
    "studyShort": "May 2025 · Infant & Respiratory Risk",
    "journal": "Air Quality, Atmosphere & Health (2025)",
    "studyDoi": "https://doi.org/10.1007/s11869-024-01689-x",
    "outlet": "Dainik Jagran (दैनिक जागरण)",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "तीन माह के शिशु के फेफड़े तक पहुंच रहे हैं वायुमंडल में मौजूद सूक्ष्म कण",
    "englishTranslation": "Micro-particles in the atmosphere are reaching the lungs of three-month-old infants (Dainik Jagran report on DTU study)",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": true,
    "url": "https://www.jagran.com/delhi/new-delhi-city-ncr-new-delhi-city-news-pollution-reaching-infants-lungs-dtu-report-23947992.html",
    "statusLabel": "Live Link"
  },
  {
    "id": 3,
    "date": "14 Jan 2025",
    "studyKey": "study3",
    "studyShort": "Jan 2025 · Pedestrian Exposure",
    "journal": "Chemosphere, 366, 143470 (2024)",
    "studyDoi": "https://doi.org/10.1016/j.chemosphere.2024.143470",
    "outlet": "The Times of India",
    "language": "English",
    "langGroup": "english",
    "headline": "Deep inside your lungs: Delhi roads expose pedestrians to millions of harmful nanoparticles daily",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": true,
    "url": "https://timesofindia.indiatimes.com/city/delhi/deep-inside-your-lungs-nanoparticles/articleshow/117213903.cms",
    "statusLabel": "Live Link"
  },
  {
    "id": 4,
    "date": "14 Jan 2025",
    "studyKey": "study3",
    "studyShort": "Jan 2025 · Pedestrian Exposure",
    "journal": "Chemosphere, 366, 143470 (2024)",
    "studyDoi": "https://doi.org/10.1016/j.chemosphere.2024.143470",
    "outlet": "The Economic Times",
    "language": "English",
    "langGroup": "english",
    "headline": "Capital trap: New study shows where in Delhi your lungs have least chance of escaping nanoparticles",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": true,
    "url": "https://economictimes.indiatimes.com/news/india/capital-trap-new-study-shows-where-in-delhi-your-lungs-have-least-chance-of-escaping-nanoparticles/articleshow/117227635.cms?from=mdr",
    "statusLabel": "Live Link"
  },
  {
    "id": 5,
    "date": "14 Jan 2025",
    "studyKey": "study3",
    "studyShort": "Jan 2025 · Pedestrian Exposure",
    "journal": "Chemosphere, 366, 143470 (2024)",
    "studyDoi": "https://doi.org/10.1016/j.chemosphere.2024.143470",
    "outlet": "Navbharat Times (नवभारत टाइम्स)",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "दिल्ली में पैदल चलने से सीधे फेफड़े पर खतरा, पॉल्युशन पर यह रिसर्च रिपोर्ट सच में डरावनी है",
    "englishTranslation": "Walking in Delhi poses direct risk to lungs; this research report on pollution is truly alarming",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": true,
    "url": "https://navbharattimes.indiatimes.com/india/pedestrians-at-greater-risk-as-concentration-of-nano-particles-30-percent-higher-on-urban-roadsides-says-a-research-report/articleshow/117221423.cms",
    "statusLabel": "Live Link"
  },
  {
    "id": 6,
    "date": "14 Jan 2025",
    "studyKey": "study3",
    "studyShort": "Jan 2025 · Pedestrian Exposure",
    "journal": "Chemosphere, 366, 143470 (2024)",
    "studyDoi": "https://doi.org/10.1016/j.chemosphere.2024.143470",
    "outlet": "The Indian Express",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticles from vehicular emissions pose significant health risks to Delhi residents, says study",
    "englishTranslation": "",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "https://indianexpress.com/article/cities/delhi/delhi-pollution-vehicular-emissions-9778584/",
    "statusLabel": "Live Link"
  },
  {
    "id": 7,
    "date": "14 Jan 2025",
    "studyKey": "study3",
    "studyShort": "Jan 2025 · Pedestrian Exposure",
    "journal": "Chemosphere, 366, 143470 (2024)",
    "studyDoi": "https://doi.org/10.1016/j.chemosphere.2024.143470",
    "outlet": "Dainik Jagran (दैनिक जागरण)",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "वायु प्रदूषण से सड़क के पास रहने वालों को सर्वाधिक रहता है खतरा",
    "englishTranslation": "People living near roads face the highest risk from air pollution",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "",
    "statusLabel": "Print Edition"
  },
  {
    "id": 8,
    "date": "16 Oct 2024",
    "studyKey": "study2",
    "studyShort": "Oct 2024 · Firecracker Ban",
    "journal": "Air Quality, Atmosphere & Health, 17, 1617-1627",
    "studyDoi": "https://doi.org/10.1007/s11869-024-01532-3",
    "outlet": "The Times of India",
    "language": "English",
    "langGroup": "english",
    "headline": "Cracker ban led to 18% dip in nanoparticles in 2022: Study",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": true,
    "url": "https://timesofindia.indiatimes.com/city/delhi/significant-18-decrease-in-air-nanoparticles-due-to-cracker-ban-new-study-reveals/articleshow/114260189.cms",
    "statusLabel": "Live Link"
  },
  {
    "id": 9,
    "date": "16 Oct 2024",
    "studyKey": "study2",
    "studyShort": "Oct 2024 · Firecracker Ban",
    "journal": "Air Quality, Atmosphere & Health, 17, 1617-1627",
    "studyDoi": "https://doi.org/10.1007/s11869-024-01532-3",
    "outlet": "The Indian Express",
    "language": "English",
    "langGroup": "english",
    "headline": "Firecracker ban can reduce nanoparticle emissions by around 22%: Study",
    "englishTranslation": "",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": true,
    "url": "https://indianexpress.com/article/cities/delhi/firecracker-ban-reduce-nanoparticle-emissions-study-9623488/",
    "statusLabel": "Live Link"
  },
  {
    "id": 10,
    "date": "15 Oct 2024",
    "studyKey": "study2",
    "studyShort": "Oct 2024 · Firecracker Ban",
    "journal": "Air Quality, Atmosphere & Health, 17, 1617-1627",
    "studyDoi": "https://doi.org/10.1007/s11869-024-01532-3",
    "outlet": "Dainik Jagran (दैनिक जागरण)",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "पटाख़ों पर प्रतिबन्ध से दिल्ली के प्रदूषण में आई कमी",
    "englishTranslation": "Ban on firecrackers led to reduction in Delhi's pollution",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "",
    "statusLabel": "Print Edition"
  },
  {
    "id": 11,
    "date": "05 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "IANS (Indo-Asian News Service)",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticle emissions from vehicles in Delhi may raise health risks: Study",
    "englishTranslation": "",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "https://ianslive.in/nanoparticle-emissions-from-vehicles-in-delhi-may-raise-health-risks-study--20231004181506",
    "statusLabel": "Live Link"
  },
  {
    "id": 12,
    "date": "05 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Mid-day",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticle emissions from vehicles in Delhi may raise health risks: Study",
    "englishTranslation": "",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "https://www.mid-day.com/lifestyle/health-and-fitness/article/nanoparticle-emissions-from-vehicles-in-delhi-may-raise-health-risks-study-23312642",
    "statusLabel": "Live Link"
  },
  {
    "id": 13,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Gulf News",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticle emissions from vehicles in Delhi may raise health risks: Study",
    "englishTranslation": "",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": true,
    "url": "https://gulfnews.com/world/asia/india/nanoparticle-emissions-from-vehicles-in-delhi-may-raise-health-risks-study-1.1696428798372",
    "statusLabel": "Live Link"
  },
  {
    "id": 14,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "The Times of India (Delhi)",
    "language": "English",
    "langGroup": "english",
    "headline": "After lockdown, 35% rise in nanoparticle emissions",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": true,
    "url": "https://m.timesofindia.com/city/delhi/after-lockdown-35-rise-in-nanoparticle-emissions/articleshow/104150869.cms",
    "statusLabel": "Live Link"
  },
  {
    "id": 15,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "The Times of India (Nagpur)",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticles pose mega risk to Delhi",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": false,
    "url": "https://m.timesofindia.com/city/nagpur/nanoparticles-pose-mega-risk-to-delhi/articleshow/104140369.cms",
    "statusLabel": "Live Link"
  },
  {
    "id": 16,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "CSIR-CRRI (Central Road Research Institute)",
    "language": "English",
    "langGroup": "english",
    "headline": "After lockdown, 35% rise in nanoparticle emissions (CSIR-CRRI News Archive)",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": false,
    "url": "",
    "statusLabel": "Archived / Expired Link"
  },
  {
    "id": 17,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "ET HealthWorld (The Economic Times)",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticle emissions from Delhi's transport sector could trigger significant health risks: Study",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": false,
    "url": "https://health.economictimes.indiatimes.com/news/industry/nanoparticle-emissions-from-delhis-transport-sector-could-trigger-significant-health-risks-study/104144493",
    "statusLabel": "Live Link"
  },
  {
    "id": 18,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "News9 Live",
    "language": "English",
    "langGroup": "english",
    "headline": "Delhi witnesses rise in nanoparticle emissions from transport sector that may lead to serious health risks: Study",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": false,
    "url": "https://www.news9live.com/health/delhi-witnesses-rise-in-nanoparticle-emissions-from-transport-sector-that-may-lead-to-serious-health-risks-study-2308001",
    "statusLabel": "Live Link"
  },
  {
    "id": 19,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Business Standard",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticle emissions from vehicles in Delhi pose health risks: Study",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": true,
    "url": "https://www.business-standard.com/india-news/nanoparticle-emissions-from-vehicles-in-delhi-pose-health-risks-study-123100300621_1.html",
    "statusLabel": "Live Link"
  },
  {
    "id": 20,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "The Siasat Daily",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticle emissions from vehicles in Delhi may raise health risks: Study",
    "englishTranslation": "",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "https://www.siasat.com/nanoparticle-emissions-from-vehicles-in-delhi-may-raise-health-risks-study-2712826/",
    "statusLabel": "Live Link"
  },
  {
    "id": 21,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Lokmat Times",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticle emissions from vehicles in Delhi may raise health risks: Study",
    "englishTranslation": "",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "https://www.lokmattimes.com/international/nanoparticle-emissions-from-vehicles-in-delhi-may-raise-health-risks-study-1/",
    "statusLabel": "Live Link"
  },
  {
    "id": 22,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Janta Se Rishta",
    "language": "Hindi / English",
    "langGroup": "hindi",
    "headline": "दिल्ली में वाहनों से निकलने वाले नैनोकणों से स्वास्थ्य जोखिम बढ़ सकता है: अध्ययन | Nanoparticle emissions from vehicles in Delhi may raise health risks",
    "englishTranslation": "Nanoparticle emissions from vehicles in Delhi may raise health risks: Study",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "https://jantaserishta.com/science/nanoparticle-emissions-from-vehicles-in-delhi-may-raise-health-risks-study-2878868",
    "statusLabel": "Live Link"
  },
  {
    "id": 23,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Dainik Bhaskar Live (Bhaskar Live)",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticle emissions from vehicles in Delhi may raise health risks: Study",
    "englishTranslation": "",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "",
    "statusLabel": "Archived / Expired Link"
  },
  {
    "id": 24,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Glamsham",
    "language": "English",
    "langGroup": "english",
    "headline": "Study: Nanoparticle emissions from vehicles in Delhi may raise health risks",
    "englishTranslation": "",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "",
    "statusLabel": "Archived / Expired Link"
  },
  {
    "id": 25,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Amrit Vichar (अमृत विचार)",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "Nanoparticle emissions from vehicles on Delhi roads may pose health risks: Study (Hindi body)",
    "englishTranslation": "Nanoparticle emissions from vehicles on Delhi roads may pose health risks: Study",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "",
    "statusLabel": "Archived / Expired Link"
  },
  {
    "id": 26,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Eastern Mirror Nagaland",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticle Emissions From Vehicles in Delhi May Raise Health Risks - Study",
    "englishTranslation": "",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "https://easternmirrornagaland.com/nanoparticle-emissions-from-vehicles-in-delhi-may-raise-health-risks-study/",
    "statusLabel": "Live Link"
  },
  {
    "id": 27,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Jansatta (जनसत्ता)",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "दिल्ली में वाहनों से नैनो-कण का उत्सर्जन स्वास्थ्य के लिए खतरा",
    "englishTranslation": "Nanoparticle emissions from vehicles in Delhi are a threat to health",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "",
    "statusLabel": "Print Edition"
  },
  {
    "id": 28,
    "date": "04 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "MSN / LiveHindustan (English Translation)",
    "language": "English",
    "langGroup": "english",
    "headline": "Dangerous levels of nanoparticles have been found in the environment of Delhi",
    "englishTranslation": "",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "",
    "statusLabel": "Archived / Expired Link"
  },
  {
    "id": 29,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Business Telegraph (Telegraph UK)",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticle emissions from Delhi's transport sector could trigger significant health risks: Study",
    "englishTranslation": "",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "",
    "statusLabel": "Archived / Expired Link"
  },
  {
    "id": 30,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "PTI / Construction World",
    "language": "English",
    "langGroup": "english",
    "headline": "Delhi transport sector could trigger significant health risk",
    "englishTranslation": "",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "https://www.constructionworld.in/transport-infrastructure/highways-and-roads-infrastructure/delhi-transport-sector-could-trigger-significant-health-risk/45348",
    "statusLabel": "Live Link"
  },
  {
    "id": 31,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "PTI Bhasha (पीटीआई भाषा)",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "दिल्ली में सड़कों पर वाहनों से नैनोकण का उत्सर्जन स्वास्थ्य जोखिम पैदा कर सकता है: अध्ययन",
    "englishTranslation": "Nanoparticle emissions from vehicles on Delhi roads may pose health risks: Study",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "https://bhasha.ptinews.com/news/national/542488.html",
    "statusLabel": "Live Link"
  },
  {
    "id": 32,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Moneycontrol",
    "language": "English",
    "langGroup": "english",
    "headline": "Delhi sees rise in nanoparticle emissions, researchers warn of serious health risks",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": false,
    "url": "https://www.moneycontrol.com/news/trends/health/delhi-sees-rise-in-nanoparticle-emissions-researchers-warn-of-serious-health-risks-11471171.html",
    "statusLabel": "Live Link"
  },
  {
    "id": 33,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "The Indian Express",
    "language": "English",
    "langGroup": "english",
    "headline": "'Nanoparticles from vehicle fumes can cause acute illness': Study looks at 2021 Delhi data over two periods",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": true,
    "url": "https://indianexpress.com/article/cities/delhi/nanoparticles-from-vehicle-fumes-can-cause-acute-illness-study-looks-at-2021-delhi-data-over-two-periods-8967313/",
    "statusLabel": "Live Link"
  },
  {
    "id": 34,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "The Economic Times",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticle emissions from Delhi's transport sector could trigger significant health risks: Study",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": false,
    "url": "https://m.economictimes.com/news/india/nanoparticle-emissions-from-delhis-transport-sector-could-trigger-significant-health-risks-study/articleshow/104131175.cms",
    "statusLabel": "Live Link"
  },
  {
    "id": 35,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "ET Auto (The Economic Times)",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticle emissions from Delhi's transport sector could trigger significant health risks: Study",
    "englishTranslation": "",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "",
    "statusLabel": "Archived / Expired Link"
  },
  {
    "id": 36,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Hindustan (हिन्दुस्तान)",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "दिल्ली की हवा में नैनोकण का खतरनाक स्तर, वैज्ञानिकों ने किया आगाह, किन्हें ज्यादा जोखिम?",
    "englishTranslation": "Dangerous level of nanoparticles in Delhi's air, scientists warn, who is at greater risk?",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": true,
    "url": "https://www.livehindustan.com/ncr/story-delhi-pollution-news-dangerous-level-of-nanoparticle-in-delhi-air-scientists-warn-8796271.html",
    "statusLabel": "Live Link"
  },
  {
    "id": 37,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "ThePrint Hindi (द प्रिंट हिन्दी)",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "दिल्ली में सड़कों पर वाहनों से नैनोकण का उत्सर्जन स्वास्थ्य जोखिम पैदा कर सकता है: अध्ययन",
    "englishTranslation": "Nanoparticle emissions from vehicles on Delhi roads may pose health risks: Study",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "https://hindi.theprint.in/india/nanoparticle-emissions-from-vehicles-on-delhi-roads-may-pose-health-risks-study/608728/",
    "statusLabel": "Live Link"
  },
  {
    "id": 38,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "NewsClick Hindi (न्यूज़क्लिक)",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "दिल्ली में सड़कों पर वाहनों से नैनोकण का उत्सर्जन स्वास्थ्य जोखिम पैदा कर सकता है: अध्ययन",
    "englishTranslation": "Nanoparticle emissions from vehicles on Delhi roads may pose health risks: Study",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "",
    "statusLabel": "Archived / Expired Link"
  },
  {
    "id": 39,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Navbharat Times (नवभारत टाइम्स)",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "दिल्ली की हवा में तैर रहा सांस का 'दुश्मन', जानें क्यों डरा रही ये नई स्टडी",
    "englishTranslation": "An 'enemy' of breath is floating in Delhi's air; know why this new study is frightening",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "https://navbharattimes.indiatimes.com/metro/delhi/other-news/delhi-air-pollution-study-show-nanoparticle-emissions-from-vehicles-pose-health-risks/articleshow/104135338.cms",
    "statusLabel": "Live Link"
  },
  {
    "id": 40,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "The Patriot",
    "language": "English",
    "langGroup": "english",
    "headline": "Study Reveals Potential Health Risks Due to Nanoparticle Emissions from Delhi's Transportation Sector",
    "englishTranslation": "",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "https://thepatriot.in/environment/study-reveals-potential-health-risks-due-to-nanoparticle-emissions-from-delhis-transportation-sector-41071",
    "statusLabel": "Live Link"
  },
  {
    "id": 41,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Climate Samurai",
    "language": "English",
    "langGroup": "english",
    "headline": "Delhi Grapples with Soaring Levels of Hazardous Nanoparticles in Urban Air: study",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": false,
    "url": "https://climatesamurai.com/2023/10/03/delhi-grapples-with-soaring-levels-of-hazardous-nanoparticles-in-urban-air-study/",
    "statusLabel": "Live Link"
  },
  {
    "id": 42,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Hindi Nav Samachar (नवसंचार समाचार)",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "दिल्ली की शहरी हवा में नैनोकणों के बढ़ते स्तर की चेतावनी",
    "englishTranslation": "Warning of rising levels of nanoparticles in Delhi's urban air",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": false,
    "url": "https://navsancharsamachar.com/%E0%A4%A6%E0%A4%BF%E0%A4%B2%E0%A5%8D%E0%A4%B2%E0%A5%80-%E0%A4%95%E0%A5%80-%E0%A4%B6%E0%A4%B9%E0%A4%B0%E0%A5%80-%E0%A4%B9%E0%A4%B5%E0%A4%BE-%E0%A4%AE%E0%A5%87%E0%A4%82-%E0%A4%A8%E0%A5%88%E0%A4%A8/",
    "statusLabel": "Live Link"
  },
  {
    "id": 43,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "LatestLY Hindi (LatestLY हिन्दी)",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "देश की खबरें | दिल्ली में सड़कों पर वाहनों से नैनोकण का उत्सर्जन स्वास्थ्य जोखिम पैदा कर सकता है: अध्ययन",
    "englishTranslation": "National News | Nanoparticle emissions from vehicles on Delhi roads may pose health risks: Study",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "",
    "statusLabel": "Archived / Expired Link"
  },
  {
    "id": 44,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Dynamite News (डाइनामाइट न्यूज़)",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "दिल्ली में सड़कों पर वाहनों से नैनोकण का उत्सर्जन स्वास्थ्य जोखिम पैदा कर सकता है: अध्ययन",
    "englishTranslation": "Nanoparticle emissions from vehicles on Delhi roads may pose health risks: Study",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "https://hindi.dynamitenews.com/story/nanoparticle-emissions-from-vehicles-on-delhi-roads-may-pose-health-risks-study",
    "statusLabel": "Live Link"
  },
  {
    "id": 45,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "IBC24",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "दिल्ली में सड़कों पर वाहनों से नैनोकण का उत्सर्जन स्वास्थ्य जोखिम पैदा कर सकता है: अध्ययन",
    "englishTranslation": "Nanoparticle emissions from vehicles on Delhi roads may pose health risks: Study",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "https://www.ibc24.in/country/nanoparticles-emissions-from-vehicles-on-roads-in-delhi-could-pose-health-risks-study-1764988.html",
    "statusLabel": "Live Link"
  },
  {
    "id": 46,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "ETV Bharat",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticle emissions from Delhi's transport sector could trigger significant health risks: Study",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": false,
    "url": "https://www.etvbharat.com/english/science-and-technology/nanoparticle-emissions-from-delhis-transport-sector-could-trigger-significant-health-risks/na20231003151528999999962",
    "statusLabel": "Live Link"
  },
  {
    "id": 47,
    "date": "03 Oct 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "NewsDrum",
    "language": "English",
    "langGroup": "english",
    "headline": "Nanoparticle emissions from Delhi's transport sector could trigger significant health risks: Study",
    "englishTranslation": "",
    "authorNamed": true,
    "verificationNote": "Author named in article",
    "highlight": false,
    "url": "",
    "statusLabel": "Archived / Expired Link"
  },
  {
    "id": 48,
    "date": "04 Aug 2023",
    "studyKey": "study1",
    "studyShort": "Aug-Oct 2023 · Roadside UFP Dynamics",
    "journal": "Urban Climate, 51, 101625 (2023)",
    "studyDoi": "https://doi.org/10.1016/j.uclim.2023.101625",
    "outlet": "Dainik Jagran (दैनिक जागरण)",
    "language": "Hindi",
    "langGroup": "hindi",
    "headline": "सड़कों के आसपास रहने वालों को नैनोपार्टिकल उत्सर्जन से खतरा",
    "englishTranslation": "Risk from nanoparticle emissions to residents living near roads",
    "authorNamed": false,
    "verificationNote": "Research study coverage / wire",
    "highlight": false,
    "url": "",
    "statusLabel": "Print Edition"
  }
];

function initMediaCoverage() {
  const listEl = document.getElementById("media-list");
  const countEl = document.getElementById("media-count");
  const emptyEl = document.getElementById("media-empty");
  const searchEl = document.getElementById("media-search");
  const studyBtns = document.querySelectorAll(".media-study-btn");
  const langBtns = document.querySelectorAll(".media-lang-btn");
  const toggleBtn = document.getElementById("media-toggle-all");
  const resetBtn = document.getElementById("media-reset-filters");

  if (!listEl) return;

  const state = {
    study: "all",
    lang: "all",
    query: "",
    showAll: false
  };

  function createMediaCard(item) {
    const card = document.createElement("article");
    card.className = "card media-card";

    const top = document.createElement("div");

    const meta = document.createElement("div");
    meta.className = "media-meta";

    const dateSpan = document.createElement("span");
    dateSpan.className = "media-date";
    dateSpan.textContent = item.date;

    const langSpan = document.createElement("span");
    langSpan.className = `media-badge ${item.langGroup === "hindi" ? "media-badge-hi" : "media-badge-en"}`;
    langSpan.textContent = item.language;

    meta.append(dateSpan, langSpan);

    if (item.authorNamed) {
      const namedSpan = document.createElement("span");
      namedSpan.className = "media-badge media-badge-named";
      namedSpan.textContent = "Author Named";
      meta.append(namedSpan);
    }

    const outletEl = document.createElement("div");
    outletEl.className = "media-outlet";
    outletEl.textContent = item.outlet;

    const titleEl = document.createElement("h3");
    titleEl.className = "media-headline";
    titleEl.textContent = item.headline;

    top.append(meta, outletEl, titleEl);

    if (item.englishTranslation) {
      const transEl = document.createElement("p");
      transEl.className = "media-trans";
      transEl.textContent = item.englishTranslation;
      top.append(transEl);
    }

    const footer = document.createElement("div");
    footer.className = "media-card-footer";

    const studyLink = document.createElement("a");
    studyLink.className = "media-study-link";
    studyLink.href = item.studyDoi;
    studyLink.target = "_blank";
    studyLink.rel = "noopener noreferrer";
    studyLink.textContent = `${item.studyShort} · Paper DOI ↗`;
    footer.append(studyLink);

    if (item.url) {
      const readLink = document.createElement("a");
      readLink.className = "btn btn-primary btn-sm";
      readLink.href = item.url;
      readLink.target = "_blank";
      readLink.rel = "noopener noreferrer";
      readLink.textContent = "Read Article ↗";
      footer.append(readLink);
    } else {
      const archSpan = document.createElement("span");
      archSpan.className = "media-archive-tag";
      archSpan.textContent = item.statusLabel;
      footer.append(archSpan);
    }

    card.append(top, footer);
    return card;
  }

  function render() {
    const q = state.query.trim().toLowerCase();
    const hasFilter = state.study !== "all" || state.lang !== "all" || q.length > 0;

    const matched = MEDIA_ARTICLES.filter((item) => {
      const matchStudy = state.study === "all" || item.studyKey === state.study;
      const matchLang = state.lang === "all" || item.langGroup === state.lang;
      const matchQuery =
        !q ||
        item.outlet.toLowerCase().includes(q) ||
        item.headline.toLowerCase().includes(q) ||
        item.englishTranslation.toLowerCase().includes(q) ||
        item.studyShort.toLowerCase().includes(q) ||
        item.journal.toLowerCase().includes(q) ||
        item.date.toLowerCase().includes(q);
      return matchStudy && matchLang && matchQuery;
    });

    const displayed = !hasFilter && !state.showAll ? matched.filter((i) => i.highlight) : matched;

    listEl.replaceChildren(...displayed.map(createMediaCard));

    if (countEl) {
      if (!hasFilter && !state.showAll) {
        countEl.textContent = `Showing ${displayed.length} selected highlights (${MEDIA_ARTICLES.length} total articles)`;
      } else {
        countEl.textContent = `Showing ${displayed.length} of ${MEDIA_ARTICLES.length} media articles`;
      }
    }

    if (toggleBtn) {
      toggleBtn.classList.toggle("hidden", hasFilter);
      toggleBtn.textContent = state.showAll ? "Show Highlights Only (12)" : `Show All ${MEDIA_ARTICLES.length} Articles`;
    }

    if (emptyEl) {
      emptyEl.classList.toggle("hidden", displayed.length > 0);
    }
  }

  studyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      studyBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.study = btn.dataset.study || "all";
      render();
    });
  });

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      langBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.lang = btn.dataset.lang || "all";
      render();
    });
  });

  if (searchEl) {
    searchEl.addEventListener("input", (e) => {
      state.query = e.target.value;
      render();
    });
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      state.showAll = !state.showAll;
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state.study = "all";
      state.lang = "all";
      state.query = "";
      state.showAll = false;
      if (searchEl) searchEl.value = "";
      studyBtns.forEach((b) => b.classList.toggle("active", b.dataset.study === "all"));
      langBtns.forEach((b) => b.classList.toggle("active", b.dataset.lang === "all"));
      render();
    });
  }

  render();
}

/* ---------- Scroll Progress, Floating Top & Header Elevation ---------- */
function initScrollEffects() {
  const bar = document.getElementById("scroll-progress");
  const header = document.getElementById("top");
  const floatTop = document.getElementById("floating-top");

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (bar) bar.style.width = `${Math.min(100, (y / max) * 100)}%`;
    if (header) header.classList.toggle("scrolled", y > 24);
    if (floatTop) floatTop.classList.toggle("show", y > 480);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- Staggered Scroll Reveal Animations ---------- */
function initRevealAnimations() {
  const targets = document.querySelectorAll(
    ".section-header, .pillar-card, .project-card, .timeline-item, .award-card, .skill-card, .podcast-feature, .media-stat-card, .press-strip, .contact-card"
  );
  if (!targets.length) return;

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  targets.forEach((el, idx) => {
    el.classList.add("reveal");
    el.style.setProperty("--reveal-delay", `${(idx % 4) * 55}ms`);
  });

  function revealVisible() {
    const vh = window.innerHeight || 900;
    targets.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      const r = el.getBoundingClientRect();
      if (r.top < vh * 1.02) {
        el.classList.add("is-visible");
      }
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
  window.addEventListener("scroll", revealVisible, { passive: true });
  revealVisible();
}

/* ---------- Hero Metric Count-Up ---------- */
function initHeroCounters() {
  const counters = document.querySelectorAll(".metric-value[data-count]");
  if (!counters.length) return;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  counters.forEach((el) => {
    const target = parseInt(el.dataset.count || "0", 10);
    const suffix = el.dataset.suffix || "";
    if (!target) return;
    const duration = 850;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.max(1, Math.round(target * eased));
      el.textContent = `${val}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = `${target}${suffix}`;
    }
    requestAnimationFrame(tick);
  });
}

/* ---------- Inline Podcast Player Toggle ---------- */
function initPodcastEmbed() {
  const wrap = document.getElementById("podcast-player");
  if (!wrap) return;
  const link = wrap.querySelector(".podcast-thumb-link");
  const embedUrl = wrap.dataset.embedUrl;
  if (!link || !embedUrl) return;

  link.addEventListener("click", (e) => {
    if (window.location.protocol === "file:") return; // on file:// open YouTube directly to avoid Error 153
    e.preventDefault();
    const iframe = document.createElement("iframe");
    iframe.className = "podcast-iframe";
    iframe.src = embedUrl;
    iframe.title = "The Foggy Mirror Podcast: Delhi's Toxic Air Crisis";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    wrap.replaceChildren(iframe);
  });
}

/* ---------- Particle Size Scale Interactivity ---------- */
function initParticleScale() {
  const bins = document.querySelectorAll(".scale-bin");
  const detailEl = document.getElementById("scale-detail");
  if (!bins.length || !detailEl) return;
  bins.forEach((btn) => {
    btn.addEventListener("click", () => {
      bins.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (btn.dataset.detail) detailEl.textContent = btn.dataset.detail;
    });
  });
}
