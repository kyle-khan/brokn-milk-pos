# Handoff: Broken Milk POS, stopgap register

Written 2026-12-09 3:13 PM Toronto, from the Salesbot project (thread #87, account kylekhan0, model Fable 5.2).
Written for a Claude that has not seen that thread.

## Goal and current state

Broken Milk is a cafe on the old CPOS Register app. Kyle (CPOS sales rep, not a developer, usually on his phone)
says their register stops working tomorrow, Dec 10. He asked for a quick web app to stand in as their register
until CPOS moves them to CPOS Pay. It will run on a TCL NXTPAPER device in the shop.

Done so far:
- Version 1 of the register is built and published. It is one self-contained HTML page (no server, no login,
  no outside libraries).
- What it does: staff tap menu items (with optional add-ons such as oat milk), and it shows subtotal, HST 13%
  and a big total to key into the shop's existing card terminal. "Done, next order" saves the order to a Today
  tab that shows the day's order count, subtotal, tax and total, items sold, a Void button per order and a CSV
  export. A Menu tab edits items, prices, categories, add-ons and whether each item is taxed. A Settings tab
  changes the shop name and tax name and rate.
- Tested in a headless browser at tablet size (1180x820) and at 600 wide: totals, add-ons, void, CSV, menu edit
  and reload all worked with no errors.
- Kyle changed the page's sharing at about 3:06 PM so it can be opened on the shop device.

Not done / not verified:
- Not yet seen working on the real TCL device. Kyle unboxed a TCL K70 NXTPAPER phone (Wi-Fi only, no SIM, also
  plugged into Big Bertha by USB-C) and was about to open the shared link in Chrome on it. No result reported.
- Not tested at true phone width (about 400 px). Below 760 px the order panel moves under the item grid. Check
  that it is comfortable on the K70 and fix the layout if not.
- The menu is still placeholder items and prices that I made up. Broken Milk's real menu has not been entered.

## Next steps, in order

1. Confirm the shared link opens on the TCL in Chrome, then "Add to Home screen" from Chrome's three-dot menu.
2. If the layout is cramped on the phone, fix it and republish (same artifact, so the link stays the same).
3. Get Broken Milk's real menu and prices in. Either Kyle or the shop types them on the Menu tab, or Kyle sends
   a photo or list and the menu defaults in the HTML are replaced. Note the menu is saved per device, so editing
   on Kyle's phone does not change the shop's device. To ship a menu to them, bake it into the page defaults.
4. Ask the shop how their old register taxed things, then set it up to match (see open questions).
5. Tell the shop to export the day (Today tab) before closing up each day.

No commands for Kyle to run on either machine.

## Decisions made and why

- No payment handling at all. Kyle's standing rule for CPOS work is never build payment processing. Kyle also
  said in the thread: it only needs to show a subtotal, and the card machine they already have takes the payment.
- No receipt. Kyle said so. A receipt view, payment type buttons, tips and a cash change helper were all dropped
  from the first plan to keep it simple. Do not add them back unless Kyle asks.
- Tax and total are shown as well as the subtotal, because staff need the final amount to key into the terminal.
  This was my call, not something Kyle asked for.
- A simple day tally with CSV export was kept, also my call, so the shop has a record of the day.
- Data is saved in the device's own browser storage. Nothing leaves the device, and nothing syncs between
  devices. Clearing the browser's site data erases the menu edits and the saved orders.
- This is a temporary bridge and is not hidden from CPOS. Nothing in it solicits CPOS accounts or staff.

## Open questions for Kyle

- Which device goes to the shop: the K70 phone he is testing on, or a NXTPAPER tablet? His first message said
  "nxt tablet".
- Tax: every placeholder item is taxed at 13%. Ontario charges only 5% on prepared food and drinks when the
  whole sale is $4.00 or less, and some groceries (for example bags of beans) are not taxed. The page has a
  per-item tax on/off switch but does not do the $4 rule. Does the shop need it?
- Does the shop want a cash change helper after all?
- Will the shop device have Wi-Fi? The shared link needs internet to load. The plain HTML file works offline.

## Where things are

- Published page: https://claude.ai/artifact/Y6wjt1r32qqYuy64Pnv4yA (title "Broken Milk Register", owned by
  the kylekhan0 account; it has the "downloads" capability declared so the CSV export can save a file).
- Source and offline copy: /mnt/project-files/broken-milk-register/index.html in the Salesbot project's files.
  Bring this file into the new project; it is the only source file.
- It is not in any git repo, on purpose (kept out of kyle-khan/salesbot).
- Saved data key in the browser: bm_register_v1. Keep this key and its shape if you change the page, so the
  shop's saved menu and orders still load.
- Page limits that shaped the code: a published page cannot print, cannot show browser pop-up dialogs, and can
  only save files through the downloads capability. The page uses its own in-page dialogs and falls back to a
  copy box for CSV.

## Suggested setup for the next chat

- Fresh chat in the Broken Milk POS project. Fable 5.2 is fine; changes are small, so a cheaper model also works.
- Cloud is enough: this is web-only work, no lil-bro or Big Bertha needed.
- To change the page: edit index.html, test in a headless browser, republish to the same artifact.

## Previous handoff

None for Broken Milk POS. This is the first.
