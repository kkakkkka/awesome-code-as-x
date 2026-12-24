# Code as X catalogue

Edit the root [English](../README.md) and [Chinese](../README.zh.md) lists together. Keep the same order, stars and outgoing links. The catalogue starts at `## Code as Policy`. Each resource is one Markdown bullet with a bold title, a description and links. Use the existing badge format for arXiv papers so the date filter can read the identifier.

From the repository root, run the following commands with Python 3.10 or newer.

```sh
python3 src/build.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory src/dist
```

Open [the preview](http://127.0.0.1:8000/) or open `src/dist/index.html` directly. The HTML contains its own data, CSS and JavaScript. HTTP previews and hosted pages support shareable search URLs. Bookmarks stay in local browser storage.

For GitHub Pages, select **Settings → Pages → Build and deployment → GitHub Actions**. The [workflow](../.github/workflows/pages.yml) publishes the generated directory after changes to either list, this directory or the workflow on main. It can also be run manually.
