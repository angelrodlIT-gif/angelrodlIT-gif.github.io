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

| What | Where |
| --- | --- |
| All page copy | `index.html` |
| Resume download | `assets/Angel-Rodriguez-Resume.pdf` |
| Headshot | `assets/portrait/angel.webp` and `angel.jpg` |
| Gym screenshots | `assets/projects/gym/` |
| Document-review demo | `assets/projects/document-review/` |
| Brezal demo | `assets/projects/brezal/` |
| Styles | `styles.css` |

Each project folder has a short README. In `index.html`, search for `DEMO MEDIA:` to find the block that displays that project’s images or the “Demo coming soon” placeholder.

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

Fraunces and Outfit are self-hosted in `assets/fonts/` under the SIL Open Font License. See `Fraunces-OFL.txt` and `Outfit-OFL.txt`.
