# Broken Milk menu, copied from the CPOS back office

One-time manual copy, read on 2026-12-09 from the shop's CPOS back office
(Menu Items, Variations, Modifier Group, Modifiers, Manage Taxes). Nothing was
changed in CPOS. This is not a connection to CPOS. Menu and prices only, no sales data.

Tax: one tax, **HST 13%**, and every item below has it switched on.
Every item also has "Allow Discount" on. No item has a description.

## Food

| Item | Base price | Variations (price) | Modifier group |
|---|---|---|---|
| Kiddie | $5.50 | Cup $5.50, Sugar Cone $5.50, Homemade Waffle $7.50 | none (an empty modifier row, no group picked) |
| Double Kiddie | $8.00 | Cup $8.00, Sugar Cone $8.00, Homemade Waffle $10.00 | Ice Cream Mods |
| Single | $6.50 | Cup $6.50, Sugar Cone $6.50, Homemade Waffle $8.50 | Ice Cream Mods |
| Double | $10.00 | Cup $10.00, Homemade Waffle $12.00 (no Sugar Cone) | Ice Cream Mods |
| Pint | $17.95 | | |
| Banana cake | $4.25 | | |
| Cookie | $3.75 | | |
| Croissant | $4.00 | | |
| Meatball | $5.45 | | |
| Sandwich | $13.95 | | |

So a Homemade Waffle is +$2.00 on every scoop size, and Cup and Sugar Cone cost the same.

## Beverage

| Item | Price | Modifier group |
|---|---|---|
| Barbet Sparkling Water | $3.75 | |
| San Pellegrino Sparkling Water | $2.50 | |
| Flow Flat Water | $2.50 | |
| Mexican Cola | $4.25 | |
| regular coffee | $2.85 | |
| Tea | $3.95 | |
| Kombucha | $4.75 | |
| Hot Chocolate | $5.50 | Hot Chocolate Mod |

## Retail

| Item | Price |
|---|---|
| Altoids Mints | $5.00 |
| Anchovies | $9.50 |
| Pally's Chips | $2.50 |
| Mystery Bag | $3.50 |
| Hamburger | $1.50 |
| Ramen | $2.65 |
| Rapini | $11.25 |
| Grilled Peppers | $12.50 |
| Soul Chocolate | $5.25 |
| Mad Science Chews | $3.50 |
| Rap Snacks | $2.00 |
| Tomatoes | $7.50 |
| Toxic Waste | $3.25 |
| Gum Tape | $3.50 |
| Yo-Yo Candy | $3.00 |
| Soccer suckers | $1.75 |
| Peanuts | $2.25 |
| Chupa Chups Sucker | $0.25 |
| Olive Oil | $70.00 |
| Mastic Gum | $5.00 |

## Modifier groups

| Group | Options (price) | How it's attached | Used on |
|---|---|---|---|
| Ice Cream Mods | Chocolate Shot +$0.50, Caramel Shot +$0.50, Sprinkles $0.00 | Optional Multi Select, all variations | Double Kiddie, Single, Double |
| Hot Chocolate Mod | Whipped Cream +$0.75 | Optional Single Select | Hot Chocolate |

No modifier has a double/half option. The Variations list in CPOS has only Cup,
Sugar Cone and Homemade Waffle. Categories: Food, Beverage, Retail.

## Things that look like CPOS setup quirks (ask the shop)

- Kiddie has no modifier group, while the other scoop sizes have Ice Cream Mods. Probably an oversight.
- Double has no Sugar Cone option.
- Tomatoes is saved with a leading space in its name in CPOS.
