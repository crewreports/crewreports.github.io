# HSR Report Tools

Report generators for Jetstar BNE/SEQ pilots. Each tool is a single page: enter the
details once, and it produces a complete report ready to paste into Intelex.

Everything runs in the browser. No data leaves the device — nothing is uploaded,
stored or tracked. Works offline once opened.

---

## How the site is laid out

```
/                        the hub — lists every tool
  index.html
  sw.js                  offline support for the hub
  manifest.webmanifest   makes the hub installable
  icon-*.png             shared icons, used by every tool
  README.md              this file

/transport/              Extended Ground Transport report
  index.html
  sw.js
  manifest.webmanifest
```

Crew save **the hub** to their home screen. Every tool is reachable from it, so when
you add a new one it simply appears — nobody needs a new link.

---

## Publishing it (GitHub Pages)

1. Create a repository. If you name it exactly `<your-username>.github.io`, the site
   lives at `https://<your-username>.github.io/` — the shortest, cleanest URL.
   Any other name works too, it just adds the repo name to the path.
2. Upload everything in this folder, keeping the folder structure intact
   (`transport/` must stay a folder).
3. **Settings → Pages → Source:** Deploy from a branch, branch `main`, folder `/ (root)`. Save.
4. Wait about a minute, then open the URL.

That URL is permanent and free. Give it to crew; the union can link to it.

---

## Adding another report tool

1. Make a new folder, e.g. `fatigue/`.
2. Copy `transport/index.html`, `transport/sw.js` and `transport/manifest.webmanifest`
   into it as a starting point.
3. In the new `sw.js`, change the cache name (e.g. `'fatigue-report-v1'`) so it keeps
   its own offline copy.
4. In the new `manifest.webmanifest`, change `name` and `short_name`.
5. Add a card for it on the hub — open the root `index.html` and copy the existing
   `<a class="tool" href="transport/">…</a>` block, changing the link, title and
   description.

Crew who already saved the hub see the new tool automatically.

---

## Changing report wording

All the wording lives in that tool's `index.html`, inside the `build()` function near
the bottom. Each line of the generated report is one `r+=` line, so the text between
the backticks is exactly what appears in the report.

1. Open the file on github.com.
2. Click the pencil (**Edit this file**).
3. Edit the text between the backticks. Leave anything inside `${ ... }` alone —
   those are the calculated values (times, durations, credit).
4. Scroll down, click **Commit changes**.

The live site updates within about a minute, and every pilot who saved the icon gets
the new version automatically next time they open it with signal.

You can do all of this from an iPad or phone browser.

### Version numbers

Each page shows a version in the footer so you can tell which copy someone is running.
After a meaningful change, bump it in the page footer, and in that folder's `sw.js`
change `const CACHE = PREFIX + 'v1';` to `'v2'` (and so on) to clear old cached copies.
Leave `PREFIX` alone — it is what stops each tool's offline copy from clobbering the
others.

---

## For crew: saving it to the home screen

- **iPhone / iPad:** open the link in Safari → Share → **Add to Home Screen**.
- **Android:** open the link in Chrome → tap the **Add to Home screen** button on the
  page, or use the ⋮ menu.

It then opens full screen like an app and works without signal.
