# anshulkandari.com

Personal site for Anshul Kandari, Product Manager. Built for recruiters, hiring managers and AI recruiting tools: fast static HTML, product write-ups with live demos, case studies, resume and contact details.

## Stack

- [Astro](https://astro.build) (static output) + Tailwind CSS 4
- Hosted on Cloudflare Workers (static assets, see `wrangler.jsonc`), deployed automatically on every push to `main`
- Node 22 (see `.nvmrc`)

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

| What | File |
| --- | --- |
| Name, headline, summary, contact links | `src/data/site.json` |
| Products (one Markdown file each) | `src/content/products/*.md` |
| Case studies | `src/content/case-studies/*.md` |
| Resume PDF | `public/cv/Anshul_Kandari_Resume.pdf` |
| Page templates | `src/pages/` and `src/layouts/Layout.astro` |

Set `draft: true` in a file's front matter to hide it from the live site.

## Deploy

See [docs/SETUP.md](docs/SETUP.md) for the one-time Cloudflare Pages and domain setup.
