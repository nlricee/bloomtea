const palette = (color: string, ...vectors: string[]) => ({ color, vectors })

export const palettes = {
  honey: palette('#f3e4a9', 'db65c21371db7adb.svg', 'd70baf1516f2eba7.svg', 'e067b8ff06bc2fa5.svg'),
  milk: palette('#f5dfca', 'c493dfc5f0b4e072.svg', 'c2379a12fea1ebab.svg', '98bb5db59d3a59bd.svg'),
  ube: palette('#e3c6f6', '544816dd556d291f.svg', 'f4d014ee85ce0aed.svg', '2fa6cea7ce1b8c60.svg'),
  matcha: palette('#b7e4bc', 'e1b80bcd5b26c6a8.svg', '8a17034a4ad16a78.svg', '711de3a9d740162c.svg'),
  yogurt: palette('#bceff0', '3761c91b5d9bb20f.svg', '8cef24a6711ffc43.svg', '2b7e57ad5077383e.svg'),
  latte: palette('#f5d6f1', '89e50ede3736ac23.svg', 'd1034a2e4924adfe.svg', '2885803f89f66ca6.svg'),
  tea: palette('#d9baac', 'f1af9d6c9950ef48.svg', 'f8d9b30ef7b1f006.svg', '5bd91cd33746b530.svg'),
  sweet: palette('#f5c1e3', '961b3c7c6fe4d54c.svg', '088e55b08d98b7ba.svg', '430f4e0fa642454f.svg'),
  savory: palette('#de9494', 'f2cbc6b4586af2a1.svg', '4f0f4ae0fad69d29.svg', '518042ad5adc327c.svg'),
}

type Palette = keyof typeof palettes
export type Photo = [file: string, left: number, top: number, width: number, height: number, flip?: boolean]
export type MenuItem = {
  name: string
  price: string
  palette: Palette
  photos: Photo[]
  recommended?: boolean
  height?: number
  open?: boolean
  base?: MenuItem
  offset?: number
}

export type MenuSection = {
  id: string
  title: string
  description: string
  items: MenuItem[]
  eyebrow?: string
  background?: string
  shift?: number
  roomy?: boolean
}

function photo(file: string, x: number, y: number, width: number, height = width, flip = false): Photo {
  return [`${file}.png`, x, y, width, height, flip]
}

function crop(file: string, left: number, right: number, top: number, ratio: number): Photo {
  const width = (100 - left - right) * 2
  return photo(file, left * 2, top, width, width / ratio)
}

function item(name: string, price: string, palette: Palette, photos: Photo[], options?: Partial<MenuItem>): MenuItem {
  return { name, price: `$${price}`, palette, photos, ...options }
}

function drink(palette: Palette, name: string, price: string, image: Photo, recommended = false, height = 368) {
  return item(name, price, palette, [image], { recommended, height })
}

const strawberryHoney = drink('honey', 'Strawberry Honey Tea', '5.95', crop('ecad623b4ba40d8c', 28.25, 28.75, 12, 273 / 515), true)
const brownSugar = drink('milk', 'Brown Sugar Boba Milk Tea on Cloud', '6.95', crop('a5aa8e206e5a3630', 30.25, 28.75, 13, 251 / 499), true, 369)
const ubeMatcha = drink('ube', 'Ube Matcha', '6.95', crop('534b07f7ecfc4954', 29.92, 28.08, 17, 277 / 524), true, 369)
const ubeMilk = drink('ube', 'Ube Milk Tea', '6.50', photo('dd98da240b139465', 59.17, 13, 86, 163))

export const drinkSections: MenuSection[] = [
  {
    id: 'menu', eyebrow: 'DRINK MENU', title: 'Top 3 Favorites',
    description: 'All three come with our signature chewy tapioca pearls.',
    items: [strawberryHoney, brownSugar, ubeMatcha],
  },
  {
    id: 'milk-tea', title: 'Milk Tea', description: 'Freshly brewed premium tea with organic milk',
    background: '#eab27d, #ededed',
    items: [
      brownSugar,
      drink('milk', 'Bloom Boba Milk Tea', '5.95', crop('6bf602da9795fa15', 30.08, 27.92, 13, 280 / 542), false, 369),
      drink('milk', 'Bloom Milk Tea', '5.50', crop('6d20429d29af61d0', 27.92, 28.08, 9, 291 / 550), false, 369),
      drink('milk', 'Jasmine Milk Tea', '5.50', crop('8e1611470e60284b', 29.25, 29.25, 13, 282 / 552)),
      drink('milk', 'Thai Iced Tea', '5.95', crop('d59ff28f10b25822', 28.08, 28.42, 13, 293 / 552), true, 369),
      drink('milk', 'DanCong Oolong Milk Tea', '6.25', crop('eb841478701ae245', 26.42, 27.08, 12, 337 / 596), true),
      drink('milk', 'Grass Jelly Milk Tea', '5.95', crop('21f615c66a3d9510', 29.92, 28.58, 13, 282 / 550), false, 369),
    ],
  },
  {
    id: 'ube', title: 'Ube', description: 'Fresh cooked ube (purple yam) with popular flavors',
    background: '#e89cf0, #f7eef8',
    items: [
      drink('ube', 'Ube Latte', '6.50', crop('f10948cd772bc247', 30.25, 30.25, 15, 267 / 545), true),
      ubeMilk, ubeMatcha,
    ],
  },
  {
    id: 'matcha', title: 'Matcha', description: 'Ceremonial matcha latte',
    background: '#59bc6d, #fff 99.98%, #f9f9f9 99.99%',
    items: [
      drink('matcha', 'Matcha Latte', '6.50', crop('1b9f0a5cb044e0b9', 28.25, 28.75, 13, 278 / 528)),
      drink('matcha', 'Strawberry Matcha', '6.95', crop('51580b74f98ae1a5', 30.58, 28.92, 13, 261 / 526), true),
      drink('matcha', 'Blueberry Matcha', '6.95', crop('b06c3bd08ae63088', 27.42, 28.08, 10, 293 / 548)),
    ],
  },
  {
    id: 'honey-tea', title: 'Honey Tea', description: 'Soothing honey drinks with well-balanced sweetness',
    background: '#edcc4b, #faf8ed',
    items: [
      strawberryHoney,
      drink('honey', 'Lemon Honey Tea', '5.95', crop('a2cf536f36c73972', 28.58, 28.92, 12, 280 / 538)),
      drink('honey', 'Jasmine Honey Tea on Cloud', '6.25', crop('3ca07a6c43f0ec53', 30.42, 28.58, 12, 264 / 521)),
    ],
  },
  {
    id: 'yogurt', title: 'Yogurt', description: 'Probiotic yogurt blended with organic milk',
    background: '#7edbdd, #fff', shift: 0,
    items: [
      drink('yogurt', 'Blueberry Yogurt', '6.95', photo('0a252bdf54bdb014', 58.5, 11, 82, 162), true),
      drink('yogurt', 'Strawberry Yogurt', '6.95', crop('5deb1d25a85b7199', 29.75, 29.25, 13, 268 / 524), true),
    ],
  },
  {
    id: 'milk-latte', title: 'Milk Latte', description: 'Variety of milk-blended, non-caffeinated drinks',
    background: '#ffb7f5, #f4f4f4', shift: 0.5,
    items: [
      drink('latte', 'Brown Sugar Boba Milk on Cloud', '6.95', photo('a5aa8e206e5a3630', 60.5, 18, 79, 158), true),
      drink('latte', 'Strawberry Coconut Milk', '6.50', photo('bc8253c723a05270', 56.5, 9, 85, 165)),
      drink('latte', 'Mango Coconut Milk', '6.50', photo('55f2b030584f5e28', 62.5, 9, 79, 165), true),
      drink('latte', 'Strawberry Latte', '6.25', photo('1b7fd58afc4ff116', 56.5, 15, 84, 161)),
      drink('latte', 'Blueberry Latte', '6.25', photo('d2f9e537f86c5d9b', 56.5, 8, 86, 169)),
      drink('latte', 'Mango Latte', '6.25', photo('bae86ea9a6a08ea2', 56.5, 7, 85, 169)),
      drink('latte', 'Mango Sago', '6.95', photo('2524c71188387d2f', 60.5, 18, 82, 158), true),
    ],
  },
  {
    id: 'tea', title: 'Tea', description: 'Freshly brewed premium tea with no milk',
    background: '#dca389 25.962%, #e4e4e4', shift: 0.5,
    items: [
      drink('tea', 'Jasmine Tea (Unsweetened)', '4.75', photo('9d90e5c4812ba0dc', 58.5, 5, 87, 169)),
      drink('tea', 'DanCong Oolong Lemon Tea', '6.75', photo('ad87ed0465c2e79f', 56.5, 10, 92, 164)),
      drink('tea', 'DanCong Oolong Tea (Unsweetened)', '5.25', photo('ae3c4c704a7820e6', 54.5, 12, 88, 167)),
      drink('tea', 'Oolong Tea (Unsweetened)', '5.25', photo('ae3c4c704a7820e6', 56.5, 9, 88, 167)),
      drink('tea', 'Mango Passion Fruit Tea', '6.95', photo('9f4ac81e52b8e3ac', 56.5, 13, 86, 161), true),
      drink('tea', 'Strawberry Passion Fruit Tea', '6.95', photo('749961ae546a11f5', 54.5, 19, 88, 161)),
      drink('tea', 'Mixed Berries Passion Fruit Tea', '6.95', photo('ecbaaf41dd74a71c', 57.5, 13, 87, 161)),
      drink('tea', 'Ceylon Black Tea (Unsweetened)', '4.75', photo('0c979f6abec176cc', 59.5, 14, 86, 162)),
    ],
  },
]

const mangoCheesecake = item('Mango Cheesecake', '8.50', 'sweet', [photo('b6cd3cbeb446092e', 9.5, 8, 184)])
const unagiInari = item('Unagi Avocado Inari (2pc)', '6.95', 'savory', [
  photo('b35493d3048e0bd4', -19.5, -22, 180, 180, true),
  photo('b35493d3048e0bd4', 44.5, 28, 180, 180, true),
])
const unagiDon = item('Unagi Don', '15.95', 'savory', [photo('3d9bd79a670abe50', -10.5, -20, 225)], { open: true })

export const foodSections: MenuSection[] = [
  {
    id: 'food-menu', eyebrow: 'FOOD MENU', title: 'Top 3 Favorites',
    description: 'Savory and sweet snacks on the go', roomy: true,
    items: [mangoCheesecake, unagiInari, unagiDon],
  },
  {
    id: 'savory', title: 'Savory', description: 'Light savory snacks',
    background: '#ce6c6c 25.962%, #e4e4e4', shift: 0.5,
    items: [
      item('Kani Salad Inari (2pc)', '6.50', 'savory', [], { open: true }),
      item('Tako Salad Inari (2pc)', '6.75', 'savory', [photo('decbf3fe45951382', -26.5, -25, 183), photo('decbf3fe45951382', 34.5, 17, 183)]),
      unagiInari,
      item('Spicy Curry Fish Trio Combo (9pc)', '5.95', 'savory', [photo('b308b2fabf3b686b', -24.5, -24, 248)]),
      item('Spicy Curry Fish Ball (8pc)', '5.75', 'savory', [photo('9f186888883a21a2', -20.5, -22, 245)], { open: true }),
      item('Spam Musubi (1pc)', '2.75', 'savory', [photo('26930f8802cc5d8b', -60.5, -59, 319)]),
      item('Spam Musubi (2pc)', '4.95', 'savory', [photo('dac6c4b72c22ef43', -7.5, -9, 219)]),
      unagiDon,
    ],
  },
  {
    id: 'sweet', title: 'Sweet', description: 'Perfect desserts for sweet tooths',
    background: '#f590c8, #f7eef8',
    items: [
      mangoCheesecake,
      item('Biscoff Cheesecake', '7.75', 'sweet', [photo('09666c87d190f8b9', -3.5, -8, 208)], { base: ubeMilk, offset: 0.67 }),
      item('Oreo Cheesecake', '7.50', 'sweet', [photo('a8061e2781756c2d', 2.5, 1, 198)], { base: ubeMatcha, offset: 1.33 }),
    ],
  },
]
