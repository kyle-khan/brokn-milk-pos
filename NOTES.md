# Brokn Milk POS notes

Shared notes for this project. Add lasting facts and Kyle's decisions here and commit.

## State (Dec 9 2026)
- index.html v1 came from the Salesbot project (thread #87). Live copy: https://claude.ai/artifact/Y6wjt1r32qqYuy64Pnv4yA (shared by Kyle ~3:06 PM Dec 9).
- Next steps: see the handoff in handoffs/.

## Decisions (Kyle, Dec 9)
- Host at broknmilk.kylekhan.com. kylekhan.com DNS is at Porkbun. Plan: Cloudflare Pages deploying main (works with a private repo; subdomain via CNAME at Porkbun). Not set up yet. Switch the shop over before they rely on the Claude link, since a new address starts saved data fresh.
- The shop tablet will sit on the shop's Wi-Fi and may join Kyle's tailnet for remote management. Before it joins, it must be tagged and ACL-blocked from Big Bertha, lil-bro and Strata (AI Platform request).

## Review notes (AI Platform thread #60, Dec 9)
- Menu push gotcha: defaults in index.html only load when a device has no saved data. Baking the real menu into the page will not update a device that already opened it. Either enter the menu before the shop uses it, add a "menu version" field that replaces the saved menu when the page's version is newer (adding a field keeps bm_register_v1 compatible), or tell the shop to type it on the Menu tab.
- Storage on the Claude link: check on the real device that orders survive closing Chrome and reopening. The page shows a warning if saving fails. The own-domain move removes this doubt.
- Offline: the Claude link needs internet to load. On its own domain the page can get a small service worker so it opens without Wi-Fi.
- Orders are never pruned. About 0.3 KB per order, so years of headroom at cafe volume against the ~5 MB storage limit; fine for a stopgap.
- Order numbers keep counting across days (no daily reset). Fine unless the shop wants #1 each morning.
- An add-on named with a trailing number (e.g. "Syrup 2") is read as name "Syrup" price $2.00 on the Menu tab. Use "+0.75" style prices.
- Tax: per-item 13% on/off only; Ontario's $4 prepared-food rule (5% when the whole sale is $4.00 or less) is not built. Ask Kyle.
