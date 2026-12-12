# Brokn Milk POS notes

Shared notes for this project. Add lasting facts and Kyle's decisions here and commit.

## State (Dec 9 2026)
- index.html v1 came from the Salesbot project (thread #87).
- Shop address: https://broknmilk.kylekhan.com (Cloudflare Pages, auto-deploys on every merge to main). The old Claude link https://claude.ai/artifact/Y6wjt1r32qqYuy64Pnv4yA still works and has the same version as of Dec 9; it no longer needs republishing once the shop is on the new address.
- Open item (thread #1): confirm the shop device uses the new address (Add to Home screen), and carry data over with Copy backup / Restore only if they used the old link.
- Next steps: see the handoff in handoffs/.

## Hosting (thread #1, Dec 9)
- Cloudflare Pages project builds from main with build command `sh build.sh` and output folder `dist`. build.sh copies only the app files (index.html, sw.js, manifest.webmanifest, icon.svg, _headers), so NOTES.md and handoffs/ are never published.
- Pages project: brokn-milk-pos (Kyle's Cloudflare account, created via "Continue to Pages" legacy link, not the Workers flow, because Workers custom domains need DNS on Cloudflare). Live at https://brokn-milk-pos.pages.dev since Dec 9 6:08 PM.
- Custom domain broknmilk.kylekhan.com = CNAME at Porkbun, host broknmilk -> brokn-milk-pos.pages.dev. Live: Kyle confirmed https://broknmilk.kylekhan.com loads, Dec 9 6:53 PM. (kylekhan.com apex ALIAS forward to kylekhan.ca at Porkbun doesn't interfere.)
- sw.js gives an offline copy on the own domain only (not inside the Claude link). It is network first, so a new deploy shows up on the next load with Wi-Fi.
- Carry-over: Settings tab has "Copy backup" / "Restore from backup" (JSON text of the whole bm_register_v1 data, cart left out). Use it to move the menu and orders from the Claude link to the new address, or to push a menu to the shop device.
- The Claude link is kept working (republished with the same changes) until the shop is on the new address.
- Phone width: below 760 px the item grid scrolls and the order panel (total + Done) stays on screen.

## Menu pushes (thread #1, Dec 9)
- index.html has MENU_VER (saved as menuVer in bm_register_v1). Raise it whenever the built-in menu changes: every device with an older menuVer swaps to the new built-in menu on next load and keeps its orders. Menu edits made on a device are replaced by the next push, so tell the shop to send changes to Kyle rather than keep their own edits, or don't bump MENU_VER.
- Restoring a backup marks it current, so it is not overwritten on the next load.
- MENU_VER 2 (Dec 9): sample ice-cream menu (placeholder).
- MENU_VER 3 (Dec 9): the shop's real menu, typed from Kyle's screenshots of their old register's back office (38 items: Food 10, Beverage 8, Retail 20, all HST, matching the old register). Built from screenshots only; this app never connects to CPOS.
- MENU_VER 4 (Dec 9): add-ons from menu/cpos-menu.md (thread #2). Homemade waffle +$2.00 on Kiddie, Double Kiddie, Single, Double (cup/cone = base). Chocolate shot +0.50, Caramel shot +0.50, Sprinkles 0 on Double Kiddie, Single, Double. Whipped cream +0.75 on Hot Chocolate. Kiddie has no Ice Cream Mods in the old register (likely an oversight); matched as-is, Kyle can say to add them.
- MENU_VER 5 (Dec 9): button order and colours copied from the old register's Menu Manager layout (menu/cpos-menu.md "Screen layout"). Items carry optional fg/bg fields; category tab colours in catColors (both new fields). Added an "Open item" tile first on the All tab: staff type a price, optional name, tax on by default. Same idea as the old register's Open Item button. Items added on the Menu tab get the plain style (no colour picker yet).
- MENU_VER 6 (Dec 10): checked against Kyle's photos of the shop's real register. Retail order changed to match the device (it differs from Menu Manager order). Register now opens on the Food tab (All moved to the end), and Open item shows on every tab, like the device. Not copied on purpose: Size as a required Cup/Sugar Cone/Waffle choice (ours: waffle +$2 toggle, same totals), tip screen, payment-method screen and credit surcharge (out of scope; card machine handles them). Open question: Kiddie shows a "Kiddie Mods" tab on the device; contents unknown.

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

- MENU_VER 7 (Dec 10): Kyle said to give Kiddie the same mods as the other scoops (Chocolate shot, Caramel shot, Sprinkles), plus the waffle +$2.

## Staff sign-in, payment types, no tax (thread #4, Dec 11)
- Kyle, Dec 11: the shop's name is spelled "Brokn Milk" (not Broken). Devices with the old saved shop name are renamed on load.
- Kyle, Dec 11: stop charging tax. New setting settings.taxOn (default false; devices saved before it existed start with tax off). Settings > Tax can turn HST back on; per-item tax flags are kept and used only when it is on.
- Kyle, Dec 11: staff sign in with name + 4-6 digit PIN (local only; S.staff [{id,name,pinH}], S.curStaff). First run asks for the first staff member. PIN is a light hash, not real security.
- Kyle, Dec 11: closing a sale is one of four buttons: Debit, Credit, Gift card, Cash (order.pay = debit/credit/gift/cash). Orders also get staff, staffId, and manual:true when entered later. Still no payment processing, no change helper, no receipts.
- Today tab is now "Sales": any past day (arrows or date), totals by payment type, Details per sale to change payment type or void, and "+ Add a past sale" for back-dated entry (pick date/time, then ring it in as normal).
- Shop tablet is officially a Samsung Galaxy Tab A11+ 11" (landscape). Tested at 1280x800, 1333x833, 1920x1200, 800x1280 and 400 px phone.
- Kyle, Dec 11: owners get admin rights (staff.admin). Owners only: Menu and Settings tabs, add past sales, change payment type, void. The first sign-in on a device is an owner; if a device had staff before owners existed, all of them became owners. Owners are Tiffany and Daniel; their PINs are set on the tablet only, never in the repo.
- Kyle, Dec 11 (corrected): staff punch the menu total into the card machine ("Punch In Terminal", e.g. $2.85) and the machine adds its fee on top (credit 2.49% + 10c, debit 0.06% + 10c). The register quotes "Total:" = the credit price (highest) and shows Debit and Cash as savings. Sales record total = punched-in amount, plus new fields fee and paid (fee 0 for cash and gift card). Fees in settings.fees, editable in Settings.
- Dec 11, from Kyle's photos of the shop's card machine (GoDaddy terminal): $2.85 punched in -> tip screen -> Credit $3.41, Debit $3.22, Cash $3.22 (save $0.19). So the machine adds HST 13% itself, debit costs the same as cash (no debit fee, unlike Kyle's 0.06% + 10c note; asked him), and the credit surcharge (2.49% + 10c on the pre-tax amount) is taxed too. Register now matches: Total = credit price, Debit/Cash with "save", Punch In Terminal = menu total. settings.termTax (13), settings.feesV 2 (debit fee 0). Sales store paid (what the customer paid with HST) and fee (credit fee incl. tax). Tips happen on the machine and are not in the register.
- Kyle, Dec 11 (later): debit does have a fee: 0.06% + 10c. Fee is rounded to the cent, then HST added: $2.85 -> Credit $3.41, Debit $3.33, Cash $3.22 (settings.feesV 3).

## Back to the plain total (thread #5, Dec 11)
- Kyle, Dec 11: removed the card-fee and HST quote screen (PRs 14-17). The register is back to the PR 13 state: it shows the menu total only (Regular coffee = TOTAL $2.85), with sign-in, owners, saved sales and the Debit/Credit/Gift card/Cash buttons kept.
- Devices that ran the fee version keep settings.fees, feesV, termTax and per-order paid/fee in bm_register_v1. They are left in place and unused (never remove fields).
- Meat Department Beta (kyle-khan/meat-department-pos) still has the fee-quote version; it was checked to match Brokn Milk main before this revert (only name, colour and storage key differ).

## Tips (thread #5, Dec 11)
- Kyle, Dec 11: asked to record tips. New per-order field tip (cents, 0 or missing = none). Owners add or change it in Sales > Details > Tip > Save tip, on any day. Shown on the sale row ("+ $1.50 tip"), as a Tips tile in the day totals, and as a Tip column at the end of the CSV. Tips are not in Total or the payment-type totals (Total stays the menu price).
- Tips happen on the card machine; the register never asks for them at checkout. Kyle looks each tip up himself in hub.cpos.com and keys it in. Never copy the shop's real tip amounts into the repo or chat.
- Dec 11: a copy of this app was pushed to kyle-khan/Meat-Department-POS ("Meat Department Beta", own storage key meat_beta_v1, cafe menu as placeholder, not hosted). Kyle parked it the same day: no more work on it for now. Nothing unpushed there.

## Card fee and HST on saved sales (thread #5, Dec 11)
- Kyle, Dec 11: saved sales should show what the card machine charged. The register screen still shows only the plain menu total.
- Each sale's Details now shows Bill amount, Card fee, Subtotal, HST (card machine), Tip, Total paid, laid out like the machine's Transaction Details. Day totals add Card fees, HST (card machine) and Customers paid tiles; CSV adds the same columns.
- Maths matches the shop's machine receipts (Kyle's photos, Dec 11): credit fee = 2.49% of the bill rounded to the cent + 10c; Interac debit, cash and gift card have no fee; HST 13% on bill + fee, rounded DOWN to the cent. Checks: $17.00 credit -> fee $0.52, HST $2.27; $8.50 debit -> HST $1.10; $2.85 -> credit $3.41, cash $3.22.
- New order fields cardFee and termHst (cents) saved at checkout and when the payment type changes. Sales from before this have them worked out from the current settings. settings.feesV 4 sets debit to no fee (the machine shows none, which overrides the earlier 0.06% + 10c note). Fees stay editable in Settings > Card machine fees.

## Tip confirm and sale row total (thread #5, Dec 11)
- Kyle, Dec 11: each sale row's big number is now the total the customer paid (bill + card fee + HST + tip, like the card machine's Transaction History), with "bill · tip ✓" underneath.
- A tip counts as confirmed once saved, even as $0.00 (tip field present). Unconfirmed sales show a yellow "Confirm tip?" button (owners only) in place of Details; it opens the sale.

## Sales screens styled like the card machine (thread #5, Dec 11)
- Kyle, Dec 11: "make it similar" to the GoDaddy/Freepay machine's Transaction History and Transaction Details. Sales list rows: check icon, total paid "incl. $x tip", then "**** 1945 (or payment type) · 3:06 PM · #N", items in small text, and an APPROVED / CONFIRM TIP? / VOIDED badge. Tap a row to open it. Details: Summary, Details (Bill amount, Freepay fee, Subtotal, Tax (HST), Tip, Total, Paid by), Card Details, Items.
- Times are 12-hour ("3:06 PM") whatever the tablet's language. Dates read "Dec 11, 2026 3:06 PM".
- Sale numbers shown follow the sale's time (past sales entered later slot into place). The saved o.no is unchanged and still used as the sale's id.
- New optional order field card4: last 4 card digits typed by an owner in Details (exactly 4 digits, never more). Shown as "**** 1945"; also a Card column in the CSV.

## Void with PIN, remove, cancelled refunds, Administrative account (thread #5, Dec 11)
- Kyle, Dec 11: anyone signed in can void a sale, but must type their own PIN (saved as voidBy, voidTs). Undo void is owners only.
- "Remove transaction" shows only on voided sales and needs an owner's PIN (Tiffany, Daniel or Administrative). It deletes that sale from the tablet.
- "+ Cancelled refund" on the Sales tab (owners): records a card machine "Refund cancelled" line (date, time, amount). Saved with kind "refund-cancelled", refAmt, total 0; never counted in totals or sale numbers; shows a REFUND CANCELLED badge.
- Administrative account for Kyle: staff.sys true, admin true, name "Administrative". Added in Settings > Staff > "+ Administrative account" (only one). Shows small at the bottom of the sign-in screen. PIN set on the tablet only.
- Kyle's two missing Dec 10 card machine lines are entered on the tablet by hand (Add a past sale with Open item, and Cancelled refund), never in the repo.
- Kyle, Dec 11 (later): the register screen label is now "Enter into terminal" over the menu total, with small rows under it: "Credit $X" and "Debit/cash $bill + tax ($Y)" (split into Debit and Cash rows if a debit fee is set). Same maths as the saved sale. $7.50 -> Credit $8.80, Debit/cash $8.47.
- Kyle, Dec 11 (later): the Administrative account is now built into every device (id "administrative") with Kyle's PIN, so it needs no setup. Only a hash of the PIN is in index.html (ADMIN_PINH); Kyle chose this himself, which overrides the "PINs never in the repo" rule for this one account. Its PIN can't be changed on a device; to change it, change ADMIN_PINH. The admin PIN also works at any Void or Remove PIN prompt, whoever is signed in. Caveat told to Kyle: a 4-digit PIN in public page code can be worked out by someone determined.

## Ice cream steps, flavours of the day, waffle cone count (thread #5, Dec 11)
- Kyle, Dec 11: ice cream items (any item with a waffle add-on: Kiddie, Double Kiddie, Single, Double) open in steps: 1 Flavour (from today's list; 86'd ones greyed), 2 Cone (Cup / Sugar cone / Waffle cone +$2.00, required), 3 Shots and sprinkles. Saved line add-ons: flavour(s) $0, cone name, extras. No menu change or MENU_VER bump.
- New top-level field flavours {day, list:[{name,out}], waffles}. The first sign-in on a new day asks "What are the flavours today?" with two empty boxes; a new box appears as you type and the previous one sets in with an X (remove asks to confirm), tap a name to rename. Also asks "How many waffle cones did you make today?". "Use yesterday's" button and "Not now" skip.
- "Flavour editor" button at the right of the category row: same list plus 86 / Back in, Reset all flavours (with confirm), and the waffle cone count.
- Waffle cone countdown: the Waffle cone button shows "N left" = made today minus today's non-void sales and the current order with a Waffle cone.
- Kyle, Dec 11 (later): Flavour editor and the daily question have Ice cream and Pints tabs (starts on Ice cream). Pint flavours (flavours.pints) carry over day to day; the Pint button opens a pint flavour picker. Kyle's flavours on Dec 11 are built in only as the starting lists for a device that has none: ice cream Cookies + Canes, Maple Roasted Parsnip, Egg Nog, Cherry Cranberry Sorbet; pints Cookies + Canes, Egg Nog, Palm, Chocolate.
- Kyle, Dec 11 (later): the waffle cone question shows "Last <weekday>: you made X · sold Y" and "Yesterday: you made X · sold Y", and fills in a guess (last week's same day made, else sold, else yesterday). New field waffleLog {day: made}, written each time the count is saved; days before it existed fall back to sales counted from orders.
- Kyle, Dec 11 (later): flavour and cone are single choice; tapping one moves straight to the next step (pint flavour adds the pint straight away). The last step allows several shots/sprinkles and its button says Done.
- Kyle, Dec 11 (later): button and dialog renamed "Flavour and item editor". Pints tab has a "left" box next to each pint flavour (asked at the start of the shift too; prefilled from yesterday's count minus yesterday's sales). Saved as pints[i].qty = left + sold today; the pint picker shows "N left". In the editor the Ice cream tab shows "There are [__] waffle cones left" (editable); the "how many did you make" question and last-week/yesterday hints only show at the start of the shift.
- Kyle, Dec 11 (later): Cookies tab in the Flavour and item editor, same as Pints (flavours with a "left" count, asked at shift start, counting down; Cookie button opens a cookie flavour picker). Pints and cookies share one code path (KINDS in index.html); saved as flavours.cookies [{name,out,qty}]. Starting cookie list on a device with none: Dark Chocolate Chip, prefilled 5 left (Kyle, Dec 11) until someone saves.
- Kyle, Dec 11 (later): cone step adds "Cup + cone" (no extra charge, not counted as a waffle cone). The 86 buttons now read "All out?" and "Back in?".
- Kyle, Dec 11 (later): the editor's Ice cream tab is now called "Scoops". It has "+ Add waffle cones": a − 5 + counter and an Add button that adds to the cones left and saves right away (also updates waffleLog for today).

## Dec 11 (thread #5): Vouchers
- New Vouchers tab after Retail: "Free pint" (white, $17.50, not numbered) and "Free ice cream + waffle cone" (black, $8.50, numbered 001-050). Added to existing devices once by migrate() (S.vouchers), without resetting the menu.
- Starting stock (Kyle): 30 free pints, 4 sold before the register (26 left). Numbered: 014, 021, 032-050 in the shop; the rest out as donations.
- Selling a numbered one asks which number. Vouchers pay button: tap a voucher to take it, + to take another. Pint voucher covers one pint on the order (its menu price, $17.95). Cone voucher covers one scoop item up to the Single price ($6.50) plus the waffle cone if chosen; bigger sizes and shots pay the difference.
- Saved sale: total = what was left for the card machine, vouchers [{k, sn, amt}], vCredit. Fully covered sales save as pay "voucher". Sold/handed-in status is worked out from saved sales, so voids put vouchers back. Voucher tracker tile on the Vouchers tab.
- Dec 11 follow-up: Free pint voucher is $17.95 (devices with $17.50 fixed once via S.vouchers.fixV). Voucher buttons show "N out · N in (of 30/50)". Clear button is a big solid red button (it already asks to confirm).

## Online sync with email + password login (thread #6, Dec 11)
- Kyle, Dec 11: the register's data should live on a server too, so he can see and change it live from his iPad and nothing is lost if a device is wiped. The shop tablet stays local first: it keeps working offline and catches up when back online, and its own changes win. This overrides the earlier "no server, no login, nothing leaves the device" rule (Kyle's word). Still no payments and no link to any card machine or CPOS.
- Hosting stays in Kyle's main Cloudflare account, on the existing Pages project brokn-milk-pos (Kyle, Dec 11). A separate account (pos@kylekhan.com) was tried and dropped: Cloudflare lets only one account build Pages from a repo, so moving meant deleting the live site first. That account is empty and kept for a possible second merchant.
- Server: Pages Function functions/api/[[path]].js + D1 database "pos-data" bound as DB. Env: SHOP (default "brokn-milk"; each shop's site sets its own so they can share one database), SETUP_CODE (secret, only needed to create the first login).
- Login is email + password (PBKDF2), not Cloudflare Access: Access needs kylekhan.com's DNS on Cloudflare. The first login (made with SETUP_CODE) sees every shop and can add or remove logins in Settings > Online sync. Other logins see only their shop. A device keeps a token in bm_sync_v1 until it signs out.
- Data: each top-level field of bm_register_v1 is one row ("s:menu", "s:flavours" ...) and each sale is its own row ("o:<uid>", new order field uid). cart, cartV and curStaff stay on the device. A row this device changed since its last sync wins; otherwise the server's newer copy is taken. Same-numbered sales rung on two devices while apart: the incoming one gets the next number.
- First sync: empty server -> this device uploads everything. Server has data and this device has its own -> asks "Use the online data" (keeps this device's old data in bm_register_v1_before_sync) or "Add this device's data". A fresh device can sign in from the first-run lock screen.
- Deleting all orders, Reset menu and Restore from backup also change the online copy and other devices.
- Tell Tiffany and Daniel their sales are now stored online in Kyle's Cloudflare account.
- Dec 11: PR 39 makes sw.js open the saved copy when the site answers with an error page, not only with no network.
- Dec 11 5:55 PM: Kyle created D1 pos-data in the main account, bound it as DB on the Pages project and added the SETUP_CODE secret. Bindings apply from the next deploy.
- Dec 11 (thread #6): when nothing is online yet, a device asks "Is this the shop's register?" before uploading, so a spare device (Kyle's iPad) can't set the shop's data by mistake. "No" leaves it signed in but unlinked (bm_sync_v1.wait) until "Link this device" in Settings.
- Kyle, Dec 11 (thread #6): the risky Settings buttons are for the Administrative account only, not owners: Restore from backup, Restart order numbers, Delete all saved orders, Reset menu, and under Online sync: Change password, Sign out of sync and Online logins. Owners still see the sync status, Sync now and Copy backup.
- Dec 11 6:02 PM: Kyle created the main online login on the shop register and it synced (shop data is now online).

## Night-before check (thread #7, Dec 11)
- Kyle is away Dec 12; the shop runs the register alone on the Galaxy Tab A11+. Full walkthrough tested headless at 1280x800 and 400 px (sign-in, flavours, scoops, pints, cookies, vouchers sold and handed in, voids, tips, past sales, CSV, menu, settings), plus the first saved-data shape from Dec 9, a new day, midnight with the page open, no internet, and two devices syncing against a local copy of the server (wrangler pages dev). No crashes found.
- Fixed: the flavours question now also comes up when the tablet was left open and signed in overnight (once per day, never mid-order); tapping outside the flavour dialog no longer throws away what was typed; a sync sign-out (401, e.g. the online password was changed on another device) keeps its place, so signing in again uploads the sales made meanwhile instead of asking which copy to keep; an answer that isn't the server's (Wi-Fi sign-in page) counts as offline; saved data that can't be read is copied to bm_register_v1_bad and, if the device was syncing, reloaded from the online copy instead of uploading an empty register; the shop must keep one owner of its own (Administrative no longer counts as the last owner); signing out cancels a half-started past sale; phone layout shows all pay buttons.
- Settings: one "HST and card fees" section (settings.termTax and settings.fees, as before). The register's own tax switch (settings.taxOn, taxName, taxRate) is under "Advanced: add tax on the register too", closed unless it is on. No fields changed.
- Known and left alone: changing the online password signs other devices out of sync (they keep working and saving locally); order deletions sync too, so "Delete all saved orders" stays Administrative only; with a dialog left open the tablet waits to take in changes from another device.
- Voucher HST (Kyle chose this on Dec 11, 9:11 PM): voucher prices include HST. When a voucher is sold, the register shows a lower amount to key in so the card machine's HST brings the customer back to the voucher's price ($17.95 pint voucher -> key $15.89; $8.50 cone voucher -> key $7.53; credit still adds its fee, e.g. $18.52). Other items on the same order are unchanged. The sale's total stays "what was keyed in"; new per-sale field vAdj (cents taken off) and new setting settings.vTaxIn (missing or true = on; switch in Settings > HST and card fees). Off automatically if the register's own tax is on. The card machine's settings were not touched. The machine still reports that part as HST, and a "free pint" voucher may not count as a dollar-value gift certificate under CRA P-202, so Kyle is to confirm with the shop's accountant.
