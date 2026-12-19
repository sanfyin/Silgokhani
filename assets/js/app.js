// Shared layout, JSON loader, countdown timer, and SVG icon helpers
import { getLang, setLang, applyHtmlLang, t, localizeNumber } from './i18n.js';

const ROOT = (document.body.dataset.root || '.').replace(/\/$/, '');
const ACTIVE_PAGE = document.body.dataset.page || 'home';

export function resolvePath(path) {
  if (!path) return '';
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = path.replace(/^\.?\//, '');
  return `${ROOT}/${clean}`;
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const jsonCache = new Map();

export async function loadJson(relativePath) {
  const url = resolvePath(relativePath);
  if (jsonCache.has(url)) return jsonCache.get(url);
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Could not load ${relativePath} (HTTP ${res.status})`);
  const data = await res.json();
  jsonCache.set(url, data);
  return data;
}

export function renderIcon(name) {
  const icons = {
    lotus: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21c4.5-2.5 8-6 8-10a4 4 0 0 0-4-4c-1.5 0-3 .8-4 2-1-1.2-2.5-2-4-2a4 4 0 0 0-4 4c0 4 3.5 7.5 8 10Z"/><path d="M12 21V9"/><path d="M12 13c1.5-2 3.5-3 5.5-3"/><path d="M12 13c-1.5-2-3.5-3-5.5-3"/></svg>`,
    harmony: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="12" r="5.5"/><circle cx="15" cy="12" r="5.5"/></svg>`,
    diya: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c-2 2.5-2 5 0 6.5 2-1.5 2-4 0-6.5Z"/><path d="M4 13h16a8 8 0 0 1-16 0Z"/><path d="M8 21h8"/></svg>`,
    calendar: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    pin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    menu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`,
    arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`
  };
  return icons[name] || '';
}

export function ornamentDivider() {
  return `
    <div class="ornament-divider" aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2 15 9l7 3-7 3-3 7-3-7-7-3 7-3 3-7z"/>
      </svg>
    </div>`;
}

function renderHeader(site) {
  const host = document.getElementById('site-header');
  if (!host) return;
  const navItems = [
    { key: 'home', href: 'index.html', label: t(site.nav.home) },
    { key: 'history', href: 'history.html', label: t(site.nav.history) },
    { key: 'events', href: 'events.html', label: t(site.nav.events) },
    { key: 'committee', href: 'committee.html', label: t(site.nav.committee) },
    { key: 'gallery', href: 'gallery.html', label: t(site.nav.gallery) },
    { key: 'visit', href: 'visit.html', label: t(site.nav.visit) }
  ];

  host.innerHTML = `
    <a class="skip-link" href="#main-content">${escapeHtml(t(site.common.skipToContent))}</a>
    <div class="gamusa-strip" aria-hidden="true"></div>
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="${resolvePath('index.html')}">
          <img class="brand-emblem" src="${resolvePath('assets/images/emblem.svg')}" alt="${escapeHtml(t(site.siteName))}">
          <span class="brand-text">
            <span class="brand-title">${escapeHtml(t(site.siteName))}</span>
            <span class="brand-sub">${escapeHtml(t(site.location.shortAddress))}</span>
          </span>
        </a>
        <div class="nav-wrap">
          <nav id="primary-nav" class="site-nav" aria-label="Main navigation">
            ${navItems
              .map(
                (item) =>
                  `<a class="nav-link ${ACTIVE_PAGE === item.key ? 'active' : ''}" href="${resolvePath(item.href)}">${escapeHtml(item.label)}</a>`
              )
              .join('')}
          </nav>
          <div class="lang-toggle" role="group" aria-label="Language switcher">
            <button type="button" class="lang-btn" data-set-lang="as" aria-pressed="${getLang() === 'as'}">অসমীয়া</button>
            <button type="button" class="lang-btn" data-set-lang="en" aria-pressed="${getLang() === 'en'}">EN</button>
          </div>
          <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="primary-nav" aria-label="${escapeHtml(t(site.common.menu))}">
            ${renderIcon('menu')}
          </button>
        </div>
      </div>
    </header>
  `;

  host.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.getAttribute('data-set-lang')));
  });

  const menuBtn = host.querySelector('.menu-toggle');
  const navEl = host.querySelector('#primary-nav');
  if (menuBtn && navEl) {
    menuBtn.addEventListener('click', () => {
      const open = navEl.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }
}

function renderFooter(site) {
  const host = document.getElementById('site-footer');
  if (!host) return;
  const links = [
    { href: 'index.html', label: t(site.nav.home) },
    { href: 'history.html', label: t(site.nav.history) },
    { href: 'events/2027.html', label: `${t(site.nav.events)} ২০২৭` },
    { href: 'committee.html', label: t(site.nav.committee) },
    { href: 'gallery.html', label: t(site.nav.gallery) },
    { href: 'visit.html', label: t(site.nav.visit) }
  ];
  if (getLang() === 'en') {
    links[2].label = `${t(site.nav.events)} 2027`;
  }

  host.innerHTML = `
    <div class="gamusa-strip" aria-hidden="true"></div>
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-brand">
              <img src="${resolvePath('assets/images/emblem.svg')}" alt="">
              <h3>${escapeHtml(t(site.siteName))}</h3>
            </div>
            <p>${escapeHtml(t(site.footer.aboutText))}</p>
            <p style="font-size:0.84rem;color:var(--gold-200);margin:0;">${escapeHtml(t(site.altNamesNote))}</p>
          </div>
          <div>
            <h4>${escapeHtml(t(site.footer.quickLinksTitle))}</h4>
            <ul class="footer-links">
              ${links.map((l) => `<li><a href="${resolvePath(l.href)}">${escapeHtml(l.label)}</a></li>`).join('')}
            </ul>
          </div>
          <div>
            <h4>${escapeHtml(t(site.footer.visitTitle))}</h4>
            <p style="margin-bottom:10px;">${escapeHtml(t(site.location.address))}</p>
            <p style="margin-bottom:12px;"><span class="badge badge-rating">★ ${escapeHtml(t(site.location.rating.score))} • ${escapeHtml(t(site.location.rating.source))}</span></p>
            <a class="btn btn-outline-light" style="padding:8px 16px;font-size:0.85rem;" href="${escapeHtml(site.location.mapsUrl)}" target="_blank" rel="noopener noreferrer">
              ${renderIcon('pin')} ${escapeHtml(t(site.common.openMap))}
            </a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>${escapeHtml(t(site.footer.copyright))}</span>
          <span>${escapeHtml(t(site.footer.creditNote))}</span>
        </div>
      </div>
    </footer>
  `;
}

let countdownInterval = null;

export function mountCountdown(container, startIso, endIso, common) {
  if (!container) return;
  if (countdownInterval) clearInterval(countdownInterval);

  const startMs = new Date(startIso).getTime();
  const endMs = new Date(endIso).getTime();

  function tick() {
    const now = Date.now();
    if (now >= endMs) {
      container.innerHTML = `<div class="countdown-status">${escapeHtml(t(common.eventConcluded))}</div>`;
      clearInterval(countdownInterval);
      return;
    }
    if (now >= startMs) {
      container.innerHTML = `<div class="countdown-status">${escapeHtml(t(common.eventStarted))}</div>`;
      return;
    }
    const diff = startMs - now;
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    container.innerHTML = `
      <div class="countdown">
        <div class="countdown-box"><span class="countdown-value">${localizeNumber(days)}</span><span class="countdown-label">${escapeHtml(t(common.days))}</span></div>
        <div class="countdown-box"><span class="countdown-value">${localizeNumber(hours)}</span><span class="countdown-label">${escapeHtml(t(common.hours))}</span></div>
        <div class="countdown-box"><span class="countdown-value">${localizeNumber(mins)}</span><span class="countdown-label">${escapeHtml(t(common.minutes))}</span></div>
        <div class="countdown-box"><span class="countdown-value">${localizeNumber(secs)}</span><span class="countdown-label">${escapeHtml(t(common.seconds))}</span></div>
      </div>
    `;
  }

  tick();
  countdownInterval = setInterval(tick, 1000);
}

export async function bootstrapPage(renderCallback, titleKey) {
  try {
    const site = await loadJson('data/site.json');
    const render = async () => {
      applyHtmlLang();
      renderHeader(site);
      renderFooter(site);
      const pageLabel = titleKey ? await titleKey(site) : t(site.siteName);
      document.title = pageLabel === t(site.siteName) ? pageLabel : `${pageLabel} | ${t(site.siteName)}`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', t(site.metaDescription));
      await renderCallback(site);
    };
    await render();
    window.addEventListener('langchange', () => {
      render();
    });
  } catch (err) {
    console.error(err);
    const main = document.getElementById('main-content');
    if (main) {
      main.innerHTML = `
        <div class="container">
          <div class="error-box">
            <h3>তথ্য লোড কৰিব পৰা নগ’ল / Unable to load site data</h3>
            <p>${escapeHtml(err.message)}</p>
            <p>If opening locally, serve this folder over HTTP (for example: <code>npx serve .</code> or GitHub Pages) rather than opening <code>file://</code> directly.</p>
          </div>
        </div>
      `;
    }
  }
}
