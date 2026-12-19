import { bootstrapPage, resolvePath, escapeHtml, renderIcon } from '../app.js';
import { t, getLang } from '../i18n.js';

bootstrapPage(async (site) => {
  const main = document.getElementById('main-content');
  const howHeading = getLang() === 'as' ? 'কেনেদৰে আহিব' : 'How to Reach';
  const addrHeading = getLang() === 'as' ? 'থানৰ ঠিকনা' : 'Address';
  const justdialBtn = getLang() === 'as' ? 'Justdial ত চাওক' : 'View on Justdial';
  const pageSubtitle =
    getLang() === 'as'
      ? 'বনভাগ, শোলমাৰী, খুখুন্দি (নলবাৰী)স্থিত শিলগোসাঁনী থানলৈ অহাৰ দিশনিৰ্দেশনা, সময়সূচী আৰু যোগাযোগৰ তথ্য।'
      : 'Plan your visit to Silgokhani Than in Bonbhag, Solmari, Khukhundi, Nalbari — directions, daily darshan timings, and committee contact.';

  main.innerHTML = `
    <section class="page-hero">
      <img class="page-hero-bg" src="${resolvePath('assets/images/silgokhani-than-kukundi-nalbari-temples-eIhhQ2sGfH.jpg')}" alt="">
      <div class="container">
        <span class="eyebrow" style="color:var(--gold-200);">${escapeHtml(t(site.siteName))}</span>
        <h1>${escapeHtml(t(site.nav.visit))}</h1>
        <p>${escapeHtml(pageSubtitle)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-2" style="margin-bottom:32px;">
          <div class="card">
            <span class="eyebrow">${renderIcon('pin')} ${escapeHtml(addrHeading)}</span>
            <h3>${escapeHtml(t(site.siteName))}</h3>
            <p style="font-size:1.05rem;">${escapeHtml(t(site.location.address))}</p>
            <p style="color:var(--saffron-600);font-weight:700;">★ ${escapeHtml(t(site.location.rating.score))} — ${escapeHtml(t(site.location.rating.source))}</p>
            <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:16px;">
              <a class="btn btn-primary" href="${escapeHtml(site.location.mapsUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t(site.common.openMap))}</a>
              <a class="btn btn-outline" href="${escapeHtml(site.location.justdialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(justdialBtn)}</a>
            </div>
          </div>

          <div class="card">
            <span class="eyebrow">${renderIcon('diya')} ${escapeHtml(t(site.timings.heading))}</span>
            <p style="font-size:0.86rem;color:var(--ink-500);">${escapeHtml(t(site.timings.note))}</p>
            <ul class="timing-list">
              ${site.timings.slots
                .map(
                  (s) => `<li><span class="timing-label">${escapeHtml(t(s.label))}</span><span class="timing-time">${escapeHtml(t(s.time))}</span></li>`
                )
                .join('')}
            </ul>
          </div>
        </div>

        <div class="card" style="margin-bottom:32px;">
          <h3>${escapeHtml(howHeading)}</h3>
          <div class="grid-3" style="margin-top:16px;">
            ${site.location.howToReach
              .map(
                (r) => `
                <div style="padding:14px;background:var(--ivory-200);border-radius:12px;">
                  <h4 style="color:var(--maroon-800);margin-bottom:6px;">${escapeHtml(t(r.mode))}</h4>
                  <p style="margin:0;font-size:0.94rem;color:var(--ink-700);">${escapeHtml(t(r.detail))}</p>
                </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="card">
          <h3>${escapeHtml(t(site.contact.heading))}</h3>
          <p>${escapeHtml(t(site.contact.officeNote))}</p>
          <p><strong>${escapeHtml(t(site.contact.phoneLabel))}:</strong> ${escapeHtml(t(site.contact.phone))}</p>
          <p style="margin-bottom:0;"><strong>${escapeHtml(t(site.contact.emailLabel))}:</strong> ${escapeHtml(site.contact.email)}</p>
        </div>

        ${site.showDonation ? `
        <div class="card" style="margin-top:32px;border:2px solid var(--gold-500);">
          <h3>${escapeHtml(t(site.donation.heading))}</h3>
          <p>${escapeHtml(t(site.donation.description))}</p>
          <p><strong>UPI:</strong> <code>${escapeHtml(site.donation.upiId)}</code></p>
          <p style="font-size:0.9rem;color:var(--ink-500);margin:0;">${escapeHtml(t(site.donation.bankNote))}</p>
        </div>` : ''}
      </div>
    </section>
  `;
}, (site) => t(site.nav.visit));
