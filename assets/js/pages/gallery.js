import { bootstrapPage, loadJson, resolvePath, escapeHtml } from '../app.js';
import { t } from '../i18n.js';

let activeCategory = 'all';
let lightboxIndex = -1;
let keyHandlerBound = false;

bootstrapPage(async (site) => {
  const gallery = await loadJson('data/gallery.json');
  const main = document.getElementById('main-content');

  main.innerHTML = `
    <section class="page-hero">
      <img class="page-hero-bg" src="${resolvePath('assets/images/silgokhani-than-kukundi-nalbari-temples-TGIozzeMMa.avif')}" alt="">
      <div class="container">
        <span class="eyebrow" style="color:var(--gold-200);">${escapeHtml(t(site.siteName))}</span>
        <h1>${escapeHtml(t(gallery.pageTitle))}</h1>
        <p>${escapeHtml(t(gallery.pageSubtitle))}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="filter-bar" role="group" aria-label="Gallery category filter">
          ${gallery.categories
            .map(
              (c) => `
              <button type="button" class="filter-btn" data-category="${escapeHtml(c.id)}" aria-pressed="${c.id === activeCategory}">
                ${escapeHtml(t(c.label))}
              </button>`
            )
            .join('')}
        </div>
        <div id="gallery-grid" class="gallery-grid"></div>
      </div>
    </section>

    <div class="lightbox" id="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Image preview">
      <button type="button" class="lightbox-close" id="lb-close" aria-label="${escapeHtml(t(site.common.close))}">×</button>
      <button type="button" class="lightbox-nav lightbox-prev" id="lb-prev" aria-label="${escapeHtml(t(site.common.prev))}">‹</button>
      <button type="button" class="lightbox-nav lightbox-next" id="lb-next" aria-label="${escapeHtml(t(site.common.next))}">›</button>
      <div class="lightbox-content">
        <div class="lightbox-image-wrap">
          <img id="lb-img" src="" alt="">
        </div>
        <div class="lightbox-info">
          <div>
            <h3 id="lb-title"></h3>
            <p id="lb-caption"></p>
            <span class="lightbox-credit" id="lb-credit"></span>
          </div>
        </div>
      </div>
    </div>
  `;

  let visibleItems = [];
  const grid = document.getElementById('gallery-grid');
  const lightbox = document.getElementById('gallery-lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbTitle = document.getElementById('lb-title');
  const lbCaption = document.getElementById('lb-caption');
  const lbCredit = document.getElementById('lb-credit');

  function renderGrid() {
    visibleItems =
      activeCategory === 'all'
        ? gallery.items
        : gallery.items.filter((i) => i.category === activeCategory);

    grid.innerHTML = visibleItems
      .map(
        (item, idx) => `
        <button type="button" class="gallery-item" data-idx="${idx}">
          <img class="gallery-thumb" src="${resolvePath(item.src)}" style="object-position:${escapeHtml(item.objectPosition || 'center center')};" alt="${escapeHtml(t(item.title))}" loading="lazy">
          <div class="gallery-meta">
            <h3>${escapeHtml(t(item.title))}</h3>
            <p>${escapeHtml(t(item.credit))}</p>
          </div>
        </button>`
      )
      .join('');

    grid.querySelectorAll('.gallery-item').forEach((btn) => {
      btn.addEventListener('click', () => openLightbox(Number(btn.dataset.idx)));
    });
  }

  function showLightboxItem(idx) {
    if (!visibleItems.length) return;
    lightboxIndex = (idx + visibleItems.length) % visibleItems.length;
    const item = visibleItems[lightboxIndex];
    lbImg.src = resolvePath(item.src);
    lbImg.alt = t(item.title);
    lbTitle.textContent = t(item.title);
    lbCaption.textContent = t(item.caption);
    lbCredit.textContent = t(item.credit);
  }

  function openLightbox(idx) {
    showLightboxItem(idx);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  main.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      main.querySelectorAll('.filter-btn').forEach((b) =>
        b.setAttribute('aria-pressed', String(b.dataset.category === activeCategory))
      );
      renderGrid();
    });
  });

  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-prev').addEventListener('click', () => showLightboxItem(lightboxIndex - 1));
  document.getElementById('lb-next').addEventListener('click', () => showLightboxItem(lightboxIndex + 1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  if (!keyHandlerBound) {
    document.addEventListener('keydown', (e) => {
      const lb = document.getElementById('gallery-lightbox');
      if (!lb || !lb.classList.contains('open')) return;
      if (e.key === 'Escape') lb.classList.remove('open'), (document.body.style.overflow = '');
      if (e.key === 'ArrowLeft') document.getElementById('lb-prev')?.click();
      if (e.key === 'ArrowRight') document.getElementById('lb-next')?.click();
    });
    keyHandlerBound = true;
  }

  renderGrid();
}, (site) => t(site.nav.gallery));
