// crop: how the photo sits in a card, taken from the Figma frame (% of the card)
const box = { protein: '13g', carbs: '4g', sugar: '0g' }
export const CATEGORIES = [
  { id: 'granola', label: 'Granola' },
  { id: 'treats', label: 'Treats' },
  { id: 'cereals', label: 'Cereals' },
  { id: 'pastries', label: 'Pastries' },
  { id: 'oatmeals', label: 'Oatmeals' },
]
const c = (slug, name, crop, blurb, taste, extra = {}) => ({ slug, name, cat: 'cereals', img: slug, crop, blurb, taste, facts: box, ...extra })
const g = (slug, name, cat, blurb, taste) => ({ slug, name, cat, img: slug, blurb, taste })

export const PRODUCTS = [
  c('fruity', 'Fruity', [-17.65, -12.1, 135.7], 'Bright, colourful loops with the fruit-bowl flavor you remember from Saturday mornings.', ['Fruity', 'Bright', 'Crunchy'], { best: true }),
  c('cinnamon', 'Cinnamon', [-11.06, -3.7, 118.5], 'Warm cinnamon loops with a toasty crunch, from the first spoon to the last sip of milk.', ['Warm', 'Toasty', 'Spiced'], { note: 'Cinnamon Crunch' }),
  c('frosted', 'Frosted', [-14, -10.3, 127.4], 'Simple, sweet and frosty. The classic glazed loop, without the usual pile of sugar.', ['Sweet', 'Smooth', 'Classic'], { best: true }),
  c('peanut-butter', 'Peanut Butter', [-16.06, -8.6, 126.7], 'Roasty peanut butter in every loop. Rich enough for dessert, made for breakfast.', ['Nutty', 'Rich', 'Roasted'], { best: true, warn: 'Contains peanuts.' }),
  c('cocoa', 'Cocoa', [-15.6, -8.1, 126.4], 'Deep chocolatey loops that turn your milk into chocolate milk.', ['Chocolatey', 'Deep', 'Cozy'], { best: true }),
  c('marshmallow-treats', 'Marshmallow Treats', [-14.7, -3.2, 123.5], 'Soft marshmallow sweetness and crunchy pastel loops, sharing one cloud-like bowl.', ['Fluffy', 'Sweet', 'Playful']),
  g('granola-apple-cinnamon', 'Apple Cinnamon', 'granola', 'Crunchy clusters with orchard apple and a warm pinch of cinnamon.', ['Orchard apple', 'Warm', 'Clustered']),
  g('granola-blueberry-vanilla-almond', 'Blueberry Vanilla Almond', 'granola', 'Blueberry, mellow vanilla and almond, baked into big crunchy clusters.', ['Berry', 'Mellow', 'Nutty']),
  g('granola-mixed-berry', 'Mixed Berry', 'granola', 'A whole berry patch in a crunchy cluster. Best friends with yogurt.', ['Tangy', 'Juicy', 'Clustered']),
  g('treats-marshmallow', 'Marshmallow', 'treats', 'The chewy, crispy marshmallow bar, ready for your bag, desk or back seat.', ['Chewy', 'Crispy', 'Sweet']),
  g('treats-cookies-and-cream', 'Cookies & Cream', 'treats', 'Dark cookie crunch and sweet cream, pressed into one crispy bar.', ['Creamy', 'Dark cookie', 'Crispy']),
  g('treats-choco-chip-cookie-dough', 'Choco Chip Cookie Dough', 'treats', 'Cookie dough flavor with little pockets of chocolate. No oven needed.', ['Doughy', 'Chocolatey', 'Chewy']),
  g('pastries-smores', "S'mores", 'pastries', 'Chocolate, marshmallow and toasted cracker, folded into a toaster pastry.', ['Toasted', 'Gooey', 'Campfire']),
  g('pastries-frosted-strawberry', 'Frosted Strawberry', 'pastries', 'Strawberry filling, pink frosting and a flaky crust. Warm it up or eat it cold.', ['Jammy', 'Frosted', 'Flaky']),
  g('oatmeals-maple-brown-sugar', 'Maple Brown Sugar', 'oatmeals', 'A slow-morning bowl with cozy maple and brown sugar flavor.', ['Maple', 'Caramel', 'Cozy']),
  g('oatmeals-apple-cinnamon', 'Apple Cinnamon', 'oatmeals', 'Soft oats with baked apple and cinnamon. Like pie, but on a Tuesday.', ['Baked apple', 'Spiced', 'Soft']),
]
export const PACKS = [
  { slug: 'variety-pack', name: 'Variety Pack', kind: 'pack', boxes: 4, save: 'Save 20%', img: 'variety-pack', crop: [-56, -4.06, 206.8], blurb: 'Four boxes, four favourites. The easy way to meet the family.', inside: ['fruity', 'frosted', 'cocoa', 'peanut-butter'] },
  { slug: 'mega-variety-pack', name: 'Mega Variety Pack', kind: 'pack', boxes: 6, save: 'Save 26%', img: 'mega-variety-pack', crop: [-56.7, -2.5, 198.5], blurb: 'All six cereals in one tray. Nobody has to share their favourite.', inside: ['fruity', 'cocoa', 'cinnamon', 'frosted', 'peanut-butter', 'marshmallow-treats'] },
]
// Every review is placeholder copy for the design, and the page labels it that way
export const REVIEWS = [
  { img: 'peanut-cut', slug: 'peanut-butter', text: 'TASTES LIKE SOMEONE Added AN Peanuts STRAIGHT INTO THE Box. So Crunchy Best For Breakfast.', who: 'A. K.', flavor: 'Orange', spot: '#C8731F' },
  { img: 'fruity-cut', slug: 'fruity', text: 'Saturday Morning Cartoons IN A BOWL. The Milk At The End IS THE BEST PART.', who: 'M. R.', flavor: 'Fruity', spot: '#B79AE0' },
  { img: 'cocoa-cut', slug: 'cocoa', text: 'MY MILK TURNED INTO Chocolate Milk. I HAVE No Further Questions.', who: 'S. T.', flavor: 'Cocoa', spot: '#A98467' },
  { img: 'frosted-cut', slug: 'frosted', text: 'SIMPLE, SWEET AND Really Crunchy. The Box Was Empty BY WEDNESDAY.', who: 'J. L.', flavor: 'Frosted', spot: '#7FC4E8' },
]
export const catLabel = id => CATEGORIES.find(x => x.id === id)?.label ?? ''
export const findProduct = s => PRODUCTS.find(p => p.slug === s)
export const findPack = s => PACKS.find(p => p.slug === s)
export const fullName = p => p.kind === 'pack' || p.cat === 'cereals' ? p.name : `${p.name} ${catLabel(p.cat)}`
export const pathOf = p => p.kind === 'pack' ? `/packs/${p.slug}` : `/flavors/${p.slug}`
