/**
 * Photography registry. Every photo here shows K Bar's own food or building.
 * Sources are listed in ASSET_CREDITS.md:
 *   - menu photos from K Bar's DoorDash store
 *   - the storefront and the fried pickles from Google Maps contributors
 * Get the owner's OK (and the contributors', for Google Maps photos) before launch.
 */
import type { ImageMetadata } from 'astro';

import storefront from '../assets/photos/storefront.jpg';
import friedPickles from '../assets/photos/fried-pickles.jpg';
import baconSwissMushroom from '../assets/photos/bacon-swiss-mushroom.jpg';
import baconCheeseburger from '../assets/photos/bacon-cheeseburger.jpg';
import hamburger from '../assets/photos/hamburger.jpg';
import crabCakeFries from '../assets/photos/crab-cake-fries.jpg';
import chefSalad from '../assets/photos/chef-salad.jpg';
import houseSalad from '../assets/photos/house-salad.jpg';
import pileUp from '../assets/photos/pile-up.jpg';
import wingDings from '../assets/photos/wing-dings.jpg';
import tunaMelt from '../assets/photos/tuna-melt.jpg';
import chiliCup from '../assets/photos/chili-cup.jpg';
import vegetableSoup from '../assets/photos/vegetable-soup.jpg';
import potatoSoup from '../assets/photos/potato-soup.jpg';
import macSalad from '../assets/photos/mac-salad.jpg';
import potatoSalad from '../assets/photos/potato-salad.jpg';
import appleSauce from '../assets/photos/apple-sauce.jpg';

export type Photo = {
  src: ImageMetadata;
  alt: string;
  credit: string;
  /** CSS object-position for crops, e.g. '50% 40%' */
  focus?: string;
};

const DD = 'K Bar menu photo via DoorDash';

export const photos: Record<string, Photo> = {
  storefront: { src: storefront, alt: 'The K Bar & Lunch storefront on Virginia Avenue, with red K Bar signs in both windows', credit: 'Leigh Oates via Google Maps', focus: '50% 40%' },
  'fried-pickles': { src: friedPickles, alt: 'Fried pickle spears with a cup of dipping sauce, packed in foil to go', credit: 'Customer photo via Google Maps' },
  'bacon-swiss-mushroom': { src: baconSwissMushroom, alt: 'Bacon Swiss mushroom burger on a cream diner plate', credit: DD, focus: '50% 50%' },
  'bacon-cheeseburger': { src: baconCheeseburger, alt: 'Bacon cheeseburger served open with lettuce, tomato and pickles', credit: DD, focus: '55% 50%' },
  hamburger: { src: hamburger, alt: 'Hamburger with lettuce and tomato on a diner plate', credit: DD },
  'crab-cake-fries': { src: crabCakeFries, alt: 'Homemade crab cake on a platter of fresh-cut fries', credit: DD },
  'chef-salad': { src: chefSalad, alt: 'Chef salad topped with chicken, cheese and hard-boiled egg', credit: DD },
  'house-salad': { src: houseSalad, alt: 'House salad with tomato, cucumber, radish, carrot and purple cabbage', credit: DD },
  'pile-up': { src: pileUp, alt: 'The Pile-Up: salad, chicken and provolone piled on fresh-cut fries', credit: DD },
  'wing-dings': { src: wingDings, alt: 'Plate of fried wing dings', credit: DD },
  'tuna-melt': { src: tunaMelt, alt: 'Tuna melt on grilled bread, cut corner to corner', credit: DD },
  'chili-cup': { src: chiliCup, alt: 'Cup of homemade chili with saltine crackers', credit: DD },
  'vegetable-soup': { src: vegetableSoup, alt: 'Cup of homemade vegetable soup with saltine crackers', credit: DD },
  'potato-soup': { src: potatoSoup, alt: 'Cup of creamy potato soup with saltine crackers', credit: DD },
  'mac-salad': { src: macSalad, alt: 'Bowl of macaroni salad', credit: DD },
  'potato-salad': { src: potatoSalad, alt: 'Bowl of potato salad', credit: DD },
  'apple-sauce': { src: appleSauce, alt: 'Bowl of apple sauce', credit: DD },
};

export type GalleryFilter = 'burgers' | 'plates' | 'soups-sides' | 'place';

export const galleryFilters: { id: 'all' | GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'plates', label: 'Plates & Salads' },
  { id: 'soups-sides', label: 'Soups & Sides' },
  { id: 'place', label: 'The Place' },
];

/** Gallery order and captions. */
export const gallery: { photo: string; category: GalleryFilter; caption: string }[] = [
  { photo: 'bacon-swiss-mushroom', category: 'burgers', caption: 'Bacon Swiss mushroom burger' },
  { photo: 'crab-cake-fries', category: 'plates', caption: 'Homemade crab cake & fries' },
  { photo: 'storefront', category: 'place', caption: '1118 Virginia Avenue' },
  { photo: 'chili-cup', category: 'soups-sides', caption: 'Homemade chili' },
  { photo: 'bacon-cheeseburger', category: 'burgers', caption: 'Bacon cheeseburger' },
  { photo: 'pile-up', category: 'plates', caption: 'The Pile-Up' },
  { photo: 'tuna-melt', category: 'plates', caption: 'Tuna melt' },
  { photo: 'vegetable-soup', category: 'soups-sides', caption: 'Vegetable soup' },
  { photo: 'chef-salad', category: 'plates', caption: 'Chef salad' },
  { photo: 'fried-pickles', category: 'plates', caption: 'Fried pickles' },
  { photo: 'hamburger', category: 'burgers', caption: 'Hamburger' },
  { photo: 'wing-dings', category: 'plates', caption: 'Wing dings' },
  { photo: 'potato-soup', category: 'soups-sides', caption: 'Potato soup' },
  { photo: 'house-salad', category: 'plates', caption: 'House salad' },
  { photo: 'mac-salad', category: 'soups-sides', caption: 'Macaroni salad' },
  { photo: 'potato-salad', category: 'soups-sides', caption: 'Potato salad' },
];
