# FAE Taounate · الجامعة الحرة للتعليم – المكتب الإقليمي بتاونات


**Handover / تسليم:** `HANDOVER-AR.md` (دليل المالكين والمحررين) · `CLAUDE.md` (القواعد التي يقرأها Claude تلقائيا).
Static website (Arabic + French) for the provincial office of the Fédération Autonome de l'Enseignement (UGTM) in Taounate, hosted on GitHub Pages at https://ugtm-fae-taounate.org/ (repo owned by the union's GitHub organization `ugtm-fae`).

- `site.html` – the master file of the whole site (Arabic RTL by default, French toggle). Edit only this file, then run `python3 tools/build-pages.py`: it writes `index.html` (home, which also holds «About us») and one page per section (`anshita.html`, `balaghat.html`, `akhbar.html`, `dalil.html`, `sawt.html`, `khadamat.html`, `maqalat.html`), plus the shared CSS/JS in `assets/site/`. Old links (`#doc-…`, `#akh-…`, `#rukhas`…) still work: a small router sends them to the right page.
- `assets/` – logos and photos.
- Contact form posts to Formspree: set `FORMSPREE_ID` in `site.html`.
- Custom domain: add a `CNAME` file containing the domain, then point DNS to GitHub Pages.

Every commit to `main` goes live automatically within about a minute. Visitors don't get cut off; they see the new version on their next page load.

## Share previews
Every bulletin, activity and article is shared through a small page in `s/` that carries its own title, text and picture (WhatsApp/Facebook previews).
After adding a post, run `python3 tools/make-share-pages.py` and commit `s/`.

## Site search
The search button (header, PC menu bar, and "المزيد" on phones; shortcut `/` or Ctrl+K) searches documents, curricula, schools, bulletins, activities, articles and services. Results from the section/tab the visitor is on come first; a chip switches to the whole site. New items in `DOCSG`, `CUR`, `SCH`, `DOCS`, `ARTICLES` and new activity cards are picked up automatically.

## Domain switch
`python3 tools/set-domain.py fae-taounate.org` is the one switch for the site address: it replaces it everywhere, writes `CNAME` and rebuilds the share pages. Then in GitHub: Settings → Pages → Custom domain, and tick "Enforce HTTPS".

## Security and uptime
- `site.html` (and so every page) carries a Content-Security-Policy: only Google Fonts, GoatCounter, Formspree and YouTube/Facebook video may run code or receive data. Wiring a new outside service = add its host there.
- pdf.js and the QR library are self-hosted in `assets/vendor/` (no outside CDN).
- Forms carry a `_gotcha` honeypot (Formspree drops bot submissions).
- No secrets live in this repo: the GoatCounter API token is only passed as `GC_TOKEN` when running the stats scripts.
- `.github/workflows/site-check.yml`: on every push checks that every linked file exists (`tools/check-site.py`), and every 6 hours checks the live site answers and its HTTPS certificate is valid. Failures are emailed by GitHub.
- Backups: the full history is in git; anyone with access can download a ZIP (Code → Download ZIP).
