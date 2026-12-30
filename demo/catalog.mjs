// Esplanade: the marketplace Boardwalk's preview shows. Invented shops and products, nobody real. Photos are the ones made
// for the other theme demos (wave/dev/results/demo/<set>-demo/images), named here as "<set>/<file>"; "local/<file>" is in
// demo/photos.
// Product: [slug, name, price, department, photos, facts, description, extra]
export const store = { name: 'Esplanade' };

const L = (...names) => names.map((n) => `liseron/product__${n}`);
const C = (...names) => names.map((n) => `cuffwell/product__${n}`);
const N = (...names) => names.map((n) => `night-garage/product__${n}`);
// made for this demo: demo/photo-prompts.mjs
const M = (...names) => names.map((n) => `local/${n}`);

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
      ['melton-peacoat', 'Melton peacoat', 760, 'coats-jackets', M('melton-peacoat'), cloth('Wool', 'Brush, air, dry clean once a year'), 'Navy melton, thick enough to stop wind. The collar stands up and buttons under the chin.', { stock: 15, ...XS }],
      ['chesterfield-coat', 'Chesterfield coat', 1080, 'coats-jackets', M('chesterfield-coat'), cloth('Wool', 'Dry clean'), 'The formal one, in charcoal herringbone with a hidden button front. It hangs straight from the shoulder to the knee.', { stock: 10, ...XS }],
      ['herringbone-waistcoat', 'Herringbone waistcoat', 260, 'coats-jackets', M('herringbone-waistcoat'), cloth('Wool', 'Dry clean'), 'Five buttons, two pockets and a wool back, so it looks right with the jacket off.', { stock: 15, ...XS }],
      ['cropped-wool-trousers', 'Cropped wool trousers', 320, 'trousers-denim', M('cropped-wool-trousers'), cloth('Wool', 'Dry clean'), 'Narrow through the leg and finished above the ankle, to show a boot.', { stock: 18, ...NUM }],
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
      ['satin-midi-skirt', 'Silk satin skirt', 340, 'dresses-skirts', M('satin-midi-skirt'), cloth('Silk', 'Hand wash, cold'), 'Cut on the bias in moss green, with a flat waistband and no zip to catch.', { stock: 15, ...XS }],
      ['velvet-wrap-dress', 'Velvet wrap dress', 480, 'dresses-skirts', M('velvet-wrap-dress'), cloth('Velvet', 'Dry clean'), 'Ink velvet that wraps once and ties at the hip. It was made for one party and stayed on the list.', { stock: 10, ...XS }],
      ['silk-evening-shirt', 'Silk evening shirt', 330, 'shirts-tees', M('silk-evening-shirt'), cloth('Silk', 'Hand wash, cold'), 'A plain shirt in heavy ivory crepe de chine. Wear it open over the slip dress, or buttoned to the top.', { stock: 15, ...XS }],
      ['tiered-georgette-gown', 'Tiered georgette gown', 720, 'dresses-skirts', M('tiered-georgette-gown'), cloth('Silk', 'Dry clean'), 'Four tiers of black georgette, each one gathered by hand. It weighs less than a sweater.', { stock: 5, ...XS }],
      ['silk-camisole', 'Silk camisole', 160, 'shirts-tees', M('silk-camisole'), cloth('Silk', 'Hand wash, cold'), 'The top half of the slip dress, in pale rose, for days that need trousers.', { stock: 20, ...XS }],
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
      ['marblehead-loafer', 'Marblehead loafer', 340, 'shoes', M('marblehead-loafer'), cloth('Leather', 'Wipe, then cream'), 'Oxblood calf, stitched at the toe by hand. Snug in the first week, as a loafer should be.', { stock: 15, ...SHOE }],
      ['swampscott-chelsea-boot', 'Swampscott Chelsea boot', 460, 'shoes', M('swampscott-chelsea-boot'), cloth('Suede', 'Brush when dry'), 'Tobacco suede on a thin rubber sole. Pull them on and go.', { stock: 15, ...SHOE }],
      ['essex-tall-boot', 'Essex tall boot', 690, 'shoes', M('essex-tall-boot'), cloth('Leather', 'Wipe, then cream'), 'A riding boot with the buckles taken off. Black calf to just below the knee, with a zip inside.', { stock: 10, ...SHOE }],
      ['annisquam-slingback', 'Annisquam slingback', 360, 'shoes', M('annisquam-slingback'), cloth('Leather', 'Wipe, then cream'), 'A pointed toe and a heel the height of a matchbox. In bone leather.', { stock: 10, ...SHOE }],
      ['salem-derby', 'Salem derby', 380, 'shoes', M('salem-derby'), cloth('Leather', 'Wipe, then cream'), 'Black derby on a welted sole, with waxed laces that stay tied.', { stock: 15, ...SHOE }],
    ],
  },
  {
    name: 'Ottiline', specialty: 'Leather bags', ships_from: 'Hudson, New York', handling_days: 1, banner: 'liseron/category__bags-accessories',
    about: 'A bag shop with one workbench. We cut, stitch and edge every piece here, and sign the inside.',
    shipping_policy: 'Out the next morning, in a cotton bag.', returns_policy: 'Within thirty days, unused. Repairs are free for as long as we are here.',
    products: [
      ['leather-day-tote', 'Leather day tote', 590, 'bags', L('leather-day-tote__1', 'leather-day-tote__2').concat('liseron/category__bags-accessories'), cloth('Leather', 'Cream twice a year'), 'One piece of oxblood leather, folded and stitched at the sides. Fits a laptop and a loaf of bread.', { stock: 7 }],
      ['canvas-market-bag', 'Canvas market bag', 95, 'bags', N('heavy-canvas-tote__1'), cloth('Canvas', 'Machine wash, cold'), 'The bag we carry to the train. Heavy canvas, long handles, nothing printed on it.', { stock: 40 }],
      ['drawstring-bucket-bag', 'Drawstring bucket bag', 420, 'bags', M('drawstring-bucket-bag'), cloth('Leather', 'Cream twice a year'), 'Tan leather on a round base, so it stands up on its own. The cord closes with one pull.', { stock: 9 }],
      ['saddle-crossbody', 'Saddle crossbody', 380, 'bags', M('saddle-crossbody'), cloth('Leather', 'Cream twice a year'), 'A curved flap, a brass stud and a strap long enough for a winter coat.', { stock: 12 }],
      ['weekend-holdall', 'Weekend holdall', 780, 'bags', M('weekend-holdall'), cloth('Leather', 'Cream twice a year'), 'Two nights away, in dark brown bridle leather. It goes under the seat in front.', { stock: 4 }],
      ['half-moon-shoulder-bag', 'Half-moon shoulder bag', 460, 'bags', M('half-moon-shoulder-bag'), cloth('Leather', 'Cream twice a year'), 'Black calf in one long curve that tucks under the arm. One zip, one pocket.', { stock: 8 }],
      ['document-case', 'Document case', 540, 'bags', M('document-case'), cloth('Leather', 'Cream twice a year'), 'Flat, zipped on three sides and big enough for a laptop. For people who gave up on briefcases.', { stock: 6 }],
      ['folded-card-case', 'Folded card case', 85, 'bags', M('folded-card-case'), cloth('Leather', 'Cream twice a year'), 'Cut from what the totes leave over. Six cards and a folded note.', { stock: 45 }],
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
      ['button-pearl-studs', 'Button pearl studs', 140, 'jewelry', M('button-pearl-studs'), metal('Gold', { stone: 'Pearl' }), 'Flat-backed pearls that sit close to the ear. The pair to start with.', { stock: 24 }],
      ['long-pearl-strand', 'Long pearl strand', 860, 'jewelry', M('long-pearl-strand'), metal('Gold', { stone: 'Baroque pearl' }), 'Thirty-six inches of baroque pearls, knotted between each one. Wear it long, or twice around.', { stock: 3 }],
      ['pearl-end-bangle', 'Pearl-end bangle', 330, 'jewelry', M('pearl-end-bangle'), metal('Gold', { stone: 'Pearl' }), 'A thin gold wire, open at the front, with a pearl on each end.', { stock: 9 }],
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
      ['cable-fisherman-sweater', 'Cable fisherman sweater', 320, 'knitwear', M('cable-fisherman-sweater'), cloth('Wool', 'Hand wash, dry flat'), 'Undyed wool with three cables up the front. It takes one person two days.', { stock: 15, ...XS }],
      ['lambswool-vest', 'Lambswool vest', 165, 'knitwear', M('lambswool-vest'), cloth('Lambswool', 'Hand wash, dry flat'), 'A V-neck vest in heather gray, short enough to sit on the waistband.', { stock: 20, ...XS }],
      ['mohair-cardigan', 'Brushed mohair cardigan', 290, 'knitwear', M('mohair-cardigan'), cloth('Mohair', 'Hand wash, dry flat'), 'A cloud with five buttons, in dusty rose. Lighter than it has any right to be.', { stock: 15, ...XS }],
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
      ['selvedge-denim-jacket', 'Selvedge denim jacket', 298, 'coats-jackets', M('selvedge-denim-jacket'), cloth('Denim', 'Cold wash, rarely'), 'The jeans, as a jacket. Two chest pockets, copper buttons and a boxy cut.', { stock: 20, ...XS }],
      ['wide-ecru-jeans', 'Wide ecru jeans', 218, 'trousers-denim', M('wide-ecru-jeans'), cloth('Denim', 'Machine wash, cold'), 'Undyed denim, high at the waist and wide to the floor.', { stock: 20, ...sizes('26', '28', '30', '32', '34') }],
      ['moleskin-work-trouser', 'Moleskin work trouser', 175, 'trousers-denim', M('moleskin-work-trouser'), cloth('Cotton', 'Machine wash, cold'), 'Brushed cotton as dense as felt, in olive. It gets softer and never thinner.', { stock: 20, ...sizes('28', '30', '32', '34', '36') }],
    ],
  },
  {
    name: 'Foulard Vane', specialty: 'Printed silk', ships_from: 'Savannah, Georgia', handling_days: 2, banner: 'liseron/product__silk-twill-square__1',
    about: 'Silk squares, drawn at a kitchen table and printed two towns over. The edges are rolled and sewn by hand, which takes an hour each.',
    shipping_policy: 'Flat in tissue, within two days.', returns_policy: 'Within thirty days, unworn.',
    products: [
      ['silk-twill-square', 'Silk twill square', 145, 'scarves', L('silk-twill-square__1'), cloth('Silk', 'Dry clean'), 'Thirty-five inches of twill, printed with small stars and edged in burgundy.', { stock: 16 }],
      ['fern-silk-square', 'Fern silk square', 155, 'scarves', M('fern-silk-square'), cloth('Silk', 'Dry clean'), 'Ferns from the garden behind the shop, drawn life size on a cream ground.', { stock: 14 }],
      ['ribbon-stripe-neckerchief', 'Ribbon stripe neckerchief', 75, 'scarves', M('ribbon-stripe-neckerchief'), cloth('Silk', 'Dry clean'), 'Small, striped in navy and bone, and just long enough to knot.', { stock: 30 }],
      ['painted-silk-stole', 'Painted silk stole', 210, 'scarves', M('painted-silk-stole'), cloth('Silk', 'Dry clean'), 'Six feet of silk chiffon, brushed with dye while it is wet, so no two are alike.', { stock: 6 }],
      ['ink-wash-square', 'Ink wash square', 165, 'scarves', M('ink-wash-square'), cloth('Silk', 'Dry clean'), 'One wide brushstroke of indigo across a white square. It folds a new way every time.', { stock: 10 }],
      ['paisley-bandana', 'Paisley silk bandana', 85, 'scarves', M('paisley-bandana'), cloth('Silk', 'Dry clean'), 'An old pattern in rust and cream, on silk soft enough to sleep in.', { stock: 26 }],
      ['checkerboard-square', 'Checkerboard square', 155, 'scarves', M('checkerboard-square'), cloth('Silk', 'Dry clean'), 'Hand-drawn checks in black and ivory. None of the lines are straight, and we kept them.', { sale: 116, stock: 12 }],
      ['silk-wool-shawl', 'Silk and wool shawl', 240, 'scarves', M('silk-wool-shawl'), cloth('Silk and wool', 'Dry clean'), 'Large, light and warm, printed with a border of olive branches.', { stock: 9 }],
    ],
  },
  {
    name: 'Ashlar', specialty: 'Silver, cast by hand', ships_from: 'Santa Fe, New Mexico', handling_days: 4, banner: 'liseron/home__story-2',
    about: 'One silversmith, one kiln. Each piece is cast, hammered and finished in the same room, and no two take the hammer the same way.',
    shipping_policy: 'Made to order in four days.', returns_policy: 'Within fourteen days, unworn. Resizing is free once.',
    products: [
      ['hammered-cuff', 'Hammered cuff', 260, 'jewelry', L('hammered-cuff__1'), metal('Silver'), 'A band of silver, hammered until it is stiff enough to keep its shape. Open at the back, to fit any wrist.', { stock: 6 }],
      ['sculpted-ear-cuff', 'Sculpted ear cuff', 120, 'jewelry', L('sculpted-ear-cuff__1'), metal('Silver'), 'Slides on without a piercing. Sold singly, since most people want one.', { stock: 22 }],
      ['forged-band', 'Forged band', 140, 'jewelry', M('forged-band'), metal('Silver'), 'A plain band, hit about sixty times. It stays bright on the high spots and darkens in between.', { stock: 16, ...RING }],
      ['open-link-bracelet', 'Open-link bracelet', 240, 'jewelry', M('open-link-bracelet'), metal('Silver'), 'Every link is bent and closed by hand. Seven inches, with a hook you can close with one hand.', { stock: 7 }],
      ['pebble-studs', 'Pebble studs', 95, 'jewelry', M('pebble-studs'), metal('Silver'), 'Cast from two river stones, so left and right are not quite the same.', { stock: 28 }],
      ['hammered-disc-pendant', 'Hammered disc pendant', 180, 'jewelry', M('hammered-disc-pendant'), metal('Silver'), 'A silver coin with nothing on it, on a dark leather cord. Twenty inches.', { stock: 13 }],
      ['twisted-bangle', 'Twisted bangle', 210, 'jewelry', M('twisted-bangle'), metal('Silver'), 'One square wire, twisted while it is hot. Slides over the hand and stays.', { stock: 11 }],
      ['dome-ring', 'Dome ring', 190, 'jewelry', M('dome-ring'), metal('Silver'), 'Wide, rounded and hollow inside, so it looks heavy and is not.', { stock: 12, ...RING }],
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
      ['curb-bracelet', 'Curb bracelet', 640, 'jewelry', M('curb-bracelet'), metal('Gold'), 'Flat gold links that lie close to the wrist. Seven inches, and we will take one out for you.', { stock: 6 }],
      ['salt-diamond-ring', 'Salt diamond ring', 780, 'jewelry', M('salt-diamond-ring'), metal('Gold', { stone: 'Diamond' }), 'A gray speckled diamond that other jewelers send back. We think it looks like weather.', { stock: 4, ...RING }],
      ['bar-studs', 'Gold bar studs', 150, 'jewelry', M('bar-studs'), metal('Gold'), 'Two short straight lines. The smallest thing we make.', { stock: 30 }],
      ['plain-locket', 'Plain gold locket', 520, 'jewelry', M('plain-locket'), metal('Gold'), 'An oval locket with room for two pictures and no engraving, unless you ask.', { stock: 7 }],
    ],
  },
  {
    name: 'Tessaly', specialty: 'Evening bags', ships_from: 'Brooklyn, New York', handling_days: 2, banner: 'liseron/product__pleated-evening-clutch__1',
    about: 'Small bags for late evenings, pleated by hand over a brass frame.',
    shipping_policy: 'Within two days, by messenger in the city.', returns_policy: 'Within fourteen days, unused.',
    products: [
      ['pleated-evening-clutch', 'Pleated evening clutch', 360, 'bags', L('pleated-evening-clutch__1'), cloth('Silk', 'Spot clean'), 'Oyster satin gathered into a frame that closes with a good, loud click. The chain tucks inside.', { stock: 5 }],
      ['beaded-pouch', 'Beaded pouch', 290, 'bags', M('beaded-pouch'), cloth('Glass beads', 'Spot clean'), 'Four thousand glass beads in ivory, sewn on one at a time over two evenings.', { stock: 4 }],
      ['velvet-box-bag', 'Velvet box bag', 340, 'bags', M('velvet-box-bag'), cloth('Velvet', 'Spot clean'), 'A square little case in bottle green velvet, with a handle on top and a brass clasp.', { stock: 6 }],
      ['satin-knot-bag', 'Satin knot bag', 260, 'bags', M('satin-knot-bag'), cloth('Silk', 'Spot clean'), 'Black satin that closes with its own knot. Slip it over a wrist.', { stock: 9 }],
      ['metal-mesh-purse', 'Metal mesh purse', 420, 'bags', M('metal-mesh-purse'), cloth('Brass', 'Wipe with a dry cloth'), 'Tiny brass rings, linked until they pour like water. Heavier than it looks.', { stock: 3 }],
      ['envelope-clutch', 'Envelope clutch', 240, 'bags', M('envelope-clutch'), cloth('Silk', 'Spot clean'), 'Folded like a letter, in burgundy silk faille, and flat enough to hold with a drink.', { stock: 10 }],
      ['moire-wristlet', 'Moire wristlet', 190, 'bags', M('moire-wristlet'), cloth('Silk', 'Spot clean'), 'Gray moire with the watermark running across it, and a loop for the wrist.', { stock: 12 }],
      ['lacquer-box-clutch', 'Lacquer box clutch', 460, 'bags', M('lacquer-box-clutch'), cloth('Lacquered wood', 'Wipe with a dry cloth'), 'A wooden box, lacquered eleven times in black. It holds a phone, a key and a lipstick.', { sale: 345, stock: 4 }],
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
