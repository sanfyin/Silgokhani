import { bootstrapPage, loadJson, resolvePath, escapeHtml, renderIcon, ornamentDivider, mountCountdown } from '../app.js';
import { t } from '../i18n.js';

bootstrapPage(async (site) => {
  const [eventsIndex, gallery] = await Promise.all([
    loadJson('data/events.json'),
    loadJson('data/gallery.json')
  ]);

  const upcoming = eventsIndex.years.find((e) => e.status === 'upcoming') || eventsIndex.years[0];
  const main = document.getElementById('main-content');
  const previewPhotos = gallery.items.slice(0, 4);

  main.innerHTML = `
    <section class="hero">
      <img class="hero-bg" src="${resolvePath('assets/images/silgokhani-than-kukundi-nalbari-temples-eIhhQ2sGfH.jpg')}" alt="${escapeHtml(t(site.siteName))}">
      <div class="hero-overlay" aria-hidden="true"></div>
      <div class="container">
        <div class="hero-content">
          <div class="hero-badge">✦ ${escapeHtml(t(site.home.heroBadge))}</div>
          <h1>${escapeHtml(t(site.home.heroTitle))}</h1>
          <div class="hero-alt">${escapeHtml(t(site.altNamesNote))}</div>
          <p class="hero-subtitle">${escapeHtml(t(site.home.heroSubtitle))}</p>
          <div class="hero-actions">
            ${upcoming ? `<a class="btn btn-gold" href="${resolvePath(upcoming.url)}">${renderIcon('calendar')} ${escapeHtml(t(upcoming.title))}</a>` : ''}
            <a class="btn btn-outline-light" href="${resolvePath('history.html')}">${escapeHtml(t(site.common.readHistory))}</a>
          </div>
        </div>
      </div>
    </section>

    ${upcoming ? `
    <section class="upcoming-spotlight-wrap" aria-label="${escapeHtml(t(site.home.whatsNextEyebrow))}">
      <div class="container">
        <article class="upcoming-card">
          <div class="upcoming-body">
            <div class="upcoming-top">
              <span class="badge badge-upcoming">${escapeHtml(t(site.common.upcoming))}</span>
              <span class="upcoming-eyebrow">${escapeHtml(t(site.home.whatsNextEyebrow))}</span>
            </div>
            <h2>${escapeHtml(t(upcoming.title))}</h2>
            <div class="upcoming-dates">
              <span>${renderIcon('calendar')} ${escapeHtml(t(upcoming.assameseDateRange))}</span>
              <span>• ${escapeHtml(t(upcoming.gregorianDateRange))}</span>
            </div>
            <p class="upcoming-summary">${escapeHtml(t(upcoming.summary))}</p>
            <div id="home-countdown"></div>
            <div style="display:flex;flex-wrap:wrap;gap:12px;">
              <a class="btn btn-gold" href="${resolvePath(upcoming.url)}">${escapeHtml(t(site.common.viewDetails))} ${renderIcon('arrowRight')}</a>
              <a class="btn btn-outline-light" href="${resolvePath('events.html')}">${escapeHtml(t(site.common.viewAllEvents))}</a>
            </div>
          </div>
          <div class="upcoming-media">
            <img src="${resolvePath(upcoming.coverImage)}" alt="${escapeHtml(t(upcoming.title))}">
          </div>
        </article>
      </div>
    </section>` : ''}

    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${escapeHtml(t(site.siteName))}</span>
          <h2 class="section-title">${escapeHtml(t(site.home.highlightsHeading))}</h2>
          ${ornamentDivider()}
        </div>
        <div class="grid-3">
          ${site.home.highlights
            .map(
              (item) => `
              <article class="card">
                <div class="feature-icon">${renderIcon(item.icon)}</div>
                <h3>${escapeHtml(t(item.title))}</h3>
                <p>${escapeHtml(t(item.body))}</p>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="split">
          <div>
            <span class="eyebrow">${escapeHtml(t(site.nav.history))}</span>
            <h2 class="section-title">${escapeHtml(t(site.home.historyPreviewHeading))}</h2>
            <p style="font-size:1.05rem;color:var(--ink-700);margin-bottom:22px;">${escapeHtml(t(site.home.historyPreviewBody))}</p>
            <div style="display:flex;flex-wrap:wrap;gap:12px;">
              <a class="btn btn-primary" href="${resolvePath('history.html')}">${escapeHtml(t(site.common.readHistory))} ${renderIcon('arrowRight')}</a>
              <a class="btn btn-outline" href="${resolvePath('committee.html')}">${escapeHtml(t(site.common.viewCommittee))}</a>
            </div>
          </div>
          <div class="split-media">
            <img src="${resolvePath('assets/images/silgokhani-than-kukundi-nalbari-temples-ES3Y6f9CiQ.avif')}" alt="${escapeHtml(t(site.siteName))}">
            <div class="media-caption">${escapeHtml(t(site.location.shortAddress))}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${escapeHtml(t(site.nav.gallery))}</span>
          <h2 class="section-title">${escapeHtml(t(site.home.galleryPreviewHeading))}</h2>
          ${ornamentDivider()}
        </div>
        <div class="gallery-grid">
          ${previewPhotos
            .map(
              (p) => `
              <a class="gallery-item" href="${resolvePath('gallery.html')}">
                <img class="gallery-thumb" src="${resolvePath(p.src)}" style="object-position:${escapeHtml(p.objectPosition || 'center center')};" alt="${escapeHtml(t(p.title))}" loading="lazy">
                <div class="gallery-meta">
                  <h3>${escapeHtml(t(p.title))}</h3>
                  <p>${escapeHtml(t(p.credit))}</p>
                </div>
              </a>`
            )
            .join('')}
        </div>
        <div style="text-align:center;margin-top:32px;">
          <a class="btn btn-outline" href="${resolvePath('gallery.html')}">${escapeHtml(t(site.common.viewGallery))} ${renderIcon('arrowRight')}</a>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="grid-2">
          <div class="card">
            <span class="eyebrow">${renderIcon('diya')} ${escapeHtml(t(site.timings.heading))}</span>
            <p style="font-size:0.88rem;color:var(--ink-500);">${escapeHtml(t(site.timings.note))}</p>
            <ul class="timing-list">
              ${site.timings.slots
                .map(
                  (s) => `<li><span class="timing-label">${escapeHtml(t(s.label))}</span><span class="timing-time">${escapeHtml(t(s.time))}</span></li>`
                )
                .join('')}
            </ul>
          </div>
          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <span class="eyebrow">${renderIcon('pin')} ${escapeHtml(t(site.nav.visit))}</span>
              <h3>${escapeHtml(t(site.siteName))}</h3>
              <p>${escapeHtml(t(site.location.address))}</p>
              <p style="color:var(--saffron-600);font-weight:700;">★ ${escapeHtml(t(site.location.rating.score))} — ${escapeHtml(t(site.location.rating.source))}</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:14px;">
              <a class="btn btn-primary" href="${resolvePath('visit.html')}">${escapeHtml(t(site.common.getDirections))}</a>
              <a class="btn btn-outline" href="${escapeHtml(site.location.mapsUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t(site.common.openMap))}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  if (upcoming) {
    mountCountdown(document.getElementById('home-countdown'), upcoming.startDate, upcoming.endDate, site.common);
  }
}, (site) => t(site.siteName));
