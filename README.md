# Angel Gabriel Rodríguez López

Personal portfolio for a junior remote role in software, cloud (AWS), or data. The site is static HTML, CSS, and JavaScript. GitHub Pages serves it from the `main` branch, folder `/` (root).

Live site, once this is on `main`: <https://angelrodlit-gif.github.io/>

## Pages source

In the repository: **Settings → Pages → Build and deployment**.

- Source: **Deploy from a branch**
- Branch: **main**
- Folder: **/ (root)**

Leave it on “Deploy from a branch”. This repo does not use a GitHub Actions build. A file named `.nojekyll` is in the root so GitHub Pages will not run the site through Jekyll.

## Edit the site

The site is a single page (`index.html`) in English with a Spanish toggle (EN/ES button, remembered in the browser; `?lang=es` links straight to Spanish). It tells the story in chapters with an “at a glance” column, has a dark/light theme, and uses a palette and type direction inspired by joshwcomeau.com. Fonts: Outfit (self-hosted) and Sriracha (Google Fonts). Page styles are inline in `index.html`.

| What | Where |
| --- | --- |
| All copy, EN and ES | `assets/js/content.js` |
| Language, theme, lazy project media, demo height, lightbox | `assets/js/common.js` |
| Shared styles (language button, lightbox) | `assets/css/common.css` |
| Résumé download (EN) | `assets/Angel-Rodriguez-Resume.pdf` |
| CV download (ES) | `assets/Angel-Rodriguez-CV-ES.pdf` |
| Social share image / touch icon | `assets/og.png`, `assets/icons/apple-touch.png` |
| Gym screenshots | `assets/projects/gym/` |
| Gym interactive demo | `demo/gym/` (`index.html`, `sim.css`, `sim.js`) |

### Gym interactive demo

`demo/gym/` is a browser simulation of the gym desktop app, embedded in the Gym project. It reproduces the WPF screens (Home, Members, Payments, Memberships, Visits, Access control) with in-memory sample data, and ports the real rules from the C# code: `VigenciaCalculador` (renewals keep remaining days), the payment transaction with `UPDLOCK, ROWLOCK` (shown in the "Under the hood" SQL panel), automatic status updates, and 1:N fingerprint matching (simulated with a button). It is labeled as a simulation on every screen. Projects are collapsible; the demo iframe and the screenshots are only inserted when a project (and the screenshots section) is opened (`c.lazy` in `assets/js/common.js`). Embedded with `?embed=1`, the demo reports its height to the page so the iframe never shows its own scrollbar. `?lang=es` switches it to Spanish. Reloading resets the data.

### Experience evidence

Each experience card has a collapsible “Evidence” section (loaded only when opened) with an inline SVG diagram drawn in `index.html` (`diagramIqtp`, `diagramSedarpe`) and a short list of documents marked “available on request”. Labels, captions and documents live in `evidence` in `content.js`. The diagrams use component and segment names only: never add real case data, hostnames, IP addresses or firewall rules.

To change a sentence, edit it in both `en` and `es` in `content.js`.

Preview locally from this folder:

```bash
python3 -m http.server 8765
```

Then open <http://127.0.0.1:8765/>.

## Custom domain

`angelrodit.com` is **not** connected yet. Do **not** add a `CNAME` file until the domain is purchased and the DNS records below are in place. A `CNAME` file on its own makes GitHub Pages treat the custom domain as the site URL, and `https://angelrodlit-gif.github.io/` can stop loading.

After the domain is purchased:

1. At the DNS host, create four **A** records on the apex (`@` / `angelrodit.com`) pointing to GitHub Pages:

   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`

2. Create a **CNAME** record for `www` pointing to `angelrodlIT-gif.github.io`.

3. Wait until those records resolve.

4. Add a file named `CNAME` in the repository root, on `main`, containing exactly:

   ```text
   angelrodit.com
   ```

   No `https://` and no path.

5. Open **Settings → Pages**. Confirm the custom domain is `angelrodit.com`, and turn on **Enforce HTTPS** once the certificate is ready.

## Fonts

Outfit is self-hosted in `assets/fonts/` under the SIL Open Font License (see `Outfit-OFL.txt`). Sriracha is loaded from Google Fonts.
