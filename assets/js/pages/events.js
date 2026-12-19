import { bootstrapPage, loadJson, resolvePath, escapeHtml, renderIcon } from '../app.js';
import { t } from '../i18n.js';

bootstrapPage(async (site) => {
  const eventsData = await loadJson('data/events.json');
  const main = document.getElementById('main-content');

  main.innerHTML = `
    <section class="page-hero">
      <img class="page-hero-bg" src="${resolvePath('assets/images/temple-hero.jpeg')}" alt="">
      <div class="container">
        <span class="eyebrow" style="color:var(--gold-200);">${escapeHtml(t(site.siteName))}</span>
        <h1>${escapeHtml(t(eventsData.pageTitle))}</h1>
        <p>${escapeHtml(t(eventsData.pageSubtitle))}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div style="display:grid;gap:28px;">
          ${eventsData.years
            .map((ev) => {
              const isUpcoming = ev.status === 'upcoming';
              return `
                <article class="event-card">
                  <div class="event-card-media">
                    <img src="${resolvePath(ev.coverImage)}" alt="${escapeHtml(t(ev.title))}">
                    <span class="badge ${isUpcoming ? 'badge-upcoming' : 'badge-past'}">
                      ${escapeHtml(isUpcoming ? t(site.common.upcoming) : t(site.common.past))}
                    </span>
                  </div>
                  <div class="event-card-body">
                    <div class="event-meta-row">
                      <span>${renderIcon('calendar')} ${escapeHtml(t(ev.assameseDateRange))}</span>
                      <span>• ${escapeHtml(t(ev.gregorianDateRange))}</span>
                    </div>
                    <h2>${escapeHtml(t(ev.title))}</h2>
                    <p style="color:var(--ink-700);margin-bottom:22px;">${escapeHtml(t(ev.summary))}</p>
                    <div>
                      <a class="btn btn-primary" href="${resolvePath(ev.url)}">
                        ${escapeHtml(t(site.common.viewDetails))} ${renderIcon('arrowRight')}
                      </a>
                    </div>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      </div>
    </section>
  `;
}, (site) => t(site.nav.events));
