// Bilingual language engine for Silgokhani Than
// Primary language: Assamese ('as'), optional switch to English ('en').

const STORAGE_KEY = 'silgokhani_lang';
const SUPPORTED = ['as', 'en'];
const ASSAMESE_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

let currentLang = readInitialLang();

function readInitialLang() {
  try {
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    if (urlLang && SUPPORTED.includes(urlLang)) {
      localStorage.setItem(STORAGE_KEY, urlLang);
      return urlLang;
    }
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
  } catch {
    // Ignore storage errors (private browsing, etc.)
  }
  return 'as';
}

export function getLang() {
  return currentLang;
}

export function setLang(lang) {
  if (!SUPPORTED.includes(lang) || lang === currentLang) return;
  currentLang = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
  applyHtmlLang();
  window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

export function applyHtmlLang() {
  document.documentElement.setAttribute('lang', currentLang);
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    const isSelected = btn.getAttribute('data-set-lang') === currentLang;
    btn.setAttribute('aria-pressed', String(isSelected));
  });
}

// Safely pick localized text from { as, en } object or plain string
export function t(value) {
  if (value == null) return '';
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  return value[currentLang] ?? value.as ?? value.en ?? '';
}

// Convert Arabic digits to Assamese digits when Assamese is active
export function localizeNumber(num) {
  const str = String(num).padStart(2, '0');
  if (currentLang !== 'as') return str;
  return str.replace(/\d/g, (d) => ASSAMESE_DIGITS[Number(d)]);
}

applyHtmlLang();
