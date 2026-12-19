import { bootstrapPage, loadJson, resolvePath, escapeHtml } from '../app.js';
import { t } from '../i18n.js';

bootstrapPage(async (site) => {
  const data = await loadJson('data/committee.json');
  const main = document.getElementById('main-content');

  main.innerHTML = `
    <section class="page-hero">
      <img class="page-hero-bg" src="${resolvePath('assets/images/silgokhani-than-kukundi-nalbari-temples-7dM16aemwL.jpg')}" alt="">
      <div class="container">
        <span class="eyebrow" style="color:var(--gold-200);">${escapeHtml(t(site.siteName))}</span>
        <h1>${escapeHtml(t(data.pageTitle))}</h1>
        <p>${escapeHtml(t(data.pageSubtitle))}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="notice-banner">${escapeHtml(t(site.common.placeholderNotice))}</div>
        ${data.groups
          .map(
            (group) => `
            <section class="committee-group" id="${escapeHtml(group.id)}">
              <div class="committee-group-header">
                <h2>${escapeHtml(t(group.title))}</h2>
                <p>${escapeHtml(t(group.subtitle))}</p>
              </div>
              <div class="committee-grid">
                ${group.members
                  .map(
                    (m) => `
                    <article class="member-card">
                      <span class="member-role">${escapeHtml(t(m.role))}</span>
                      <div class="member-name">${escapeHtml(t(m.name))}</div>
                      ${m.village ? `<div class="member-meta">${escapeHtml(t(m.village))}</div>` : ''}
                      ${m.phone ? `<div class="member-meta">${escapeHtml(m.phone)}</div>` : ''}
                    </article>`
                  )
                  .join('')}
              </div>
            </section>`
          )
          .join('')}
      </div>
    </section>
  `;
}, (site) => t(site.nav.committee));
