# শিলগোসাঁনী থান (Silgokhani Than) — Static Website

Bilingual static website for **Silgokhani Than (Shilgosani Than / শিলগোসাঁনী থান)**, Danguapara, Kukundi (Khukhundi), Pub Nalbari, Nalbari District, Assam – 781340.

- **Primary language:** Assamese (`as`) with instant persistent switch to English (`en`)
- **Zero-build stack:** Pure HTML5, CSS3, ES Modules, and editable JSON files under `data/`
- **Hosting:** Ready directly for **GitHub Pages**

---

## Pages

| Page | Path | Purpose |
| :--- | :--- | :--- |
| Home | `index.html` | Hero banner, **What's Coming Next** countdown & 2027 Magh Mela spotlight, highlights, gallery preview, timings |
| History | `history.html` | Origin legend (Maa Lakshmi stone idol), Assamese–Bodo Bathou harmony, timeline, associated institutions |
| Magh Mela Index | `events.html` | Directory of yearly festival pages |
| 2027 Magh Mela | `events/2027.html` | Dedicated page for the upcoming **1–5 Magh / 15–19 January 2027** Sabha Mahotsav |
| Committee | `committee.html` | Advisory Board, Parichalana Samiti (traditional Assamese hierarchy), Executive Members, Mela Sub-Committee |
| Gallery | `gallery.html` | Category-filtered gallery with keyboard-accessible lightbox |
| Visit & Contact | `visit.html` | Address, directions, daily darshan timings, Justdial rating link, contact info (and optional hidden donation block) |

---

## Easy Content Updates (JSON Files)

All visible text lives inside `data/` using `{ "as": "...", "en": "..." }` objects. You can edit any JSON file directly in GitHub's web editor and commit to `main`:

1. **General text, timings, contact, address:** `data/site.json`
   - To enable the Donation/Seva box on `visit.html`, change `"showDonation": false` to `"showDonation": true` and fill in `donation.upiId` and `donation.bankNote`.
2. **History & timeline:** `data/history.json`
3. **Committee members:** `data/committee.json`
   - Pre-structured with traditional Assamese organizational hierarchy (উপদেষ্টা মণ্ডলী, সভাপতি, কাৰ্যকৰী সভাপতি, উপ-সভাপতি, সাধাৰণ সম্পাদক, যুটীয়া সম্পাদক, কোষাধ্যক্ষ, সহ-কোষাধ্যক্ষ, সাংগঠনিক সম্পাদক, প্ৰচাৰ সম্পাদক, সাংস্কৃতিক সম্পাদক, কাৰ্যকৰী সদস্য, মাঘ মেলা উপ-সমিতি).
4. **Gallery photos:** Add new photos to `assets/images/` and append an entry in `data/gallery.json`.
5. **2027 Magh Mela schedule:** `data/events/2027.json`

### Adding a New Year's Magh Mela Page (e.g., 2028)

1. Copy `events/2027.html` → `events/2028.html` and change `data-year="2027"` to `data-year="2028"` (and update the `<title>`).
2. Copy `data/events/2027.json` → `data/events/2028.json` and update dates, title, and schedule.
3. Add the `2028` entry to the top of `years` in `data/events.json` with `"status": "upcoming"`, and change `2027`'s `"status"` to `"past"`.

---

## Local Preview

Because the site loads JSON with `fetch()`, serve it over HTTP rather than opening `file://` directly:

```bash
npx serve .
```

Then open `http://localhost:3000`.

---

## GitHub Pages Deployment

1. Open repository settings on GitHub: **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`, then click **Save**.
4. Your site will be live at `https://sanfyin.github.io/Silgokhani/` within a minute or two.

`.nojekyll` is included so all files and folders serve untouched.
