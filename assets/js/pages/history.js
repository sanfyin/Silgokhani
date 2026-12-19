import { bootstrapPage, loadJson, resolvePath, escapeHtml, ornamentDivider } from '../app.js';
import { t } from '../i18n.js';

bootstrapPage(async (site) => {
  const history = await loadJson('data/history.json');
  const main = document.getElementById('main-content');

  main.innerHTML = `
    <section class="page-hero">
      <img class="page-hero-bg" src="${resolvePath(history.heroImage)}" alt="">
      <div class="container">
        <span class="eyebrow" style="color:var(--gold-200);">${escapeHtml(t(site.siteName))}</span>
        <h1>${escapeHtml(t(history.pageTitle))}</h1>
        <p>${escapeHtml(t(history.pageSubtitle))}</p>
      </div>
    </section>

    ${history.sections
      .map(
        (sec, idx) => `
      <section class="section ${idx % 2 === 1 ? 'section-alt' : ''}">
        <div class="container">
          <div class="split ${idx % 2 === 1 ? 'reverse' : ''}">
            <div>
              <span class="eyebrow">${escapeHtml(t(sec.eyebrow))}</span>
              <h2 class="section-title">${escapeHtml(t(sec.title))}</h2>
              ${sec.paragraphs.map((p) => `<p style="color:var(--ink-700);font-size:1.02rem;">${escapeHtml(t(p))}</p>`).join('')}
            </div>
            <div class="split-media">
              <img src="${resolvePath(sec.image)}" alt="${escapeHtml(t(sec.imageAlt))}" loading="lazy">
              <div class="media-caption">${escapeHtml(t(sec.imageAlt))}</div>
            </div>
          </div>
        </div>
      </section>`
      )
      .join('')}

    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${escapeHtml(t(site.nav.history))}</span>
          <h2 class="section-title">${escapeHtml(t(history.timelineHeading))}</h2>
          ${ornamentDivider()}
        </div>
        <div class="timeline">
          ${history.timeline
            .map(
              (item) => `
              <article class="timeline-item">
                <span class="timeline-period">${escapeHtml(t(item.period))}</span>
                <h3>${escapeHtml(t(item.title))}</h3>
                <p style="margin:0;color:var(--ink-700);">${escapeHtml(t(item.description))}</p>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(t(history.communityHeading))}</h2>
          ${ornamentDivider()}
        </div>
        <div class="grid-3">
          ${history.communityItems
            .map(
              (c) => `
              <article class="card">
                <h3>${escapeHtml(t(c.title))}</h3>
                <p>${escapeHtml(t(c.detail))}</p>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}, (site) => t(site.nav.history));
