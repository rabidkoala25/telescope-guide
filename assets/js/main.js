/* ============================================================
   TELESCOPE GUIDE — MAIN JAVASCRIPT
   Features: search, lightbox, sidebar, reading progress,
             active nav, keyword tooltips, back-to-top
   ============================================================ */

'use strict';

// ─── SEARCH INDEX ───────────────────────────────────────────────────────────
// Each entry: { title, url, section, keywords[], body }
// Add new pages here when you create them.
const SEARCH_INDEX = [
  {
    title: "Introduction",
    url: "../index.html",
    section: "Getting Started",
    keywords: ["welcome","overview","about","guide"],
    body: "Welcome to the telescope club guide. Overview of what this guide covers."
  },
  {
    title: "Choosing Your First Telescope",
    url: "sections/choosing-telescope.html",
    section: "Equipment",
    keywords: ["refractor","reflector","dobsonian","aperture","focal length","magnification","budget","buying"],
    body: "Types of telescopes. Refractors, reflectors, catadioptric. Aperture, focal length, focal ratio. What to buy for your budget."
  },
  {
    title: "Telescope Mounts",
    url: "sections/mounts.html",
    section: "Equipment",
    keywords: ["altazimuth","equatorial","goto","tracking","polar alignment","mount"],
    body: "Alt-azimuth mounts, equatorial mounts, GoTo mounts. Polar alignment procedure. Tracking the sky."
  },
  {
    title: "Eyepieces and Accessories",
    url: "sections/eyepieces.html",
    section: "Equipment",
    keywords: ["eyepiece","barlow","filters","finder scope","red dot","AFOV","eye relief","plossl","nagler"],
    body: "Eyepiece types, fields of view, eye relief. Barlow lenses. Filters for planets and nebulae. Finder scopes."
  },
  {
    title: "Setting Up Your Telescope",
    url: "sections/setup.html",
    section: "Procedures",
    keywords: ["assembly","collimation","balancing","tripod","polar alignment","setup"],
    body: "Step-by-step telescope assembly. Collimating a reflector. Balancing equatorial mounts. Site preparation."
  },
  {
    title: "Collimation",
    url: "sections/collimation.html",
    section: "Procedures",
    keywords: ["collimation","alignment","cheshire","laser","secondary mirror","primary mirror","star test"],
    body: "Why collimation matters. Tools needed. Step-by-step for Newtonians. Star testing your collimation."
  },
  {
    title: "Observing the Moon",
    url: "sections/moon.html",
    section: "Observing",
    keywords: ["moon","lunar","craters","mare","terminator","phases","selenography"],
    body: "Best times to observe the Moon. Terminator lighting. Key features: craters, maria, mountains. Moon filters."
  },
  {
    title: "Observing the Planets",
    url: "sections/planets.html",
    section: "Observing",
    keywords: ["planets","saturn","jupiter","mars","venus","opposition","conjunction","belts","rings","moons"],
    body: "When to observe each planet. Saturn rings, Jupiter belts, Mars surface features. Venus phases."
  },
  {
    title: "Deep Sky Objects",
    url: "sections/dso.html",
    section: "Observing",
    keywords: ["nebula","galaxy","star cluster","messier","NGC","dark adaption","averted vision","DSO"],
    body: "Nebulae, galaxies, star clusters. Messier catalogue introduction. Dark sky sites. Dark adaptation techniques."
  },
  {
    title: "Star Hopping",
    url: "sections/star-hopping.html",
    section: "Navigation",
    keywords: ["star hopping","navigation","finding objects","star atlas","charts","asterism"],
    body: "How to navigate the sky using bright stars as signposts. Using star atlases and apps."
  },
  {
    title: "Astrophotography Basics",
    url: "sections/astrophotography.html",
    section: "Photography",
    keywords: ["astrophotography","camera","DSLR","exposure","ISO","stacking","processing","tracking"],
    body: "Getting started with astrophotography. Camera settings. Prime focus photography. Image stacking."
  },
  {
    title: "Maintenance and Care",
    url: "sections/maintenance.html",
    section: "Maintenance",
    keywords: ["cleaning","storage","optics","mirror","lens","dew","covers","transportation"],
    body: "Cleaning optics safely. Protecting from dew. Storage and transportation. When to service your mount."
  },
  {
    title: "Glossary",
    url: "appendix/glossary.html",
    section: "Appendix",
    keywords: ["glossary","terms","definitions","vocabulary"],
    body: "Definitions of all key astronomy and telescope terms used in this guide."
  },
  {
    title: "Quick Reference",
    url: "appendix/quick-reference.html",
    section: "Appendix",
    keywords: ["quick reference","cheat sheet","magnification","eyepiece","chart","table"],
    body: "Handy tables and formulas. Magnification calculator. Planet opposition calendar."
  },
  {
    title: "Club Resources",
    url: "appendix/resources.html",
    section: "Appendix",
    keywords: ["resources","links","apps","software","books","websites","stellarium","planetarium"],
    body: "Recommended books, apps, and websites. Stellarium, SkySafari, Cartes du Ciel."
  }
];

// ─── KEYWORD GLOSSARY ────────────────────────────────────────────────────────
// Used for inline tooltip definitions. Keys must match class="keyword" data-term.
const GLOSSARY = {
  "aperture":       "The diameter of the telescope's primary lens or mirror. Larger aperture = more light gathered = better views.",
  "focal length":   "The distance from the primary optic to the focal point. Determines magnification when combined with eyepiece.",
  "focal ratio":    "Focal length ÷ aperture (written as f/number). Low f/ratios give wide fields; high f/ratios give more magnification.",
  "magnification":  "Focal length of telescope ÷ focal length of eyepiece. E.g. 1000mm scope + 10mm eyepiece = 100×.",
  "collimation":    "The alignment of a telescope's optical elements so they are all on the same axis, essential for sharp images.",
  "eyepiece":       "The lens you look through. Its focal length determines the magnification and apparent field of view.",
  "barlow":         "An amplifying lens placed before the eyepiece, typically doubling or tripling the effective magnification.",
  "altazimuth":     "A mount that moves up/down (altitude) and left/right (azimuth). Simple to use but needs manual tracking.",
  "equatorial":     "A mount with an axis aligned to Earth's rotation, allowing a single motor to track the sky automatically.",
  "polar alignment": "The process of pointing an equatorial mount's polar axis at the celestial pole for accurate tracking.",
  "goto":           "A computerised mount that can automatically slew to any object in its database once aligned.",
  "collimation":    "Optical alignment of telescope elements to a common axis.",
  "refractor":      "A telescope that uses lenses to gather and focus light. Requires no alignment.",
  "reflector":      "A telescope that uses mirrors to gather and focus light. More aperture per pound.",
  "dobsonian":      "A simple, large-aperture alt-azimuth mounted reflector. Excellent value for visual observing.",
  "catadioptric":   "A telescope design combining lenses and mirrors (e.g. SCT, Maksutov). Compact and versatile.",
  "dark adaptation":"The process by which your eyes become more sensitive to faint light after being in darkness for 20–30 minutes.",
  "averted vision": "The technique of looking slightly to the side of a faint object so the more sensitive rod cells detect it.",
  "terminator":     "The boundary between the lit and dark portions of the Moon. Best detail is seen along the terminator.",
  "opposition":     "When a planet is directly opposite the Sun in the sky — the best time to observe it.",
  "seeing":         "The steadiness of the atmosphere. Poor seeing causes stars to twinkle and blurs fine planetary detail.",
  "transparency":   "How clear the sky is. High transparency means fainter objects are visible.",
  "dso":            "Deep Sky Object — any object beyond our Solar System: nebulae, galaxies, and star clusters.",
  "messier":        "A catalogue of 110 bright deep sky objects compiled by Charles Messier in the 18th century.",
  "AFOV":           "Apparent Field of View — how wide an eyepiece appears when you look through it. Wider = more immersive.",
  "eye relief":     "The distance your eye can be from the eyepiece and still see the full field. Important for spectacle wearers.",
  "iso":            "Camera sensor sensitivity setting. Higher ISO = more sensitive but more noise in astrophotography.",
};

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initSearch();
  initSidebar();
  initLightbox();
  initBackToTop();
  initProgressBar();
  initActiveNav();
  initKeywordTooltips();
  initHeadingAnchors();
});

// ─── SEARCH ──────────────────────────────────────────────────────────────────
function initSearch() {
  const input   = document.getElementById('search-input');
  const dropdown = document.getElementById('search-results');
  if (!input || !dropdown) return;

  let debounce;

  input.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => runSearch(input.value.trim()), 150);
  });

  input.addEventListener('focus', () => {
    if (input.value.trim().length >= 2) dropdown.classList.add('active');
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.header-search')) {
      dropdown.classList.remove('active');
    }
  });

  input.addEventListener('keydown', e => {
    const items = dropdown.querySelectorAll('.search-result-item');
    const active = dropdown.querySelector('.search-result-item:focus');
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      (active ? active.nextElementSibling || items[0] : items[0])?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      (active ? active.previousElementSibling || items[items.length-1] : items[items.length-1])?.focus();
    } else if (e.key === 'Escape') {
      dropdown.classList.remove('active');
      input.blur();
    }
  });
}

function runSearch(query) {
  const dropdown = document.getElementById('search-results');
  if (!dropdown) return;

  if (query.length < 2) {
    dropdown.classList.remove('active');
    dropdown.innerHTML = '';
    return;
  }

  const q = query.toLowerCase();
  const results = SEARCH_INDEX.filter(item =>
    item.title.toLowerCase().includes(q) ||
    item.keywords.some(k => k.toLowerCase().includes(q)) ||
    item.body.toLowerCase().includes(q) ||
    item.section.toLowerCase().includes(q)
  ).slice(0, 8);

  if (!results.length) {
    dropdown.innerHTML = `<div class="search-no-results">No results for "<strong>${escapeHtml(query)}</strong>"</div>`;
  } else {
    dropdown.innerHTML = results.map(item => {
      const context = highlightMatch(item.body, q, 80);
      return `<a class="search-result-item" href="${item.url}">
        <span class="search-result-title">${highlightMatch(item.title, q, 999)}</span>
        <span class="search-result-context">${item.section} · ${context}</span>
      </a>`;
    }).join('');
  }

  dropdown.classList.add('active');
}

function highlightMatch(text, query, maxLen) {
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  let excerpt = text;
  if (maxLen < 999 && text.length > maxLen) {
    const start = Math.max(0, idx - 20);
    excerpt = (start > 0 ? '…' : '') + text.slice(start, start + maxLen) + (start + maxLen < text.length ? '…' : '');
  }
  return excerpt.replace(new RegExp(`(${escapeRegex(query)})`, 'gi'), '<mark>$1</mark>');
}

function escapeRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function escapeHtml(s)  { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
function initSidebar() {
  const burger  = document.getElementById('burger');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (!burger || !sidebar) return;

  burger.addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    if (overlay) overlay.classList.toggle('active', open);
  });

  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
      burger.setAttribute('aria-expanded', false);
    });
  }
}

// ─── ACTIVE NAV ───────────────────────────────────────────────────────────────
function initActiveNav() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-item').forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    const linkFile = href.split('/').pop();
    if (linkFile === currentPath) {
      link.classList.add('active');
      // Expand parent group if any
      link.closest('.nav-sub')?.previousElementSibling?.classList?.add('active');
    }
  });
}

// ─── LIGHTBOX ─────────────────────────────────────────────────────────────────
function initLightbox() {
  // Build overlay once
  const overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Image preview');

  const img = document.createElement('img');
  img.className = 'lightbox-img';
  img.alt = '';

  const closeBtn = document.createElement('button');
  closeBtn.className = 'lightbox-close';
  closeBtn.innerHTML = '✕';
  closeBtn.setAttribute('aria-label', 'Close image');

  overlay.appendChild(img);
  overlay.appendChild(closeBtn);
  document.body.appendChild(overlay);

  function open(src, alt) {
    img.src = src;
    img.alt = alt || '';
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    img.src = '';
  }

  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  // Hook up all gallery images and figures with data-lightbox
  document.querySelectorAll('.image-grid img, [data-lightbox]').forEach(el => {
    el.style.cursor = 'zoom-in';
    el.addEventListener('click', () => open(el.src || el.getAttribute('data-lightbox'), el.alt));
  });
}

// ─── BACK TO TOP ──────────────────────────────────────────────────────────────
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ─── READING PROGRESS ────────────────────────────────────────────────────────
function initProgressBar() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
}

// ─── KEYWORD TOOLTIPS ────────────────────────────────────────────────────────
function initKeywordTooltips() {
  // Build tooltip element
  const tip = document.createElement('div');
  tip.id = 'keyword-tooltip';
  tip.style.cssText = `
    position: fixed; z-index: 300; max-width: 280px;
    background: var(--panel); border: 1px solid var(--border);
    border-radius: 8px; padding: 0.6rem 0.85rem;
    font-family: var(--font-display); font-size: 0.78rem; line-height: 1.5;
    color: var(--body-text); box-shadow: 0 12px 40px rgba(0,0,0,0.6);
    pointer-events: none; opacity: 0; transform: translateY(4px);
    transition: opacity 0.15s, transform 0.15s;
  `;
  document.body.appendChild(tip);

  document.querySelectorAll('.keyword').forEach(el => {
    const term = el.getAttribute('data-term') || el.textContent.toLowerCase();
    const def  = GLOSSARY[term] || el.getAttribute('title');
    if (!def) return;

    el.setAttribute('tabindex', '0');
    el.setAttribute('title', '');  // suppress native tooltip

    function show(e) {
      tip.innerHTML = `<strong style="color:var(--gold)">${term}</strong><br>${def}`;
      tip.style.opacity = '1';
      tip.style.transform = 'translateY(0)';
      position(e);
    }

    function position(e) {
      const x = (e.clientX || e.touches?.[0]?.clientX || window.innerWidth/2) + 12;
      const y = (e.clientY || e.touches?.[0]?.clientY || window.innerHeight/2) + 12;
      tip.style.left = Math.min(x, window.innerWidth - 300) + 'px';
      tip.style.top  = Math.min(y, window.innerHeight - 160) + 'px';
    }

    function hide() {
      tip.style.opacity = '0';
      tip.style.transform = 'translateY(4px)';
    }

    el.addEventListener('mouseenter', show);
    el.addEventListener('mousemove', position);
    el.addEventListener('mouseleave', hide);
    el.addEventListener('focus', e => {
      const r = el.getBoundingClientRect();
      show({ clientX: r.left, clientY: r.bottom });
    });
    el.addEventListener('blur', hide);
  });
}

// ─── HEADING ANCHORS ─────────────────────────────────────────────────────────
function initHeadingAnchors() {
  document.querySelectorAll('.content-inner h2, .content-inner h3').forEach(h => {
    if (!h.id) return;
    const anchor = document.createElement('a');
    anchor.href  = '#' + h.id;
    anchor.className = 'heading-anchor';
    anchor.setAttribute('aria-label', 'Link to section');
    anchor.innerHTML = ' <span style="opacity:0.3;font-size:0.7em">¶</span>';
    anchor.style.textDecoration = 'none';
    h.appendChild(anchor);

    anchor.addEventListener('click', e => {
      e.preventDefault();
      h.scrollIntoView({ behavior: 'smooth' });
      history.pushState(null, '', '#' + h.id);
      navigator.clipboard?.writeText(window.location.href).catch(() => {});
    });
  });
}
