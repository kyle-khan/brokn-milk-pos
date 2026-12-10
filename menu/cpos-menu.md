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

## Screen layout (from CPOS Menu Manager)

Category order: Food, Beverage, Retail. Category tab colours (text on background):
Food #ffffff on #a52a2a, Beverage #ffffff on #20b2aa, Retail #ffffff on #d8bfd8.
Each category also has HST ticked as its category tax. The item order inside each
category (Category Info screen) matches the table below. CPOS also has an **Open Item** button
first (staff type a custom price), in its own "Open Item" category.

Button order and colours, in Menu Manager order (text colour on background colour).
The Menu Items list in CPOS shows Retail in a different order; Menu Manager is the
one Kyle pointed to as the layout.

| # | Category | Item | Text | Background |
|---|---|---|---|---|
| 1 | Open Item | Open Item | | |
| 2 | Food | Kiddie | #ffffff | #008080 |
| 3 | Food | Double Kiddie | #ffffff | #cd843f |
| 4 | Food | Single | #ffffff | #546b2f |
| 5 | Food | Double | #ffffff | #ff9f00 |
| 6 | Food | Pint | #ffffff | #ff7e50 |
| 7 | Food | Cookie | #000000 | #ffffff |
| 8 | Food | Banana cake | #ffffff | #ff1392 |
| 9 | Food | Croissant | #000000 | #c8c831 |
| 10 | Food | Meatball | #000000 | #f7513e |
| 11 | Food | Sandwich | #000000 | #ff6719 |
| 12 | Beverage | Barbet Sparkling Water | #ffffff | #ed2fc0 |
| 13 | Beverage | San Pellegrino Sparkling Water | #ffffff | #8a2be2 |
| 14 | Beverage | Flow Flat Water | #ffffff | #b0c3de |
| 15 | Beverage | Mexican Cola | #ffffff | #800000 |
| 16 | Beverage | regular coffee | #ffffff | #7a4d23 |
| 17 | Beverage | Tea | #ffffff | #d3db21 |
| 18 | Beverage | Kombucha | #000000 | #ad6ce1 |
| 19 | Beverage | Hot Chocolate | #000000 | #da882c |
| 20 | Retail | Altoids Mints | #ffffff | #1dba78 |
| 21 | Retail | Anchovies | #ffffff | #00bfff |
| 22 | Retail | Soccer suckers | #ffffff | #107c0d |
| 23 | Retail | Hamburger | #ffffff | #ff9f7a |
| 24 | Retail | Ramen | #ffffff | #8fbc8f |
| 25 | Retail | Rapini | #ffffff | #00ffff |
| 26 | Retail | Grilled Peppers | #ffffff | #546b2f |
| 27 | Retail | Rap Snacks | #ffffff | #2f4f4f |
| 28 | Retail | Tomatoes | #ffffff | #f41d5d |
| 29 | Retail | Toxic Waste | #ffffff | #fa8072 |
| 30 | Retail | Gum Tape | #ffffff | #e592e1 |
| 31 | Retail | Mystery Bag | #ffffff | #7839db |
| 32 | Retail | Peanuts | #ffffff | #e5ba9c |
| 33 | Retail | Chupa Chups Sucker | #ffffff | #7ee07c |
| 34 | Retail | Olive Oil | #ffffff | #c71585 |
| 35 | Retail | Mastic Gum | #ffffff | #93242a |
| 36 | Retail | Mad Science Chews | #ffffff | #f433be |
| 37 | Retail | Yo-Yo Candy | #ffffff | #18bcf2 |
| 38 | Retail | Pally's Chips | #ffffff | #d82121 |
| 39 | Retail | Soul Chocolate | #ffffff | #ea7409 |

Modifier group colours: Ice Cream Mods #ffffff on #39333d, Hot Chocolate Mod #ffffff on #3A333D.
Order inside Ice Cream Mods: Chocolate Shot, Caramel Shot, Sprinkles.
No kitchen instructions are set up.
