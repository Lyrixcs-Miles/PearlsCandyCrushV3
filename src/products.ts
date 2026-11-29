export interface Product {
  id: string;
  name: string;
  subtitle?: string;
  price: number; // Rands
  image: string; // relative path, no leading slash
  panel: string; // card background
  tint: string;  // hero background while this product is in front
  accent: string; // glow colour behind the product
  bold: string;   // shop carousel background (white text sits on it)
  word: string;   // giant word behind the product in the shop
  description: string;
  mixable?: boolean; // slushies: choose a top and bottom flavour
  inside: string[]; // quick highlights shown as chips on the product page
  pair: string;     // id of the treat suggested as a combo
}

export const PRODUCTS: Product[] = [
  {
    id: 'slushie',
    inside: ['Crushed ice', 'Dome lid & straw', 'Two flavours, your pick'],
    pair: 'sweets-cup',
    name: 'Slushie',
    price: 10,
    image: 'images/slushie.webp',
    panel: '#CFE6FF',
    tint: '#D6EBFF',
    accent: '#0086F2',
    bold: '#1E6FD9',
    word: 'Slushies',
    description: 'Crushed-ice slushie with a dome lid and straw. Pick one flavour for the top and another for the bottom.',
    mixable: true,
  },
  {
    id: 'sweets-cup',
    inside: ['Sour rings', 'Rainbow strips', 'Marshmallows', 'And more'],
    pair: 'sweet-skewer',
    name: 'Sweets Cup',
    price: 20,
    image: 'images/sweets-cup.webp',
    panel: '#FFE0CC',
    tint: '#FFE3D1',
    accent: '#FB6600',
    bold: '#8E0F3D',
    word: 'Sweets',
    description: 'A big cup packed with sour rings, rainbow strips, marshmallows and more.',
  },
  {
    id: 'sweet-skewer',
    inside: ['Sour rings', 'Gummies', 'Marshmallow'],
    pair: 'ice-pops',
    name: 'Sweet Skewer',
    price: 10,
    image: 'images/sweet-skewer.webp',
    panel: '#FBD3E0',
    tint: '#FCD9E6',
    accent: '#E50862',
    bold: '#D10758',
    word: 'Skewers',
    description: 'Sour rings, gummies and marshmallow stacked high on a stick.',
  },
  {
    id: 'cupcake-cup',
    inside: ['Sugary sweets', 'Cupcake liner', 'Wrapped & tied'],
    pair: 'sweet-skewer',
    name: 'Cupcake Cup',
    price: 5,
    image: 'images/cupcake-cup.webp',
    panel: '#FFE9F1',
    tint: '#FDE6EF',
    accent: '#F25C94',
    bold: '#13857D',
    word: 'Cupcakes',
    description: 'A cupcake liner filled with sugary sweets, wrapped and tied with a twist.',
  },
  {
    id: 'ice-pops',
    inside: ['Kasi classic', 'Lots of colours', 'Ice cold'],
    pair: 'cupcake-cup',
    name: 'Ice Pops',
    subtitle: 'Kasi Ice',
    price: 1,
    image: 'images/ice-pops.webp',
    panel: '#FFF1B8',
    tint: '#FFF0BF',
    accent: '#FAD002',
    bold: '#C95F00',
    word: 'Ice Pops',
    description: 'The classic kasi ice in a bag. Grab a few colours.',
  },
];

export const FLAVOURS = [
  { name: 'Raspberry', colour: '#E50862' },
  { name: 'Orange', colour: '#FB6600' },
  { name: 'Pineapple', colour: '#FAD002' },
  { name: 'Blueberry', colour: '#0086F2' },
  { name: 'Cream Soda', colour: '#52C5FB' },
];

export const rand = (amount: number) => `R${amount}`;
