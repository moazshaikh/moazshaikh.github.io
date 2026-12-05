# Moaz Shaikh · Portfolio

A static website: plain HTML, CSS and JavaScript. No build step, no server, no paid domain.

```
index.html            Home: about, Venica, projects, experience, education, skills, honors, contact
searchiq.html         Case study: Venica SearchIQ (AIT 512)
heart-disease.html    Research: Predicting Heart Disease (AIT 664) with the zoomable poster
assets/css/site.css   All styles
assets/js/site.js     Menu, scroll effects, poster zoom viewer
assets/img/           Logo, charts, screenshots, poster images
assets/docs/          PDFs: résumé, SearchIQ report, heart disease report and poster
```

## Publish free on GitHub Pages (recommended)

Your address will be **https://moazshaikh.github.io**.

1. On GitHub, click **New repository**. Name it exactly `moazshaikh.github.io`, set it to **Public**, and create it.
2. Click **uploading an existing file**. Drag everything inside this folder (the three .html files, the `assets` folder, `.nojekyll` and this README) into the page, then click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment" choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. Wait a minute or two, then open https://moazshaikh.github.io.

To update later: edit or re-upload the changed files in the repository. The site redeploys by itself.

## Or publish on Cloudflare Pages

Workers & Pages → Create → Pages → **Upload assets** → name the project (for example `moaz-shaikh`) → drag in this folder → Deploy. The address will be `https://<project-name>.pages.dev`.

## Editing

- Text lives in the three .html files; search for the sentence you want to change.
- Colours and fonts are at the top of `assets/css/site.css`.
- To replace a PDF, keep the same file name in `assets/docs/`.
