export interface Product {
  id: string;
  name: string;
  subtitle?: string;
  price: number; // Rands
  image: string; // relative path, no leading slash
  panel: string; // card background
  tint: string;  // hero background while this product is in front
  accent: string; // glow colour behind the product
  description: string;
  mixable?: boolean; // slushies: choose a top and bottom flavour
}

export const PRODUCTS: Product[] = [
  {
    id: 'slushie',
    name: 'Slushie',
    price: 10,
    image: 'images/slushie.webp',
    panel: '#CFE6FF',
    tint: '#D6EBFF',
    accent: '#0086F2',
    description: 'Crushed-ice slushie with a dome lid and straw. Pick one flavour for the top and another for the bottom.',
    mixable: true,
  },
  {
    id: 'sweets-cup',
    name: 'Sweets Cup',
    price: 20,
    image: 'images/sweets-cup.webp',
    panel: '#FFE0CC',
    tint: '#FFE3D1',
    accent: '#FB6600',
    description: 'A big cup packed with sour rings, rainbow strips, marshmallows and more.',
  },
  {
    id: 'sweet-skewer',
    name: 'Sweet Skewer',
    price: 10,
    image: 'images/sweet-skewer.webp',
    panel: '#FBD3E0',
    tint: '#FCD9E6',
    accent: '#E50862',
    description: 'Sour rings, gummies and marshmallow stacked high on a stick.',
  },
  {
    id: 'cupcake-cup',
    name: 'Cupcake Cup',
    price: 5,
    image: 'images/cupcake-cup.webp',
    panel: '#FFE9F1',
    tint: '#FDE6EF',
    accent: '#F25C94',
    description: 'A cupcake liner filled with sugary sweets, wrapped and tied with a twist.',
  },
  {
    id: 'ice-pops',
    name: 'Ice Pops',
    subtitle: 'Kasi Ice',
    price: 1,
    image: 'images/ice-pops.webp',
    panel: '#FFF1B8',
    tint: '#FFF0BF',
    accent: '#FAD002',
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
