/* ==========================================================================
   Dr. Kanagaraj Rajagopal — Personal Academic Website Interactivity
   ========================================================================== */

const PUBLICATIONS = [
  {
    year: 2025,
    type: "journal",
    typeLabel: "Journal Article",
    title: "Influence of local meteorology and gaseous pollutant emissions on atmospheric nanoparticle concentrations in a pedestrian way in urban region",
    venue: "Atmospheric Pollution Research",
    linkLabel: "DOI",
    url: "https://doi.org/10.1016/j.apr.2024.102358",
    citation: "Rajagopal, K., et al. (2025). Influence of local meteorology and gaseous pollutant emissions on atmospheric nanoparticle concentrations in a pedestrian way in urban region. Atmospheric Pollution Research. https://doi.org/10.1016/j.apr.2024.102358"
  },
  {
    year: 2025,
    type: "journal",
    typeLabel: "Journal Article",
    title: "Impact of the odd-even scheme on particulate matter reduction in Delhi traffic intersections",
    venue: "Particulate Science and Technology",
    linkLabel: "DOI",
    url: "https://doi.org/10.1080/02726351.2025.2558979",
    citation: "Rajagopal, K., et al. (2025). Impact of the odd-even scheme on particulate matter reduction in Delhi traffic intersections. Particulate Science and Technology. https://doi.org/10.1080/02726351.2025.2558979"
  },
  {
    year: 2025,
    type: "journal",
    typeLabel: "Journal Article",
    title: "Traffic-induced nanoparticle emissions and associated respiratory risk analysis using measurements conducted in a roadside environment",
    venue: "Air Quality, Atmosphere & Health",
    linkLabel: "DOI",
    url: "https://doi.org/10.1007/s11869-024-01689-x",
    citation: "Rajagopal, K., et al. (2025). Traffic-induced nanoparticle emissions and associated respiratory risk analysis using measurements conducted in a roadside environment. Air Quality, Atmosphere & Health. https://doi.org/10.1007/s11869-024-01689-x"
  },
  {
    year: 2025,
    type: "journal",
    typeLabel: "Journal Article",
    title: "Air Pollution Associated Health Impact Assessment in a Higher Educational Institution of South Asian Megacity Delhi",
    venue: "Aerosol Science and Engineering",
    linkLabel: "DOI",
    url: "https://doi.org/10.1007/s41810-025-00337-w",
    citation: "Rajagopal, K., et al. (2025). Air Pollution Associated Health Impact Assessment in a Higher Educational Institution of South Asian Megacity Delhi. Aerosol Science and Engineering. https://doi.org/10.1007/s41810-025-00337-w"
  },
  {
    year: 2025,
    type: "journal",
    typeLabel: "Journal Article",
    title: "Air Quality Status and Estimated Health Exposure in Major Metropolitan Indian Cities",
    venue: "Aerosol Science and Engineering",
    linkLabel: "DOI",
    url: "https://doi.org/10.1007/s41810-024-00278-w",
    citation: "Rajagopal, K., et al. (2025). Air Quality Status and Estimated Health Exposure in Major Metropolitan Indian Cities. Aerosol Science and Engineering. https://doi.org/10.1007/s41810-024-00278-w"
  },
  {
    year: 2024,
    type: "journal",
    typeLabel: "Journal Article",
    title: "Seasonal variation of particle number concentration in a busy urban street with exposure assessment and deposition in human respiratory tract",
    venue: "Chemosphere",
    linkLabel: "DOI",
    url: "https://doi.org/10.1016/j.chemosphere.2024.143470",
    citation: "Rajagopal, K., et al. (2024). Seasonal variation of particle number concentration in a busy urban street with exposure assessment and deposition in human respiratory tract. Chemosphere. https://doi.org/10.1016/j.chemosphere.2024.143470"
  },
  {
    year: 2024,
    type: "journal",
    typeLabel: "Journal Article",
    title: "Size resolved particle contribution to vehicle induced ultrafine particle number concentration in a metropolitan curbside region",
    venue: "Atmospheric Environment",
    linkLabel: "DOI",
    url: "https://doi.org/10.1016/j.atmosenv.2024.120773",
    citation: "Rajagopal, K., et al. (2024). Size resolved particle contribution to vehicle induced ultrafine particle number concentration in a metropolitan curbside region. Atmospheric Environment. https://doi.org/10.1016/j.atmosenv.2024.120773"
  },
  {
    year: 2024,
    type: "journal",
    typeLabel: "Journal Article",
    title: "Are Delhi residents exposed to lesser particle number concentration due to the firework ban in the city?",
    venue: "Air Quality, Atmosphere & Health",
    linkLabel: "DOI",
    url: "https://doi.org/10.1007/s11869-024-01532-3",
    citation: "Rajagopal, K., et al. (2024). Are Delhi residents exposed to lesser particle number concentration due to the firework ban in the city? Air Quality, Atmosphere & Health. https://doi.org/10.1007/s11869-024-01532-3"
  },
  {
    year: 2023,
    type: "journal",
    typeLabel: "Journal Article",
    title: "Roadside measurements of nanoparticles and their dynamics in relation to traffic sources in Delhi: Impact of restrictions and pollution events",
    venue: "Urban Climate",
    linkLabel: "DOI",
    url: "https://doi.org/10.1016/j.uclim.2023.101625",
    citation: "Rajagopal, K., et al. (2023). Roadside measurements of nanoparticles and their dynamics in relation to traffic sources in Delhi: Impact of restrictions and pollution events. Urban Climate. https://doi.org/10.1016/j.uclim.2023.101625"
  },
  {
    year: 2025,
    type: "other",
    typeLabel: "Book Chapter",
    title: "Fuel Usage Policy Implementation Toward Sustainability and Household Air Pollution Reduction in Indian Subcontinent: Prediction and Analysis",
    venue: "Blue Sky Blue Water: Strategies for Protecting Air and Water Quality in the 21st Century",
    linkLabel: "Scopus",
    url: "https://www.scopus.com/inward/record.url?eid=2-s2.0-105022231794&partnerID=MN8TOARS",
    citation: "Rajagopal, K., et al. (2025). Fuel Usage Policy Implementation Toward Sustainability and Household Air Pollution Reduction in Indian Subcontinent: Prediction and Analysis. In Blue Sky Blue Water: Strategies for Protecting Air and Water Quality in the 21st Century."
  },
  {
    year: 2025,
    type: "other",
    typeLabel: "Conference Chapter",
    title: "Measurements of Size-Resolved Nanoparticle Concentration and Its Distribution in Polluted Urban Environment During Induced Firework Event",
    venue: "Lecture Notes in Civil Engineering (Springer)",
    linkLabel: "DOI",
    url: "https://doi.org/10.1007/978-981-96-2359-4_24",
    citation: "Rajagopal, K., et al. (2025). Measurements of Size-Resolved Nanoparticle Concentration and Its Distribution in Polluted Urban Environment During Induced Firework Event. Lecture Notes in Civil Engineering. https://doi.org/10.1007/978-981-96-2359-4_24"
  },
  {
    year: 2025,
    type: "other",
    typeLabel: "Conference Chapter",
    title: "Traffic-Induced Ultrafine Particle Concentration in Megacity Delhi",
    venue: "Lecture Notes in Civil Engineering (Springer)",
    linkLabel: "DOI",
    url: "https://doi.org/10.1007/978-981-96-2359-4_8",
    citation: "Rajagopal, K., et al. (2025). Traffic-Induced Ultrafine Particle Concentration in Megacity Delhi. Lecture Notes in Civil Engineering. https://doi.org/10.1007/978-981-96-2359-4_8"
  },
  {
    year: 2019,
    type: "other",
    typeLabel: "Book Chapter",
    title: "Hydroponic Treatment System Plant for Canteen Wastewater Treatment in Park College of Technology",
    venue: "Zero Waste (CRC Press)",
    linkLabel: "DOI",
    url: "https://doi.org/10.1201/9780429059247-12",
    citation: "Yadav, S. K., & Rajagopal, K. (2019). Hydroponic Treatment System Plant for Canteen Wastewater Treatment in Park College of Technology. In Zero Waste. CRC Press. https://doi.org/10.1201/9780429059247-12"
  },
  {
    year: 2018,
    type: "other",
    typeLabel: "Preprint",
    title: "Solar Energy as a Tool for Waste Water Treatment",
    venue: "SSRN",
    linkLabel: "DOI",
    url: "https://doi.org/10.2139/ssrn.3299302",
    citation: "Rajagopal, K. (2018). Solar Energy as a Tool for Waste Water Treatment. SSRN. https://doi.org/10.2139/ssrn.3299302"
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

    const venueEl = document.createElement("p");
    venueEl.className = "pub-venue";
    venueEl.textContent = pub.venue;

    info.append(badges, titleEl, venueEl);

    const actions = document.createElement("div");
    actions.className = "pub-actions";

    const link = document.createElement("a");
    link.className = "btn btn-primary btn-sm";
    link.href = pub.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `${pub.linkLabel} ↗`;

    const citeBtn = document.createElement("button");
    citeBtn.type = "button";
    citeBtn.className = "btn btn-secondary btn-sm";
    citeBtn.textContent = "Copy Citation";
    citeBtn.addEventListener("click", () => {
      copyText(pub.citation, "Citation copied to clipboard");
    });

    actions.append(link, citeBtn);
    article.append(info, actions);
    return article;
  }

  function render() {
    const q = state.query.trim().toLowerCase();
    const filtered = PUBLICATIONS.filter((pub) => {
      const matchType = state.type === "all" || pub.type === state.type;
      const matchYear =
        state.year === "all" ||
        (state.year === "earlier" ? pub.year <= 2019 : String(pub.year) === state.year);
      const matchQuery =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        pub.typeLabel.toLowerCase().includes(q) ||
        String(pub.year).includes(q);
      return matchType && matchYear && matchQuery;
    });

    listEl.replaceChildren(...filtered.map(createPubCard));
    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${PUBLICATIONS.length} verified works`;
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

  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      copyText("kanagaraj.rajagopal@fysik.lu.se", "Email address copied");
    });
  }

  const yearNow = document.getElementById("year-now");
  if (yearNow) {
    yearNow.textContent = String(new Date().getFullYear());
  }
});
