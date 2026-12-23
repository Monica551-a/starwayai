# Starway AIoT Corporate Website (`starwayai.com`)

Bilingual (`zh-CN` / `en`) static corporate website for **Jiangsu Starway Intelligent Technology Co., Ltd.** built with Astro.

## Routes

- Chinese (default): `/`, `/capabilities/`, `/solutions/`, `/about/`, `/contact/`
- English: `/en/`, `/en/capabilities/`, `/en/solutions/`, `/en/about/`, `/en/contact/`
- Technical: `/sitemap.xml`, `/robots.txt`, `/404.html`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

- **Alibaba Cloud / root domain (`https://www.starwayai.com`)**:
  ```bash
  npm run build
  ```
  Deploy `dist/` with [deploy/nginx-starwayai.conf](deploy/nginx-starwayai.conf).
- **Subpath preview (e.g., GitHub Pages)**:
  ```bash
  SITE_URL=https://monica551-a.github.io SITE_BASE=/starwayai npm run build
  ```
