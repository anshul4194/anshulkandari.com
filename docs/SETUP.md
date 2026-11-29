# One-time setup: Cloudflare + anshulkandari.com

You only do this once. After that, every push to `main` on GitHub publishes the site in about a minute.

## 1. Create the Cloudflare Workers project

The repo includes `wrangler.jsonc`, which tells Cloudflare to serve the built `dist/` folder as a static site.

1. Sign in at https://dash.cloudflare.com.
2. Go to **Workers & Pages** → **Create** → **Import a repository**, and pick **anshul4194/anshulkandari.com**.
3. Settings:
   - Project (Worker) name: `anshulkandari-com` (must match `name` in `wrangler.jsonc`)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
4. Deploy. You get a preview address like `anshulkandari-com.<your-account>.workers.dev`.

## 2. Point anshulkandari.com at it

### If the domain is already on Cloudflare (bought there, or nameservers already moved)

1. Open the Worker → **Settings** → **Domains & Routes** → **Add** → **Custom domain**.
2. Enter `anshulkandari.com`, confirm. Cloudflare creates the DNS record itself.
3. Repeat for `www.anshulkandari.com`.

### If the domain is at another registrar (GoDaddy, Namecheap, Hostinger, ...)

Recommended: move DNS to Cloudflare (free, and it makes the rest automatic).

1. In Cloudflare: **Add a domain** → `anshulkandari.com` → Free plan.
2. Cloudflare shows two nameservers (like `xxx.ns.cloudflare.com`).
3. At your registrar, open the domain's **Nameservers** setting, choose **custom**, and paste those two.
4. Wait for Cloudflare to say the domain is **Active** (minutes to a few hours).
5. Then follow "If the domain is already on Cloudflare" above.

Before you switch nameservers, note any email (MX) records at your registrar. Cloudflare usually copies them, but check they are there.

## 3. Check

- https://anshulkandari.com and https://www.anshulkandari.com both load the site with a padlock.
- https://anshulkandari.com/sitemap-index.xml loads.
