# VibeCheck Pro's website

The website for VibeCheck Pro, made with [Zola](https://www.getzola.org).

```
zola serve     # preview at http://127.0.0.1:1111, reloading as you edit
zola build     # the site in public/
```

- `content/`: the pages, in Markdown. `features/` (one page per feature,
  shown on the front page in `weight` order), `guide/`, `changelog/`.
- `templates/`: the HTML around them. `sass/style.scss`: the look.
- `static/`: pictures and icons, copied as they are.

Pushing to `main` publishes it with GitHub Pages
(`.github/workflows/deploy.yml`; in the repo's Settings > Pages, set the
source to GitHub Actions).

Names of other products (VRChat, SteamVR, PiShock, OpenShock, OBS…) are
only used to say what VibeCheck works with: in plain text, never their
logos.
