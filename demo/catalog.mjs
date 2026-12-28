// Roadstead: the marketplace Boardwalk's preview shows. Invented shops and products, nobody real. Photos are the ones made
// for the other theme demos (wave/dev/results/demo/<set>-demo/images), named here as "<set>/<file>".
// Product: [slug, name, price, department, photos, facts, description, extra]
export const store = { name: 'Roadstead' };

export const departments = [
  ['lighting', 'Lighting', null, 'Lamps, pendants and bulbs, wired and tested by the people who sell them.'],
  ['kitchen-table', 'Kitchen & Table', null, 'What you cook, pour and eat from.'],
  ['cups-plates', 'Cups & plates', 'kitchen-table', ''],
  ['coffee', 'Coffee', 'kitchen-table', ''],
  ['desk-paper', 'Desk & Paper', null, 'Pens, ink, journals and good paper.'],
  ['linen-blankets', 'Linen & Blankets', null, 'Woven, washed and hemmed by hand or on small looms.'],
  ['outdoors', 'Outdoors', null, 'Packs, layers and camp things that get repaired, not replaced.'],
  ['packs-bags', 'Packs & bags', 'outdoors', ''],
  ['layers', 'Layers', 'outdoors', ''],
  ['prints', 'Prints', null, 'Printed in small runs, signed on the back.'],
  ['vases-plants', 'Vases & Plants', null, ''],
  ['toys-games', 'Toys & Games', null, 'Wood, wool and paper. Nothing needs charging.'],
];
export const departmentPhotos = {
  lighting: 'saltbarrow/product__halo-arc-floor-lamp__2', 'kitchen-table': 'palewick/product__stoneware-dinner-plate__2', 'desk-paper': 'quillhart/product__cotton-letter-set__2', 'linen-blankets': 'palewick/product__washed-linen-throw__2',
  outdoors: 'fellreach/product__traverse-28-daypack__2', prints: 'wrackline/product__breakwater-at-dawn__1', 'vases-plants': 'wrackline/product__shoreline-vase-tall__1', 'toys-games': 'wobbly-wren/product__rainbow-stacking-tower__1',
  'cups-plates': 'palewick/product__everyday-mug__1', coffee: 'wrenfold/product__pour-over-starter-set__1', 'packs-bags': 'fellreach/product__rolltop-duffel-40__1', layers: 'fellreach/product__fell-ribbed-beanie__1',
};

const lamp = (m, bulb) => ({ material: m, bulb });
export const sellers = [
  {
    name: 'Halyard Electric', ships_from: 'Duluth, Minnesota', handling_days: 2, banner: 'saltbarrow/product__halo-arc-floor-lamp__2',
    about: 'We are two electricians and a metal spinner in a former ship chandler\'s shop on Canal Park.\n\nEvery lamp is wired here, tested for an hour and packed by whoever built it. If a switch fails in ten years, send it back and we will fit a new one.',
    shipping_policy: 'Lamps leave within two days in double boxes, tracked. Floor lamps go in two parcels.', returns_policy: 'Thirty days, unused, in the box it came in. We pay the return if it arrived damaged.',
    products: [
      ['arc-desk-lamp', 'Arc desk lamp', 128, 'lighting', ['ohmstead/product__arc-led-desk-lamp__1', 'ohmstead/product__arc-led-desk-lamp__2'], lamp('Powder-coated steel', 'LED, built in'), 'A long arm that stays where you put it, over a weighted base small enough for a crowded desk. Three warm settings, from reading to winding down.', { stock: 14 }],
      ['linen-column-lamp', 'Linen column floor lamp', 189, 'lighting', ['ohmstead/product__column-floor-lamp-linen__1', 'ohmstead/product__column-floor-lamp-linen__2'], lamp('Linen, birch', 'E26, not included'), 'A tall, quiet column that lights a corner evenly. The shade is one piece of linen, sewn on and replaceable.', { sale: 149, stock: 6 }],
      ['reach-floor-lamp', 'Reach arc floor lamp', 245, 'lighting', ['ohmstead/product__reach-arc-floor-lamp__1'], lamp('Brushed steel', 'E26, not included'), 'Reaches over a sofa from behind it. The base weighs eighteen pounds, so it stays put when someone leans on it.', { stock: 3 }],
      ['pivot-task-lamp', 'Pivot task lamp', 96, 'lighting', ['ohmstead/product__pivot-task-lamp-wireless-charging__1'], lamp('Aluminum', 'LED, built in'), 'Turns at the base, the elbow and the head, with a pad under the arm that charges a phone while you work.', { stock: 22 }],
      ['globe-filament-bulb', 'Globe filament bulb', 12, 'lighting', ['ohmstead/product__g25-globe-filament-bulb__1', 'ohmstead/product__g25-globe-filament-bulb__2'], lamp('Glass', 'E26, 7 watt'), 'A big, clear globe with a warm filament that dims without humming.', { stock: 180, options: ['Pack', [['One bulb', 0], ['Pack of four', 30], ['Case of twelve', 96]]] }],
      ['buoy-pendant', 'Buoy glass pendant', 164, 'lighting', ['saltbarrow/product__buoy-glass-pendant__1'], lamp('Blown glass, brass', 'E26, not included'), 'Blown in a mold made from a net float. Each one has a slightly different green.', { stock: 5 }],
      ['dune-table-lamp', 'Dune ceramic table lamp', 142, 'lighting', ['saltbarrow/product__dune-ceramic-table-lamp__1'], lamp('Stoneware, linen', 'E26, not included'), 'A rough, sandy base under a plain shade. Low enough for a bedside table.', { stock: 0 }],
      ['rattan-pendant', 'Lantern rattan pendant', 118, 'lighting', ['saltbarrow/product__lantern-rattan-pendant__1'], lamp('Rattan', 'E26, not included'), 'Woven over a frame by a basket maker two doors down. It throws a net of shadow across the ceiling.', { stock: 9 }],
    ],
  },
  {
    name: 'Second Kiln', ships_from: 'Asheville, North Carolina', handling_days: 4, banner: null,
    about: 'Stoneware from one gas kiln and one wood kiln. The second kiln is where the glazes get interesting.\n\nWe throw in the morning and fire on Thursdays.',
    shipping_policy: 'Packed in paper and shredded card, never plastic. Out within four days of your order.', returns_policy: 'If it breaks on the way, send a photo and we make you another. Otherwise returns within fourteen days.',
    products: [
      ['everyday-mug', 'Everyday mug', 34, 'cups-plates', ['palewick/product__everyday-mug__1', 'palewick/product__everyday-mug__2'], { material: 'Stoneware', holds: '12 oz', care: 'Dishwasher safe' }, 'The one you reach for. A wide handle, a thin lip and a foot that doesn\'t scratch the table.', { stock: 46 }],
      ['dinner-plate', 'Dinner plate', 42, 'cups-plates', ['palewick/product__stoneware-dinner-plate__1', 'palewick/product__stoneware-dinner-plate__2'], { material: 'Stoneware', care: 'Dishwasher safe' }, 'Eleven inches, with a low rim that keeps sauce where it belongs. Stacks flat.', { stock: 60, options: ['Set', [['One plate', 0], ['Set of four', 114]]] }],
      ['side-plate', 'Side plate', 28, 'cups-plates', ['palewick/product__stoneware-side-plate__1'], { material: 'Stoneware', care: 'Dishwasher safe' }, 'For toast, for cake, for the egg you didn\'t plan on.', { stock: 38 }],
      ['low-bowl', 'Low bowl', 36, 'cups-plates', ['palewick/product__low-bowl__1'], { material: 'Stoneware', care: 'Dishwasher safe' }, 'Shallow enough for pasta, deep enough for soup.', { stock: 24 }],
      ['milk-pitcher', 'Milk pitcher', 48, 'cups-plates', ['palewick/product__milk-pitcher__1'], { material: 'Stoneware', holds: '16 oz' }, 'Pours without a drip. We tested nine spouts to get there.', { stock: 11 }],
      ['oval-platter', 'Oval platter', 78, 'cups-plates', ['palewick/product__oval-platter__1'], { material: 'Stoneware', care: 'Wash by hand' }, 'Holds a roast chicken and the potatoes around it.', { sale: 62, stock: 7 }],
      ['moon-jar', 'Ash glaze moon jar', 320, 'vases-plants', ['wrackline/product__ash-glaze-moon-jar__1', 'wrackline/product__ash-glaze-moon-jar__2'], { material: 'Stoneware', care: 'Holds water' }, 'Two bowls joined at the waist and glazed with ash from our own stove. One of each firing, so the next will not match.', { stock: 1 }],
      ['small-dishes', 'Three small dishes', 45, 'cups-plates', ['wrackline/product__small-dishes-set-of-three__1'], { material: 'Stoneware', care: 'Dishwasher safe' }, 'Salt, olives, the pits.', { stock: 19 }],
      ['rock-pool-bowl', 'Rock pool bowl', 95, 'cups-plates', ['wrackline/product__rock-pool-bowl__1', 'wrackline/product__rock-pool-bowl__2'], { material: 'Stoneware', care: 'Wash by hand' }, 'A glaze that pools blue in the middle and breaks brown at the edge. Every bowl settles its own way.', { stock: 4 }],
    ],
  },
  {
    name: 'Ostrander Paper', ships_from: 'Troy, New York', handling_days: 1, banner: 'quillhart/product__cotton-letter-set__2',
    about: 'A three-person bindery and pen counter in an old collar factory.\n\nWe cut, fold and sew everything with our name on it. The pens we choose, clean and ink before they leave.',
    shipping_policy: 'Flat things go flat, with board on both sides. Same day if you order before noon.', returns_policy: 'Sixty days on anything you haven\'t written in.',
    products: [
      ['cotton-letter-set', 'Cotton letter set', 32, 'desk-paper', ['quillhart/product__cotton-letter-set__1', 'quillhart/product__cotton-letter-set__2'], { material: 'Cotton paper', sheets: '20 sheets, 10 envelopes' }, 'Heavy, toothy paper that makes people write back.', { stock: 70 }],
      ['clothbound-journal', 'Clothbound journal', 28, 'desk-paper', ['quillhart/product__everyday-clothbound-journal__1', 'quillhart/product__everyday-clothbound-journal__2'], { material: 'Book cloth, paper', sheets: '192 pages' }, 'Sewn, not glued, so it opens flat at any page and stays there.', { stock: 52, options: ['Ruling', [['Plain', 0], ['Ruled', 0], ['Dot grid', 0]]] }],
      ['brass-fountain-pen', 'Ledger brass fountain pen', 88, 'desk-paper', ['quillhart/product__ledger-brass-fountain-pen__1', 'quillhart/product__ledger-brass-fountain-pen__2'], { material: 'Brass', nib: 'Steel' }, 'A slim, heavy pen that darkens where you hold it. Takes standard cartridges or the converter in the box.', { stock: 16, options: ['Nib', [['Fine', 0], ['Medium', 0], ['Broad', 4]]] }],
      ['bottled-ink', 'Bottled ink', 18, 'desk-paper', ['quillhart/product__bottled-ink__1'], { holds: '50 ml' }, 'A blue-black that dries in the time it takes to turn the page.', { stock: 90 }],
      ['cedar-pencils', 'Cedar pencils, box of twelve', 16, 'desk-paper', ['quillhart/product__cedar-pencils__1'], { material: 'Cedar' }, 'Soft, dark and unpainted, so they smell like a pencil should.', { stock: 120 }],
      ['wax-seal-kit', 'Brass wax seal kit', 42, 'desk-paper', ['quillhart/product__brass-wax-seal-kit__1'], { material: 'Brass, beech' }, 'A plain seal, two sticks of wax and a spoon to melt them in.', { stock: 13 }],
      ['pocket-notebooks', 'Pocket notebooks, set of three', 14, 'desk-paper', ['quillhart/product__pocket-notebook-trio__1'], { material: 'Paper', sheets: '48 pages each' }, 'Fits the back pocket and survives it.', { sale: 11, stock: 200 }],
      ['leather-journal', 'Refillable leather journal', 74, 'desk-paper', ['quillhart/product__refillable-leather-journal__1', 'quillhart/product__refillable-leather-journal__2'], { material: 'Leather', sheets: '144 pages' }, 'One cover for life; the paper inside comes out and goes back in.', { stock: 8 }],
    ],
  },
  {
    name: 'Kettle & Crank', ships_from: 'Portland, Oregon', handling_days: 1, banner: 'wrenfold/product__pour-over-starter-set__2',
    about: 'We roast on Mondays and Wednesdays and spend the other days taking grinders apart.\n\nIf it makes coffee and we would not keep it on our own counter, it is not here.',
    shipping_policy: 'Coffee ships the day after it\'s roasted. Everything else the same day.', returns_policy: 'Gear: thirty days, even if you used it. Coffee: tell us what was wrong and we will send another bag.',
    products: [
      ['gooseneck-kettle', 'Gooseneck kettle', 95, 'coffee', ['ohmstead/product__gooseneck-kettle-variable-temperature__1', 'ohmstead/product__gooseneck-kettle-variable-temperature__2'], { material: 'Stainless steel', holds: '1 liter' }, 'Holds a temperature to the degree and pours a line as thin as a pencil.', { stock: 27 }],
      ['burr-grinder', 'Conical burr grinder', 149, 'coffee', ['ohmstead/product__conical-burr-grinder__1'], { material: 'Steel burrs' }, 'Forty steps from espresso to French press. The burrs lift out with one turn, and we sell the parts.', { sale: 129, stock: 12 }],
      ['pour-over-set', 'Pour-over starter set', 58, 'coffee', ['wrenfold/product__pour-over-starter-set__1', 'wrenfold/product__pour-over-starter-set__2'], { material: 'Ceramic, glass' }, 'A dripper, a server, forty papers and a card that tells you how much and how long.', { stock: 21 }],
      ['ceramic-dripper', 'Ceramic dripper', 26, 'coffee', ['wrenfold/product__ceramic-dripper__1'], { material: 'Ceramic' }, 'Ribs on the inside keep the paper off the wall, so it drains at the same speed every time.', { stock: 40 }],
      ['house-espresso', 'House espresso', 19, 'coffee', ['wrenfold/product__house-espresso__1'], { roast: 'Medium dark' }, 'Cocoa, toasted sugar, a little orange peel. Good with milk and better without.', { stock: 80, options: ['Bag', [['12 oz', 0], ['2 lb', 24], ['5 lb', 66]]] }],
      ['guji-natural', 'Guji natural', 23, 'coffee', ['wrenfold/product__guji-natural__1', 'wrenfold/product__guji-natural__2'], { roast: 'Light' }, 'Dried in the fruit, so it tastes of blueberry and black tea.', { stock: 34 }],
      ['precision-tamper', 'Precision tamper', 54, 'coffee', ['saltrow/product__precision-tamper-58__1'], { material: 'Stainless steel, walnut' }, 'Fifty-eight millimeters, flat as a table, heavy enough to do the work.', { stock: 17 }],
      ['knock-box', 'Knock box', 32, 'coffee', ['saltrow/product__knock-box__1'], { material: 'Steel, rubber' }, 'Somewhere to hit.', { stock: 25 }],
    ],
  },
  {
    name: 'Birch Narrows Linen and Wool Weavers\' Cooperative', ships_from: 'Marquette, Michigan', handling_days: 5, banner: 'palewick/product__washed-linen-tablecloth__2',
    about: 'Eleven weavers share four looms and one very long table.\n\nThe linen is grown in Normandy and woven here. The wool comes from sheep we could introduce you to.',
    shipping_policy: 'We hem to order, so give us five days. Free thread for mending goes in every parcel.', returns_policy: 'Thirty days, unwashed. If a hem goes in the first year we sew it back.',
    products: [
      ['linen-napkins', 'Washed linen napkins, set of four', 48, 'linen-blankets', ['palewick/product__washed-linen-napkins__1', 'palewick/product__washed-linen-napkins__2'], { material: 'Linen', care: 'Machine wash' }, 'Washed three times before you get them, so they start soft.', { stock: 33 }],
      ['linen-tablecloth', 'Washed linen tablecloth', 138, 'linen-blankets', ['palewick/product__washed-linen-tablecloth__1', 'palewick/product__washed-linen-tablecloth__2'], { material: 'Linen', care: 'Machine wash' }, 'Falls in soft folds and never asks for an iron.', { stock: 18, options: ['Size', [['Seats four', 0], ['Seats six', 32], ['Seats ten', 78]]] }],
      ['linen-throw', 'Washed linen throw', 124, 'linen-blankets', ['palewick/product__washed-linen-throw__1', 'palewick/product__washed-linen-throw__2'], { material: 'Linen', care: 'Machine wash' }, 'Cool in July, warm enough in October.', { sale: 98, stock: 9 }],
      ['tea-towels', 'Linen tea towels, pair', 26, 'linen-blankets', ['palewick/product__linen-tea-towels__1'], { material: 'Linen', care: 'Machine wash' }, 'They dry glasses without leaving a trace of themselves.', { stock: 64 }],
      ['waffle-towel', 'Waffle bath towel', 44, 'linen-blankets', ['palewick/product__waffle-towel__1', 'palewick/product__waffle-towel__2'], { material: 'Cotton, linen', care: 'Machine wash' }, 'Dries you, then dries itself by the time you need it again.', { stock: 41 }],
      ['lambswool-throw', 'Fold lambswool throw', 156, 'linen-blankets', ['saltbarrow/product__fold-lambswool-throw__1'], { material: 'Lambswool', care: 'Air it, don\'t wash it' }, 'A double weave with a different color on each side.', { stock: 6 }],
      ['wool-rug', 'Shoal wool rug', 420, 'linen-blankets', ['saltbarrow/product__shoal-wool-rug__1'], { material: 'Wool', care: 'Vacuum' }, 'Four weeks on the big loom. Undyed, in the colors the sheep were.', { stock: 2, options: ['Size', [['5 × 8 ft', 0], ['6 × 9 ft', 160]]] }],
    ],
  },
  {
    name: 'Long Portage Outfitters', ships_from: 'Ely, Minnesota', handling_days: 2, banner: 'fellreach/product__traverse-28-daypack__2',
    about: 'We guided canoe trips for twenty summers and kept a list of everything that broke.\n\nThis is what didn\'t.',
    shipping_policy: 'Two days, then the mail plane.', returns_policy: 'A year. Bring it back muddy, we would like to see where it went.',
    products: [
      ['traverse-daypack', 'Traverse 28 daypack', 148, 'packs-bags', ['fellreach/product__traverse-28-daypack__1', 'fellreach/product__traverse-28-daypack__2'], { material: 'Recycled nylon', holds: '28 liters' }, 'One big space, one lid pocket, and a back panel that lets the air through.', { stock: 20 }],
      ['rolltop-duffel', 'Rolltop duffel', 164, 'packs-bags', ['fellreach/product__rolltop-duffel-40__1'], { material: 'Coated canvas', holds: '40 liters' }, 'Rolls shut against rain and spray. It has been under a waterfall, on purpose.', { stock: 8 }],
      ['hip-pack', 'Ridgeline hip pack', 46, 'packs-bags', ['fellreach/product__ridgeline-hip-pack__1'], { material: 'Recycled nylon', holds: '3 liters' }, 'Map, knife, chocolate.', { stock: 31 }],
      ['camp-blanket', 'Wool camp blanket', 132, 'linen-blankets', ['fellreach/product__wool-camp-blanket__1', 'fellreach/product__wool-camp-blanket__2'], { material: 'Wool', care: 'Air it, don\'t wash it' }, 'Warm when it\'s wet, and it shrugs off sparks.', { stock: 12 }],
      ['camp-mug', 'Enamel camp mug', 18, 'cups-plates', ['fellreach/product__enamel-camp-mug__1'], { material: 'Enameled steel', holds: '14 oz' }, 'Goes on the stove, in the pack and off the dock.', { stock: 75 }],
      ['ribbed-beanie', 'Ribbed wool beanie', 34, 'layers', ['fellreach/product__fell-ribbed-beanie__1', 'fellreach/product__fell-ribbed-beanie__2'], { material: 'Wool' }, 'Double at the ears, single on top.', { stock: 44 }],
      ['waxed-cap', 'Waxed field cap', 48, 'layers', ['fellreach/product__corrie-waxed-cap__1'], { material: 'Waxed cotton' }, 'Sheds rain and keeps its shape in a pocket. Rewax it every other spring.', { stock: 0 }],
      ['grid-fleece', 'Grid fleece hoodie', 118, 'layers', ['fellreach/product__tarn-grid-fleece-hoodie__1', 'fellreach/product__tarn-grid-fleece-hoodie__2'], { material: 'Recycled polyester' }, 'The layer you put on at the car and forget to take off.', { stock: 36, options: ['Size', [['S', 0], ['M', 0], ['L', 0], ['XL', 0]]] }],
    ],
  },
  {
    name: 'Nightjar Press', ships_from: 'Astoria, Oregon', handling_days: 3, banner: 'wrackline/product__salt-marsh-i__2',
    about: 'One press, one printmaker, one window on the river.\n\nRuns are small because the plates wear out. When a print is gone it is gone.',
    shipping_policy: 'Rolled in a tube, or flat if it is framed. Three days.', returns_policy: 'Fourteen days, if it comes back the way it left.',
    products: [
      ['breakwater-print', 'Breakwater at Dawn', 95, 'prints', ['wrackline/product__breakwater-at-dawn__1'], { material: 'Cotton paper', run: 'Edition of 60' }, 'Four plates and one good morning.', { stock: 23, options: ['Finish', [['Unframed', 0], ['Oak frame', 120], ['Black frame', 120]]] }],
      ['cormorant-print', 'Cormorant', 65, 'prints', ['wrackline/product__cormorant__1'], { material: 'Cotton paper', run: 'Edition of 100' }, 'He sits on the same piling every day at four.', { stock: 51 }],
      ['kelp-print', 'Kelp Forest', 110, 'prints', ['wrackline/product__kelp-forest__1'], { material: 'Cotton paper', run: 'Edition of 40' }, 'Printed from pressed kelp, so the lines are the plant\'s own.', { stock: 14 }],
      ['harbor-print', 'Night Harbor', 95, 'prints', ['wrackline/product__night-harbor__1'], { material: 'Cotton paper', run: 'Edition of 60' }, 'Three blues, and black over all of them.', { sale: 76, stock: 9 }],
      ['marsh-print', 'Salt Marsh', 140, 'prints', ['wrackline/product__salt-marsh-i__1', 'wrackline/product__salt-marsh-i__2'], { material: 'Cotton paper', run: 'Edition of 30' }, 'Low tide, long grass, no wind.', { stock: 5 }],
      ['postcards', 'Postcards, set of eight', 16, 'prints', ['wrackline/product__postcards-set-of-eight__1'], { material: 'Card' }, 'Eight of the prints, small enough to mail.', { stock: 130 }],
      ['cyanotype', 'Seaweed cyanotype', 75, 'prints', ['wrackline/product__seaweed-cyanotype-no-7__1'], { material: 'Cotton paper', run: 'One of one' }, 'Made with sunlight, seaweed and rinse water. There is only this one.', { stock: 1 }],
    ],
  },
  {
    name: 'Small Hours Toys', ships_from: 'Brattleboro, Vermont', handling_days: 2, banner: null,
    about: 'Toys made at a kitchen table after bedtime, by two parents with a lathe.\n\nEverything is sanded, oiled and dropped on the floor a few times to see what happens.',
    shipping_policy: 'Two days. Tell us at checkout if it is a present and we leave the price out.', returns_policy: 'Thirty days, teeth marks and all.',
    products: [
      ['stacking-tower', 'Rainbow stacking tower', 38, 'toys-games', ['wobbly-wren/product__rainbow-stacking-tower__1', 'wobbly-wren/product__rainbow-stacking-tower__2'], { material: 'Beech', ages: '1 and up' }, 'Seven rings, one peg, any order you like.', { stock: 28 }],
      ['train-engine', 'Wooden train engine', 24, 'toys-games', ['wobbly-wren/product__wooden-train-engine__1'], { material: 'Beech', ages: '3 and up' }, 'Fits the usual wooden track and pulls more cars than it should.', { stock: 45 }],
      ['marble-run', 'Marble run', 72, 'toys-games', ['wobbly-wren/product__marble-run-explorer__1', 'wobbly-wren/product__marble-run-explorer__2'], { material: 'Birch', ages: '4 and up' }, 'Fifty-two pieces and no instructions.', { stock: 10 }],
      ['roly-poly', 'Roly-poly bird', 29, 'toys-games', ['wobbly-wren/product__wobbly-wren-roly-poly__1', 'wobbly-wren/product__wobbly-wren-roly-poly__2'], { material: 'Beech', ages: '6 months and up' }, 'Knock it over. It gets up again.', { stock: 33 }],
      ['tumble-blocks', 'Tumble blocks', 44, 'toys-games', ['wobbly-wren/product__tumble-blocks__1', 'wobbly-wren/product__tumble-blocks__2'], { material: 'Maple', ages: '1 and up' }, 'Thirty blocks in a cotton bag. Edges rounded by hand.', { sale: 35, stock: 16 }],
      ['ocean-puzzle', 'Ocean floor puzzle', 32, 'toys-games', ['wobbly-wren/product__ocean-floor-puzzle__1', 'wobbly-wren/product__ocean-floor-puzzle__2'], { material: 'Card', ages: '3 and up' }, 'Forty-eight big pieces, and an octopus that takes all afternoon.', { stock: 0 }],
      ['stunt-kite', 'Stunt kite', 39, 'toys-games', [], { material: 'Ripstop nylon', ages: '8 and up' }, 'Two lines, two handles, one field. New this week, so the photos are still being taken.', { stock: 18 }],
    ],
  },
  {
    name: 'Oda Greenhouse', ships_from: 'Olympia, Washington', handling_days: 3, banner: 'honeywort/product__florists-choice__2', away: { until: '2027-01-11', message: 'The greenhouse is shut while we fix the roof.' },
    about: 'Plants that have already survived us.\n\nWe grow each one on for at least four months before it is allowed to leave.',
    shipping_policy: 'Mondays and Tuesdays only, so nothing spends a weekend in a van.', returns_policy: 'If it arrives unhappy, send a photo within three days and we send another.',
    products: [
      ['trailing-pothos', 'Trailing pothos', 28, 'vases-plants', ['honeywort/product__trailing-pothos__1'], { light: 'Anything but dark' }, 'It wants very little and grows anyway.', { stock: 12 }],
      ['olive-tree', 'Young olive tree', 64, 'vases-plants', ['honeywort/product__olive-tree__1'], { light: 'The brightest window you have' }, 'Two feet tall and patient.', { stock: 6 }],
    ],
  },
];

// What the marketplace sells itself
export const own = [
  ['market-tote', 'Roadstead market tote', 24, 'packs-bags', ['wrenfold/product__canvas-market-tote__1'], { material: 'Canvas' }, 'Our own bag, for when you collect from someone nearby. Holds two dinners and a loaf.', { stock: 150 }],
  ['ribbed-vase', 'Ribbed glass vase', 36, 'vases-plants', ['honeywort/product__ribbed-vase__1'], { material: 'Glass' }, 'The one vase we keep in stock ourselves, because every seller\'s flowers seem to fit it.', { stock: 40 }],
];

export const pages = [
  ['about-roadstead', 'About Roadstead', null, '<p>A roadstead is the sheltered water outside a harbor where ships wait at anchor, each flying its own flag. It seemed like the right name for a shop made of shops.</p><h2>Who sells here</h2><p>Independent makers and small stores. Each one applies, and we read every application. They set their own prices, write their own listings and pack their own parcels.</p><h2>What we do</h2><p>We run the place: the search, the cart, the checkout and the payments. When something goes wrong between you and a seller, we step in.</p><h2>The flags</h2><p>Every shop gets a flag drawn from its name. You will see it beside everything the shop sells, so you always know whose hands it came from.</p>'],
  ['buying-here', 'How buying works', null, '<h2>One cart, several parcels</h2><p>You can buy from as many sellers as you like in one order. You pay once. Each seller then ships their own part, so an order from three shops arrives as three parcels, each with its own tracking number.</p><h2>Shipping</h2><p>You choose shipping once, at checkout, and it covers every parcel in the order.</p><h2>Returns</h2><p>Each shop has its own returns policy, shown on its products and on its page. Start with the seller. If you can\'t agree, write to us and we will sort it out.</p><h2>Questions</h2><p>Every product has an Ask the seller link. The answer comes to your email.</p>'],
];
