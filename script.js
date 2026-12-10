/* ==========================================================================
   Dr. Kanagaraj Rajagopal — Personal Academic Website Interactivity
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
    venue: "Particulate Science and Technology, 1–12",
    linkLabel: "DOI",
    url: "https://doi.org/10.1080/02726351.2025.2558979",
    citation: "Rajagopal, K., Mohan, V., Sharma, M., Yadav, S.K., Sahu, V., Mishra, R.K., et al. (2025). Impact of the odd-even scheme on particulate matter reduction in Delhi traffic intersections. Particulate Science and Technology, 1–12. https://doi.org/10.1080/02726351.2025.2558979"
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
    venue: "Air Quality, Atmosphere & Health, 17, 1617–1627",
    linkLabel: "DOI",
    url: "https://doi.org/10.1007/s11869-024-01532-3",
    citation: "Rajagopal, K., Mohan, V. & Mishra, R.K. (2024). Are Delhi residents exposed to lesser particle number concentration due to the firework ban in the city? Air Quality, Atmosphere & Health, 17, 1617–1627. https://doi.org/10.1007/s11869-024-01532-3"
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
    title: "Smart waste management and energy extraction from waste in Indian Smart Cities – a review",
    venue: "In: Contaminants and Clean Technologies, CRC Press, pp. 321–330",
    linkLabel: "",
    url: "",
    citation: "Yadav, S.K., Rajagopal, K., Priya, A.K. & Sharma, G.D. (2020). Smart waste management and energy extraction from waste in Indian Smart Cities – a review. In: Contaminants and Clean Technologies. CRC Press, pp. 321–330."
  },
  {
    year: 2019,
    type: "chapter",
    typeLabel: "Book Chapter",
    authors: "Yadav, S.K. & Rajagopal, K.",
    title: "Hydroponic treatment system plant for canteen wastewater treatment",
    venue: "In: Zero Waste, CRC Press, pp. 187–202",
    linkLabel: "DOI",
    url: "https://doi.org/10.1201/9780429059247-12",
    citation: "Yadav, S.K. & Rajagopal, K. (2019). Hydroponic treatment system plant for canteen wastewater treatment. In: Zero Waste. CRC Press, pp. 187–202. https://doi.org/10.1201/9780429059247-12"
  },
  {
    year: 2019,
    type: "chapter",
    typeLabel: "Book Chapter",
    authors: "Kumar, P. & Rajagopal, K.",
    title: "Plastic for sustainability – fundamentals of plastic waste management",
    venue: "DBH Publishers & Distributors, Vol. 12, pp. 142–144",
    linkLabel: "",
    url: "",
    citation: "Kumar, P. & Rajagopal, K. (2019). Plastic for sustainability – fundamentals of plastic waste management. DBH Publishers & Distributors, Vol. 12, pp. 142–144."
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

/* ---------- Subtle Aerosol Dispersion Canvas ---------- */
function initAerosolCanvas() {
  const canvas = document.getElementById("aerosol-canvas");
  if (!canvas) return;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let particles = [];
  let rafId = null;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.max(18, Math.min(38, Math.floor(rect.width / 36)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * rect.width,
      y: Math.random() * rect.height,
      r: 1.4 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.22
    }));
  }

  function step() {
    if (document.hidden) {
      rafId = requestAnimationFrame(step);
      return;
    }

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const dotColor = isDark ? "rgba(45, 212, 191, 0.30)" : "rgba(13, 148, 136, 0.22)";
    const lineColor = isDark ? "rgba(56, 189, 248, 0.08)" : "rgba(11, 45, 92, 0.06)";

    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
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
