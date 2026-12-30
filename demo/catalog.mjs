// Esplanade: the marketplace Boardwalk's preview shows. Invented shops and products, nobody real. Photos are the ones made
// for the other theme demos (wave/dev/results/demo/<set>-demo/images), named here as "<set>/<file>"; "local/<file>" is in
// demo/photos.
// Product: [slug, name, price, department, photos, facts, description, extra]
export const store = { name: 'Esplanade' };

const L = (...names) => names.map((n) => `liseron/product__${n}`);
const C = (...names) => names.map((n) => `cuffwell/product__${n}`);
const N = (...names) => names.map((n) => `night-garage/product__${n}`);

// [slug, name, parent, description]
export const departments = [
  ['clothing', 'Clothing', null, ''],
  ['coats-jackets', 'Coats & jackets', 'clothing', ''],
  ['dresses-skirts', 'Dresses & skirts', 'clothing', ''],
  ['knitwear', 'Knitwear', 'clothing', ''],
  ['shirts-tees', 'Shirts & tees', 'clothing', ''],
  ['trousers-denim', 'Trousers & denim', 'clothing', ''],
  ['shoes', 'Shoes', null, ''],
  ['bags', 'Bags', null, ''],
  ['jewelry', 'Jewelry', null, ''],
  ['scarves', 'Scarves', null, ''],
];
export const departmentPhotos = {
  clothing: 'liseron/product__cashmere-crewneck__2', 'coats-jackets': 'liseron/product__double-faced-wool-coat__2', 'dresses-skirts': 'liseron/product__bias-silk-slip-dress__2', knitwear: 'liseron/product__cashmere-crewneck__1',
  'shirts-tees': 'cuffwell/product__classic-oxford__2', 'trousers-denim': 'liseron/product__straight-leg-selvedge-jeans__1', shoes: 'local/ankle-boot', bags: 'liseron/product__leather-day-tote__2', jewelry: 'liseron/product__baroque-pearl-drops__2', scarves: 'liseron/product__cashmere-wrap-scarf__1',
};

// care goes after the description: as an attribute it would be a filter too
const cloth = (material, care) => ({ material, care });
const metal = (m, more) => ({ metal: m, ...more });
const sizes = (...v) => ({ options: ['Size', v.map((x) => [x, 0])] });
const XS = sizes('XS', 'S', 'M', 'L', 'XL');
const NUM = sizes('0', '2', '4', '6', '8', '10');
const SHOE = sizes('6', '7', '8', '9', '10');
const RING = sizes('5', '6', '7', '8');

export const sellers = [
  {
    name: 'Merrow', specialty: 'Coats and tailoring', ships_from: 'Portland, Maine', handling_days: 2, banner: 'liseron/category__winter-edit',
    about: 'Coats and tailoring, cut in small runs on Commercial Street since 2011.\n\nWe work in wool from three mills and line almost nothing, so you can see how a thing is made. Buttons are horn, sewn by hand, with a spare inside the pocket.',
    shipping_policy: 'Coats travel on a hanger in a box you can use again. Everything leaves within two days, tracked.', returns_policy: 'Within thirty days, unworn. We pay the return on exchanges.',
    products: [
      ['double-faced-wool-coat', 'Double-faced wool coat', 980, 'coats-jackets', L('double-faced-wool-coat__1', 'double-faced-wool-coat__2').concat('liseron/home__hero-1'), cloth('Wool', 'Brush, air, dry clean once a year'), 'Two layers of wool woven as one, so there is no lining and nothing to hide. Falls to mid-calf and closes with a belt.', { stock: 18, ...XS }],
      ['soft-shoulder-blazer', 'Soft-shoulder blazer', 640, 'coats-jackets', L('soft-shoulder-blazer__1'), cloth('Wool', 'Dry clean'), 'A jacket with no padding at all. The shoulder is shaped by the cloth and by pressing, which takes most of a day.', { stock: 15, ...NUM }],
      ['wide-leg-wool-trousers', 'Wide-leg wool trousers', 340, 'trousers-denim', L('wide-leg-wool-trousers__1'), cloth('Wool', 'Dry clean'), 'High in the waist, pleated twice and long enough to hem. In charcoal flannel that holds its line.', { stock: 24, ...NUM }],
      ['pleated-wool-skirt', 'Pleated wool skirt', 390, 'dresses-skirts', L('pleated-wool-midi-skirt__1'), cloth('Wool', 'Dry clean'), 'Knife pleats, pressed in once and stitched at the hip so they stay where they were put.', { stock: 12, ...NUM }],
      ['wool-overshirt', 'Wool overshirt', 290, 'coats-jackets', C('wool-overshirt__1', 'wool-overshirt__2'), cloth('Wool', 'Hand wash, cold'), 'Heavy enough to be the coat in October, light enough to go under one in January.', { stock: 20, ...XS }],
    ],
  },
  {
    name: 'Maison Orlette', specialty: 'Dresses and silk', ships_from: 'Newport, Rhode Island', handling_days: 3, banner: 'liseron/home__look-2',
    about: 'Silk, cut on the bias, by two sisters in an attic with very good light.\n\nEach dress is hung for three days before we hem it, so it drops with us and not with you.',
    shipping_policy: 'Each piece is hemmed after you order, so allow three days.', returns_policy: 'Within twenty-one days, unworn, with the ribbon still on.',
    products: [
      ['bias-silk-slip-dress', 'Bias silk slip dress', 420, 'dresses-skirts', L('bias-silk-slip-dress__2', 'bias-silk-slip-dress__1'), cloth('Silk', 'Hand wash, cold'), 'Cut on the bias from a single width of silk, with straps you can shorten. It skims, and it moves when you do.', { stock: 15, ...XS }],
      ['charmeuse-blouse', 'Charmeuse blouse', 310, 'shirts-tees', L('silk-charmeuse-blouse__1'), cloth('Silk', 'Hand wash, cold'), 'A small stand collar and a full sleeve, in burgundy silk with the shine on the outside.', { stock: 10, ...XS }],
      ['wool-crepe-column-dress', 'Wool crepe column dress', 560, 'dresses-skirts', L('wool-crepe-column-dress__1'), cloth('Wool', 'Dry clean'), 'One long line from shoulder to ankle. No zip: it goes on over the head and stays put.', { stock: 10, ...XS }],
    ],
  },
  {
    name: 'Halloran & Son', specialty: 'Shoes and boots', ships_from: 'Lynn, Massachusetts', handling_days: 2, banner: 'liseron/post__journal__the-winter-edit-on-the-coast',
    about: 'Third generation, same building. Lynn made shoes for the whole country once, and we never stopped.\n\nEvery pair is welted, so it can be resoled. Send them back to us and we will do it.',
    shipping_policy: 'Boxed and out the door in two days.', returns_policy: 'Within thirty days, worn indoors only. Exchanges for size are free.',
    products: [
      ['beam-ankle-boot', 'Beam ankle boot', 495, 'shoes', ['local/ankle-boot-pair', 'local/ankle-boot'], cloth('Leather', 'Wipe, then cream'), 'A plain boot in waxed calf with a side zip and a low stacked heel. It looks better in its third winter than its first.', { stock: 15, ...SHOE }],
      ['sutton-heeled-boot', 'Sutton heeled boot', 520, 'shoes', ['local/heeled-boot'], cloth('Suede', 'Brush when dry'), 'Black suede over a block heel you can walk on sand in, since we tried.', { stock: 10, ...SHOE }],
      ['nahant-ballet-flat', 'Nahant ballet flat', 285, 'shoes', ['local/ballet-flat'], cloth('Leather', 'Wipe, then cream'), 'A soft flat with a real leather sole and a bow small enough to forget about.', { stock: 20, ...SHOE }],
    ],
  },
  {
    name: 'Ottiline', specialty: 'Leather bags', ships_from: 'Hudson, New York', handling_days: 1, banner: 'liseron/category__bags-accessories',
    about: 'A bag shop with one workbench. We cut, stitch and edge every piece here, and sign the inside.',
    shipping_policy: 'Out the next morning, in a cotton bag.', returns_policy: 'Within thirty days, unused. Repairs are free for as long as we are here.',
    products: [
      ['leather-day-tote', 'Leather day tote', 590, 'bags', L('leather-day-tote__1', 'leather-day-tote__2').concat('liseron/category__bags-accessories'), cloth('Leather', 'Cream twice a year'), 'One piece of oxblood leather, folded and stitched at the sides. Fits a laptop and a loaf of bread.', { stock: 7 }],
      ['canvas-market-bag', 'Canvas market bag', 95, 'bags', N('heavy-canvas-tote__1'), cloth('Canvas', 'Machine wash, cold'), 'The bag we carry to the train. Heavy canvas, long handles, nothing printed on it.', { stock: 40 }],
    ],
  },
  {
    name: 'Perle Noyer', specialty: 'Pearls and gold', ships_from: 'Charleston, South Carolina', handling_days: 2, banner: 'liseron/home__hero-2',
    about: 'Pearls the round ones leave behind. We buy baroque and keshi pearls by the handful, sort them on a linen cloth and let the shape decide what each becomes.',
    shipping_policy: 'Insured and signed for, within two days.', returns_policy: 'Within thirty days, unworn. Earrings can only be exchanged.',
    products: [
      ['baroque-pearl-drops', 'Baroque pearl drops', 240, 'jewelry', L('baroque-pearl-drops__1', 'baroque-pearl-drops__2'), metal('Gold', { stone: 'Baroque pearl' }), 'Two pearls that nearly match, on plain gold wires. Yours will be a slightly different pair.', { stock: 9 }],
      ['keshi-pearl-collar', 'Keshi pearl collar', 540, 'jewelry', L('keshi-pearl-collar__1', 'keshi-pearl-collar__2'), metal('Gold', { stone: 'Keshi pearl' }), 'Small, uneven pearls strung close, so they sit flat and catch the light all the way round.', { stock: 4 }],
      ['mother-of-pearl-pendant', 'Mother-of-pearl pendant', 310, 'jewelry', L('mother-of-pearl-pendant__1'), metal('Gold', { stone: 'Mother-of-pearl' }), 'A disc of shell in a narrow gold rim, on a fine chain. Eighteen inches.', { stock: 11 }],
      ['pearl-solitaire-ring', 'Pearl solitaire ring', 380, 'jewelry', L('pearl-solitaire-ring__1'), metal('Gold', { stone: 'Pearl' }), 'One round pearl, held by four small claws. The only round one we keep.', { stock: 8, ...RING }],
      ['white-sapphire-line-bracelet', 'White sapphire line bracelet', 690, 'jewelry', L('white-sapphire-line-bracelet__1'), metal('Gold', { stone: 'White sapphire' }), 'A row of tiny sapphires that bends like thread. Closes with a hidden catch.', { stock: 3 }],
    ],
  },
  {
    name: 'Fairlea Knit', specialty: 'Cashmere and wool', ships_from: 'Burlington, Vermont', handling_days: 3, banner: 'liseron/category__clothing',
    about: 'We knit on six old frames in a former creamery, and link every seam by hand.\n\nSend a sweater back with a hole and we will mend it. Most of them come back every few years.',
    shipping_policy: 'Folded, never rolled. Three days.', returns_policy: 'Within thirty days, unworn. Mending is always free.',
    products: [
      ['cashmere-crewneck', 'Cashmere crewneck', 360, 'knitwear', L('cashmere-crewneck__2', 'cashmere-crewneck__1'), cloth('Cashmere', 'Hand wash, dry flat'), 'Two-ply cashmere, undyed, in a shape between fitted and not.', { stock: 25, ...XS }],
      ['ribbed-merino-cardigan', 'Ribbed merino cardigan', 380, 'knitwear', L('ribbed-merino-cardigan__1'), cloth('Merino', 'Hand wash, dry flat'), 'Long, ribbed and heavy, with two pockets that hold their shape. Wear it as a coat in April.', { stock: 15, ...XS }],
      ['merino-rollneck', 'Merino rollneck', 190, 'knitwear', L('merino-rollneck__1'), cloth('Merino', 'Hand wash, dry flat'), 'Fine enough to go under a shirt. The collar folds once and stands.', { stock: 30, ...XS }],
      ['cashmere-wrap', 'Cashmere wrap', 260, 'scarves', L('cashmere-wrap-scarf__1').concat('liseron/category__winter-edit'), cloth('Cashmere', 'Hand wash, dry flat'), 'Seventy inches of it, fringed at the ends. A scarf outdoors and a blanket on the train.', { stock: 13 }],
      ['knit-polo', 'Knit polo', 170, 'knitwear', C('knit-polo__1', 'knit-polo__2'), cloth('Cotton', 'Hand wash, dry flat'), 'A polo that is knitted, not cut, so there is no seam at the shoulder.', { sale: 128, stock: 20, ...XS }],
      ['waffle-henley', 'Waffle henley', 98, 'knitwear', C('waffle-henley__1'), cloth('Cotton', 'Machine wash, cold'), 'Thick waffle cotton with three buttons. It shrinks a little once and then never again.', { stock: 30, ...XS }],
    ],
  },
  {
    name: 'Indigo Row', specialty: 'Denim and workwear', ships_from: 'Lowell, Massachusetts', handling_days: 2, banner: 'cuffwell/post__journal__inside-the-cutting-room',
    about: 'Denim and work clothes, made in a mill town by people who needed work clothes.',
    shipping_policy: 'Two days, in brown paper.', returns_policy: 'Within forty-five days, unwashed.',
    products: [
      ['selvedge-jeans', 'Straight selvedge jeans', 228, 'trousers-denim', L('straight-leg-selvedge-jeans__1'), cloth('Denim', 'Cold wash, rarely'), 'Fourteen-ounce denim, straight from hip to hem. Stiff for a month and then yours.', { stock: 30, ...sizes('26', '28', '30', '32', '34') }],
      ['canvas-chore-jacket', 'Canvas chore jacket', 245, 'coats-jackets', C('canvas-chore-jacket__2', 'canvas-chore-jacket__1'), cloth('Canvas', 'Machine wash, cold'), 'Three pockets, five buttons and no lining. In navy.', { stock: 20, ...XS }],
      ['corduroy-overshirt', 'Corduroy overshirt', 198, 'coats-jackets', C('corduroy-overshirt__1'), cloth('Cotton', 'Machine wash, cold'), 'Wide-wale corduroy in tobacco, with pockets deep enough for a paperback.', { stock: 20, ...XS }],
      ['chambray-shirt', 'Washed chambray shirt', 138, 'shirts-tees', C('washed-chambray-shirt__1'), cloth('Cotton', 'Machine wash, cold'), 'Washed three times before you get it, so it starts soft.', { stock: 25, ...XS }],
      ['carpenter-trouser', 'Carpenter trouser', 185, 'trousers-denim', N('double-knee-carpenter-pant__1'), cloth('Canvas', 'Machine wash, cold'), 'Doubled at the knee and cut wide. The loop is real, and holds a hammer.', { stock: 18, ...sizes('28', '30', '32', '34', '36') }],
      ['twill-overshirt', 'Twill overshirt', 168, 'shirts-tees', C('twill-overshirt__1'), cloth('Cotton', 'Machine wash, cold'), 'A shirt in jacket weight, in a green that goes with everything else you own.', { stock: 20, ...XS }],
    ],
  },
  {
    name: 'Foulard Vane', specialty: 'Printed silk', ships_from: 'Savannah, Georgia', handling_days: 2, banner: 'liseron/product__silk-twill-square__1',
    about: 'Silk squares, drawn at a kitchen table and printed two towns over. The edges are rolled and sewn by hand, which takes an hour each.',
    shipping_policy: 'Flat in tissue, within two days.', returns_policy: 'Within thirty days, unworn.',
    products: [
      ['silk-twill-square', 'Silk twill square', 145, 'scarves', L('silk-twill-square__1'), cloth('Silk', 'Dry clean'), 'Thirty-five inches of twill, printed with small stars and edged in burgundy.', { stock: 16 }],
    ],
  },
  {
    name: 'Ashlar', specialty: 'Silver, cast by hand', ships_from: 'Santa Fe, New Mexico', handling_days: 4, banner: 'liseron/home__story-2',
    about: 'One silversmith, one kiln. Each piece is cast, hammered and finished in the same room, and no two take the hammer the same way.',
    shipping_policy: 'Made to order in four days.', returns_policy: 'Within fourteen days, unworn. Resizing is free once.',
    products: [
      ['hammered-cuff', 'Hammered cuff', 260, 'jewelry', L('hammered-cuff__1'), metal('Silver'), 'A band of silver, hammered until it is stiff enough to keep its shape. Open at the back, to fit any wrist.', { stock: 6 }],
      ['sculpted-ear-cuff', 'Sculpted ear cuff', 120, 'jewelry', L('sculpted-ear-cuff__1'), metal('Silver'), 'Slides on without a piercing. Sold singly, since most people want one.', { stock: 22 }],
    ],
  },
  {
    name: 'Corrin Vale', specialty: 'Shirts and tees', ships_from: 'Asheville, North Carolina', handling_days: 1, banner: 'cuffwell/category__oxfords',
    about: 'Shirts, in the cloths we like, in sizes that do not change from one year to the next.',
    shipping_policy: 'Ordered by noon, gone by five.', returns_policy: 'Within sixty days, washed or not.',
    products: [
      ['poplin-shirt', 'Cotton poplin shirt', 148, 'shirts-tees', L('cotton-poplin-shirt__1').concat(C('poplin-shirt__1')), cloth('Cotton', 'Machine wash, warm'), 'White poplin with a collar that stands without a tie.', { stock: 40, ...XS }],
      ['oxford-shirt', 'Oxford shirt', 128, 'shirts-tees', C('classic-oxford__2', 'classic-oxford__1'), cloth('Cotton', 'Machine wash, warm'), 'Basket-weave cotton with a soft roll to the collar.', { stock: 40, ...XS }],
      ['stripe-oxford', 'Striped oxford shirt', 128, 'shirts-tees', C('stripe-oxford__1'), cloth('Cotton', 'Machine wash, warm'), 'The same shirt with a blue stripe woven in.', { stock: 30, ...XS }],
      ['linen-camp-shirt', 'Linen camp shirt', 118, 'shirts-tees', C('linen-camp-shirt__1'), cloth('Linen', 'Machine wash, cold'), 'An open collar, a boxy cut and linen that has already been washed.', { sale: 89, stock: 20, ...XS }],
      ['linen-button-down', 'Linen button-down', 138, 'shirts-tees', C('linen-button-down__1'), cloth('Linen', 'Machine wash, cold'), 'Pale blue linen, long in the sleeve so you can roll it.', { stock: 20, ...XS }],
      ['heavy-crew-tee', 'Heavy crew tee', 58, 'shirts-tees', C('heavyweight-crew-tee__2', 'heavyweight-crew-tee__1'), cloth('Cotton', 'Machine wash, warm'), 'Eight-ounce cotton, so white is actually white. The collar does not go wavy.', { stock: 60, ...XS }],
      ['organic-cotton-tee', 'Organic cotton tee', 48, 'shirts-tees', L('organic-cotton-tee__1'), cloth('Cotton', 'Machine wash, warm'), 'Lighter than the heavy one and cut closer.', { stock: 60, options: ['Color', [['Ecru', 0], ['Black', 0], ['Burgundy', 0]]] }],
      ['slub-tee', 'Slub tee', 52, 'shirts-tees', C('slub-tee__1'), cloth('Cotton', 'Machine wash, cold'), 'Short and wide, in uneven yarn that gives it some life.', { stock: 30, ...XS }],
      ['long-sleeve-tee', 'Long-sleeve tee', 68, 'shirts-tees', C('long-sleeve-tee__1'), cloth('Cotton', 'Machine wash, warm'), 'Gray marl with a cuff that stays pushed up.', { stock: 30, ...XS }],
    ],
  },
  {
    name: 'Lune & Ferrow', specialty: 'Rings and chains', ships_from: 'Providence, Rhode Island', handling_days: 3, banner: 'liseron/post__journal__why-we-only-use-recycled-gold',
    about: 'Gold, all of it recycled, made in the old jewelry district. We buy back anything we have sold for its weight.',
    shipping_policy: 'Sized, polished and sent within three days, insured.', returns_policy: 'Within thirty days, unworn. Engraved pieces are yours.',
    products: [
      ['oval-signet-ring', 'Oval signet ring', 420, 'jewelry', L('oval-signet-ring__2', 'oval-signet-ring__1'), metal('Gold'), 'A smooth oval face, ready for initials or for nothing at all.', { stock: 12, ...RING }],
      ['stacking-bands', 'Three stacking bands', 380, 'jewelry', L('stacking-band-trio__1'), metal('Mixed'), 'One plain, one twisted, one set with small stones. They came to live together.', { stock: 8, ...RING }],
      ['everyday-hoops', 'Everyday hoops', 210, 'jewelry', L('everyday-hoops__1'), metal('Gold'), 'Small, hollow and light. You will forget to take them out.', { stock: 26 }],
      ['herringbone-chain', 'Herringbone chain', 480, 'jewelry', L('herringbone-chain__1'), metal('Gold'), 'A flat, liquid chain that lies against the skin. Sixteen inches.', { stock: 5 }],
    ],
  },
  {
    name: 'Tessaly', specialty: 'Evening bags', ships_from: 'Brooklyn, New York', handling_days: 2, banner: 'liseron/product__pleated-evening-clutch__1',
    about: 'Small bags for late evenings, pleated by hand over a brass frame.',
    shipping_policy: 'Within two days, by messenger in the city.', returns_policy: 'Within fourteen days, unused.',
    products: [
      ['pleated-evening-clutch', 'Pleated evening clutch', 360, 'bags', L('pleated-evening-clutch__1'), cloth('Silk', 'Spot clean'), 'Oyster satin gathered into a frame that closes with a good, loud click. The chain tucks inside.', { stock: 5 }],
    ],
  },
];

export const own = [];

export const pages = [
  ['about-esplanade', 'About Esplanade', null, '<p>Esplanade is a row of small shops that share a front door. Each one designs, makes and sends its own pieces, and you pay for all of them at once.</p><h2>Who sells here</h2><p>People who make things, or who know the people who do. Every shop applies, and we read every application.</p><h2>What we do</h2><p>We look after the search, the bag, the checkout and the payment. The shops do the rest.</p>'],
  ['buying-on-esplanade', 'How buying works', null, '<h2>One bag, several parcels</h2><p>Buy from as many shops as you like in one order. Each shop sends its own part, with its own tracking number.</p><h2>Shipping</h2><p>You choose shipping once, at checkout, and it covers every parcel in the order.</p><h2>Returns</h2><p>Each shop has its own returns policy, shown on its pieces and on its page. Start with the shop, and write to us if you get stuck.</p>'],
];

const to = (path, name, items) => ({ ...(path.startsWith('/categories/') ? { type: 'category', value: path.slice(12) } : { type: 'url', value: path }), name, ...(items ? { items } : {}) });
const column = (name, items) => ({ type: 'heading', name, items });
const shop = [['new-arrivals', 'New'], ['clothing', 'Clothing', departments.filter((d) => d[2] === 'clothing')], ['shoes', 'Shoes'], ['bags', 'Bags'], ['jewelry', 'Jewelry'], ['scarves', 'Scarves']];
export const menus = [
  { id: 'main_menu', name: 'Main menu', items: [...shop.map(([slug, name, parts]) => to(`/categories/${slug}`, name, parts?.map(([s, n]) => to(`/categories/${s}`, n)))), to('/categories/sellers', 'Shops')] },
  { id: 'footer_menu', name: 'Footer menu', items: [
    column('Shop', shop.map(([slug, name]) => to(`/categories/${slug}`, name))),
    column('Help', [to('/pages/buying-on-esplanade', 'How buying works'), to('/pages/contact', 'Contact'), to('/account', 'Your orders')]),
    column('Esplanade', [to('/pages/about-esplanade', 'About'), to('/categories/sellers', 'All shops'), to('/pages/sell', 'Open a shop')]),
  ] },
];
