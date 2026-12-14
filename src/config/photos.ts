/**
 * Photography registry. Demo images are representative Unsplash photos (see ASSET_CREDITS.md),
 * not pictures of K Bar's own food or dining room.
 *
 * To use the restaurant's own photos: drop the files into src/assets/photos/ with the same
 * names (or add new keys here), then update `alt` and set `credit` to the photographer.
 */
import type { ImageMetadata } from 'astro';

import burgerCutout from '../assets/photos/burger-cutout.png';
import burgerStudio from '../assets/photos/burger-studio.jpg';
import burgerFries from '../assets/photos/burger-fries.jpg';
import burgerBooth from '../assets/photos/burger-booth.jpg';
import friesBasket from '../assets/photos/fries-basket.jpg';
import friesClose from '../assets/photos/fries-close.jpg';
import pancakesSyrup from '../assets/photos/pancakes-syrup.jpg';
import pancakesStack from '../assets/photos/pancakes-stack.jpg';
import breakfastHomeFries from '../assets/photos/breakfast-home-fries.jpg';
import breakfastEggsBacon from '../assets/photos/breakfast-eggs-bacon.jpg';
import chickenTenders from '../assets/photos/chicken-tenders.jpg';
import clubSandwich from '../assets/photos/club-sandwich.jpg';
import crabCakes from '../assets/photos/crab-cakes.jpg';
import fishBasket from '../assets/photos/fish-basket.jpg';
import fishFries from '../assets/photos/fish-fries.jpg';
import cherryPie from '../assets/photos/cherry-pie.jpg';
import berryPie from '../assets/photos/berry-pie.jpg';
import coffeeRedMug from '../assets/photos/coffee-red-mug.jpg';
import coffeeWhiteMug from '../assets/photos/coffee-white-mug.jpg';
import dinerBooth from '../assets/photos/diner-booth.jpg';
import dinerStools from '../assets/photos/diner-stools.jpg';
import dinerNeonBooth from '../assets/photos/diner-neon-booth.jpg';

export type Photo = {
  src: ImageMetadata;
  alt: string;
  credit: string;
  /** CSS object-position for crops, e.g. '50% 40%' */
  focus?: string;
};

const u = (name: string) => `${name} on Unsplash`;

export const photos: Record<string, Photo> = {
  'burger-cutout': { src: burgerCutout, alt: 'Bacon cheeseburger with melted cheese, lettuce, tomato and pickles on a sesame bun', credit: u('David Foodphototasty') },
  'burger-studio': { src: burgerStudio, alt: 'Bacon cheeseburger on a sesame bun', credit: u('David Foodphototasty') },
  'burger-fries': { src: burgerFries, alt: 'Double cheeseburger served with a heap of golden fries', credit: u('Emanuel Ekström'), focus: '50% 40%' },
  'burger-booth': { src: burgerBooth, alt: 'Bacon cheeseburger and fries on a plate at a booth table', credit: u('Aleisha Kalina'), focus: '70% 50%' },
  'fries-basket': { src: friesBasket, alt: 'Golden fries standing tall in a wire basket', credit: u('Mitchell Luo') },
  'fries-close': { src: friesClose, alt: 'Close view of a basket of golden fries', credit: u('lap lap') },
  'pancakes-syrup': { src: pancakesSyrup, alt: 'Syrup pouring over a stack of pancakes with butter', credit: u('Luke Tokaryk') },
  'pancakes-stack': { src: pancakesStack, alt: 'Tall stack of pancakes with syrup drizzling down', credit: u('Leighann Blackwood') },
  'breakfast-home-fries': { src: breakfastHomeFries, alt: 'Breakfast plate of eggs, bacon, home fries and toast', credit: u('Luke Tokaryk') },
  'breakfast-eggs-bacon': { src: breakfastEggsBacon, alt: 'Three sunny-side eggs with bacon, hash browns and toast', credit: u('Snappr') },
  'chicken-tenders': { src: chickenTenders, alt: 'Basket of crispy chicken tenders and fries with dipping sauces', credit: u('Lee Milo') },
  'club-sandwich': { src: clubSandwich, alt: 'Club sandwich quarters and fries in a metal basket', credit: u('Alberto Gasco') },
  'crab-cakes': { src: crabCakes, alt: 'Two golden fried cakes on a plate', credit: u('Carlos Perales'), focus: '50% 72%' },
  'fish-basket': { src: fishBasket, alt: 'Fried fish and fries in a red and white checkered basket', credit: u('Davey Gravy') },
  'fish-fries': { src: fishFries, alt: 'Fried fish fillet with fries on a paper plate', credit: u('Meelan Bawjee') },
  'cherry-pie': { src: cherryPie, alt: 'Slice of cherry pie with a lattice crust', credit: u('Diliara Garifullina') },
  'berry-pie': { src: berryPie, alt: 'Slice of berry pie on a white plate with a fork', credit: u('Oli Bekh') },
  'coffee-red-mug': { src: coffeeRedMug, alt: 'Red coffee mug on a saucer resting on a diner menu', credit: u('T (@tanyabarrow)') },
  'coffee-white-mug': { src: coffeeWhiteMug, alt: 'White diner mug of black coffee on an open menu', credit: u('Leo_Visions') },
  'diner-booth': { src: dinerBooth, alt: 'Classic diner booths and counter with framed pictures', credit: u('Aaron Simpson') },
  'diner-stools': { src: dinerStools, alt: 'Row of chrome diner stools against a red tiled counter', credit: u('T (@tanyabarrow)') },
  'diner-neon-booth': { src: dinerNeonBooth, alt: 'Red diner booth and table in warm light', credit: u('Angel Maldonado') },
};

export type GalleryFilter = 'breakfast' | 'burgers' | 'comfort' | 'desserts';

export const galleryFilters: { id: 'all' | GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'comfort', label: 'Comfort Food' },
  { id: 'desserts', label: 'Desserts' },
];

/** Gallery order and captions. Captions describe the dish, never claim it is K Bar's plate. */
export const gallery: { photo: string; category: GalleryFilter; caption: string }[] = [
  { photo: 'burger-fries', category: 'burgers', caption: 'Cheeseburger & fries' },
  { photo: 'pancakes-syrup', category: 'breakfast', caption: 'Pancakes & syrup' },
  { photo: 'fish-basket', category: 'comfort', caption: 'Fish & fries' },
  { photo: 'breakfast-home-fries', category: 'breakfast', caption: 'Eggs, home fries & toast' },
  { photo: 'cherry-pie', category: 'desserts', caption: 'Pie by the slice' },
  { photo: 'chicken-tenders', category: 'comfort', caption: 'Chicken tenders' },
  { photo: 'burger-booth', category: 'burgers', caption: 'Bacon cheeseburger' },
  { photo: 'club-sandwich', category: 'comfort', caption: 'Club sandwich' },
  { photo: 'coffee-red-mug', category: 'breakfast', caption: 'Morning coffee' },
  { photo: 'fries-basket', category: 'burgers', caption: 'Fresh-cut fries' },
  { photo: 'crab-cakes', category: 'comfort', caption: 'Crab cakes' },
  { photo: 'berry-pie', category: 'desserts', caption: 'Homemade pie' },
  { photo: 'breakfast-eggs-bacon', category: 'breakfast', caption: 'Eggs & bacon' },
  { photo: 'fish-fries', category: 'comfort', caption: 'Fried fish platter' },
];
