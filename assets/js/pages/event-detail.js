import { bootstrapPage, loadJson, resolvePath, escapeHtml, renderIcon, ornamentDivider, mountCountdown } from '../app.js';
import { t, getLang } from '../i18n.js';

let activeDayIndex = 0;

bootstrapPage(async (site) => {
  const year = document.body.dataset.year;
  if (!year) throw new Error('Missing data-year attribute on <body>');

  const ev = await loadJson(`data/events/${year}.json`);
  const main = document.getElementById('main-content');
  const isUpcoming = ev.status === 'upcoming';

  const dayLabelPrefix = getLang() === 'as' ? 'দিন' : 'Day';
  const venueLabel = getLang() === 'as' ? 'স্থান' : 'Venue';
  const asDateLabel = getLang() === 'as' ? 'অসমীয়া তাৰিখ' : 'Assamese Date';
  const enDateLabel = getLang() === 'as' ? 'ইংৰাজী তাৰিখ' : 'Dates';
  const highlightsTitle = getLang() === 'as' ? 'মহোৎসৱৰ মুখ্য আকৰ্ষণ' : 'Festival Highlights';
  const scheduleTitle = getLang() === 'as' ? 'পাঁচদিনীয়া কাৰ্যসূচী' : 'Five-Day Program Schedule';
  const tipsTitle = getLang() === 'as' ? 'ভক্ত ও দৰ্শনাৰ্থীৰ বাবে নিৰ্দেশনা' : 'Visitor Guidelines';
  const photosTitle = getLang() === 'as' ? 'অনুষ্ঠানস্থলী ও চিত্ৰণ' : 'Venue & Festival Visuals';
  const printBtn = getLang() === 'as' ? 'কাৰ্যসূচী প্ৰিণ্ট কৰক' : 'Print Schedule';

  main.innerHTML = `
    <section class="page-hero">
      <img class="page-hero-bg" src="${resolvePath(ev.heroImage)}" alt="">
      <div class="container">
        <div style="margin-bottom:12px;">
          <span class="badge ${isUpcoming ? 'badge-upcoming' : 'badge-past'}">
            ${escapeHtml(isUpcoming ? t(site.common.upcoming) : t(site.common.past))}
          </span>
        </div>
        <h1>${escapeHtml(t(ev.title))}</h1>
        <p style="color:var(--gold-200);font-weight:600;margin-bottom:8px;">${escapeHtml(t(ev.edition))}</p>
        <p>${escapeHtml(t(ev.subtitle))}</p>
        <div id="event-countdown" style="display:flex;justify-content:center;margin-top:26px;"></div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:24px;">
          <a class="btn btn-outline" href="${resolvePath('events.html')}">← ${escapeHtml(t(site.common.backToEvents))}</a>
          <button type="button" class="btn btn-gold" id="print-schedule-btn">${escapeHtml(printBtn)}</button>
        </div>

        <div class="event-info-strip">
          <div class="info-pill-card">
            <span class="label">${escapeHtml(asDateLabel)}</span>
            <strong>${escapeHtml(t(ev.assameseDateRange))}</strong>
          </div>
          <div class="info-pill-card">
            <span class="label">${escapeHtml(enDateLabel)}</span>
            <strong>${escapeHtml(t(ev.gregorianDateRange))}</strong>
          </div>
          <div class="info-pill-card">
            <span class="label">${escapeHtml(venueLabel)}</span>
            <strong>${escapeHtml(t(ev.venue))}</strong>
          </div>
        </div>

        <p style="font-size:1.05rem;color:var(--ink-700);max-width:860px;margin-bottom:28px;">${escapeHtml(t(ev.overview))}</p>

        ${ev.scheduleNotice ? `<div class="notice-banner">${escapeHtml(t(ev.scheduleNotice))}</div>` : ''}

        <div class="section-header" style="margin-top:36px;">
          <h2 class="section-title">${escapeHtml(highlightsTitle)}</h2>
          ${ornamentDivider()}
        </div>
        <div class="grid-2" style="margin-bottom:56px;">
          ${ev.highlights
            .map(
              (h) => `
              <article class="card">
                <h3>${escapeHtml(t(h.title))}</h3>
                <p>${escapeHtml(t(h.text))}</p>
              </article>`
            )
            .join('')}
        </div>

        <div class="section-header">
          <h2 class="section-title">${escapeHtml(scheduleTitle)}</h2>
          ${ornamentDivider()}
        </div>

        <div class="day-tabs" role="tablist" aria-label="${escapeHtml(scheduleTitle)}">
          ${ev.days
            .map(
              (d, i) => `
              <button
                type="button"
                class="day-tab"
                role="tab"
                id="tab-day-${d.dayNumber}"
                aria-selected="${i === activeDayIndex}"
                aria-controls="panel-day-${d.dayNumber}"
                data-day-index="${i}">
                ${escapeHtml(dayLabelPrefix)} ${getLang() === 'as' ? escapeHtml(t(d.assameseDate).split(',')[0]) : d.dayNumber}
                <small>${escapeHtml(t(d.gregorianDate))}</small>
              </button>`
            )
            .join('')}
        </div>

        <div id="day-panel-host"></div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="grid-2">
          <div class="card">
            <h3>${escapeHtml(tipsTitle)}</h3>
            <ul style="padding-left:20px;color:var(--ink-700);margin:0;">
              ${ev.visitorTips.map((tip) => `<li style="margin-bottom:8px;">${escapeHtml(t(tip))}</li>`).join('')}
            </ul>
          </div>
          <div class="card">
            <h3>${escapeHtml(photosTitle)}</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-top:12px;">
              ${ev.photos
                .map(
                  (p) => `
                  <figure style="margin:0;">
                    <img src="${resolvePath(p.src)}" alt="${escapeHtml(t(p.caption))}" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;border:1px solid rgba(200,155,60,0.45);">
                    <figcaption style="font-size:0.78rem;color:var(--ink-500);margin-top:4px;">${escapeHtml(t(p.caption))}</figcaption>
                  </figure>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const panelHost = document.getElementById('day-panel-host');
  function renderDay(idx) {
    activeDayIndex = idx;
    const d = ev.days[idx];
    panelHost.innerHTML = `
      <div class="day-panel" role="tabpanel" id="panel-day-${d.dayNumber}" aria-labelledby="tab-day-${d.dayNumber}">
        <span class="eyebrow">${renderIcon('calendar')} ${escapeHtml(t(d.assameseDate))} • ${escapeHtml(t(d.gregorianDate))}</span>
        <h3>${escapeHtml(t(d.theme))}</h3>
        <ul class="session-list">
          ${d.sessions
            .map(
              (s) => `
              <li class="session-row">
                <span class="session-time">${escapeHtml(t(s.time))}</span>
                <span class="session-item">${escapeHtml(t(s.item))}</span>
              </li>`
            )
            .join('')}
        </ul>
      </div>
    `;
    main.querySelectorAll('.day-tab').forEach((btn, bIdx) => {
      btn.setAttribute('aria-selected', String(bIdx === idx));
    });
  }

  renderDay(activeDayIndex);
  main.querySelectorAll('.day-tab').forEach((btn) => {
    btn.addEventListener('click', () => renderDay(Number(btn.dataset.dayIndex)));
  });

  document.getElementById('print-schedule-btn')?.addEventListener('click', () => window.print());

  mountCountdown(document.getElementById('event-countdown'), ev.startDate, ev.endDate, site.common);
}, async () => {
  const year = document.body.dataset.year;
  const ev = await loadJson(`data/events/${year}.json`);
  return t(ev.title);
});
