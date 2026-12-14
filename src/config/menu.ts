/**
 * The K Bar menu.
 *
 * PRICES
 *   `doordashPrice` is the price shown on K Bar's DoorDash store (checked for this demo).
 *   It is labelled on the site as an online ordering price. In-store prices are not shown
 *   anywhere until the owner confirms them: add `inStorePrice` and set `showInStorePrices`.
 *
 * STATUS
 *   `source: 'doordash'`   the item is on the current DoorDash menu.
 *   `source: 'historical'` the item appears on older menu listings and needs the owner's OK.
 *   `available: false`     hides an item without deleting it.
 *
 * Notes only repeat what older listings said (e.g. "with bacon, ham or sausage").
 * Do not add ingredients, allergens or dietary labels unless the owner verifies them.
 */

export type MenuItem = {
  name: string;
  note?: string;
  doordashPrice?: string;
  inStorePrice?: string;
  source: 'doordash' | 'historical';
  available: boolean;
};

export type MenuCategory = {
  id: string;
  title: string;
  /** Short line under the category heading. */
  blurb: string;
  /** Photo key from src/config/photos.ts shown beside the category, optional. */
  photo?: string;
  /** Small illustration drawn next to the heading. */
  icon: 'cup' | 'burger' | 'fish' | 'basket' | 'bowl' | 'fries' | 'star' | 'pie';
  items: MenuItem[];
};

/** Flip to true once in-store prices are confirmed and filled in. */
export const showInStorePrices = false;

export const priceNotice =
  'Online ordering prices may differ from in-store prices. Check DoorDash for current pricing and availability.';

const h = (name: string, note?: string): MenuItem => ({ name, note, source: 'historical', available: true });
const dd = (name: string, doordashPrice: string, note?: string): MenuItem => ({
  name,
  note,
  doordashPrice,
  source: 'doordash',
  available: true,
});

export const menu: MenuCategory[] = [
  {
    id: 'breakfast',
    title: 'Breakfast',
    blurb: 'Doors open at 8 AM on weekdays and 7 AM on Saturdays. Call to check breakfast hours.',
    photo: 'breakfast-home-fries',
    icon: 'cup',
    items: [
      h('Eggs and Toast'),
      h('Eggs, Home Fries and Toast', 'With bacon, ham or sausage'),
      h('Egg Sandwich', 'With bacon, ham or sausage'),
      h('Buttermilk-Style Pancakes'),
      h('Pecan Pancakes'),
      h('Blueberry Pancakes'),
      h('Pancakes and Eggs'),
      h('French Toast'),
      h('French Toast with Bacon, Ham or Sausage'),
      h('Home Fries'),
      h('Toast and Gravy'),
      h('Biscuits and Sausage Gravy'),
      h('Oatmeal'),
      h('Bacon', 'Side order'),
      h('Sausage', 'Side order'),
      h('Ham', 'Side order'),
    ],
  },
  {
    id: 'burgers-sandwiches',
    title: 'Burgers & Sandwiches',
    blurb: 'Griddle classics, stacked and wrapped to go.',
    photo: 'club-sandwich',
    icon: 'burger',
    items: [
      h('Hamburger'),
      h('Cheeseburger'),
      dd('Bacon Cheeseburger', '$11.85'),
      dd('Club Sandwich', '$12.95', 'Turkey, ham, bacon, cheese, lettuce and tomato on toasted bread'),
      dd('Reuben Sandwich', '$11.60'),
      h('BLT'),
      h('Grilled Cheese'),
      h('Pizza Burger'),
      h('Crab Cake Sandwich'),
      h('Oyster Sandwich'),
      h('Fish Sandwich'),
      h('Ham Sandwich'),
      h('Fried Ham Sandwich'),
      h('Grilled Ham and Cheese'),
      h('Chicken Sub'),
      h('Grilled Chicken Sandwich'),
      h('Chicken Salad Sandwich'),
      h('Hot Dog'),
    ],
  },
  {
    id: 'chicken-seafood',
    title: 'Chicken & Seafood',
    blurb: 'Fried golden, most of it with a pile of fries.',
    photo: 'fish-basket',
    icon: 'fish',
    items: [
      h('Half Chicken'),
      h('Half Chicken with Fries'),
      h('Chicken Tenders'),
      dd('Chicken Tenders with Fries', '$15.85'),
      h('Wing Dings'),
      h('Wing Dings with Fries'),
      h('Fried Oysters'),
      h('Oysters with Fries'),
      dd('Homemade Crab Cake with Fries', '$16.90', 'A Maryland favorite'),
      h('Fish and Fries'),
      h('Fried Clams'),
      h('Fried Shrimp'),
    ],
  },
  {
    id: 'appetizers',
    title: 'Appetizers',
    blurb: 'Something crispy for the table.',
    icon: 'basket',
    items: [
      dd('Fried Pickles', '$7.75'),
      h('Cheese Sticks'),
      h('Onion Rings'),
      h('Fried Mushrooms'),
      h('Fried Zucchini'),
    ],
  },
  {
    id: 'soups-salads',
    title: 'Soups & Salads',
    blurb: 'Ask what soup is on today.',
    icon: 'bowl',
    items: [
      h('House Salad'),
      dd('Chef Salad', '$15.90'),
      h('Chicken Rice Soup'),
      h('Homemade Soup', 'Ask for today’s soup'),
      h('Chili'),
    ],
  },
  {
    id: 'sides',
    title: 'Sides',
    blurb: 'The fries are cut fresh. Order extra.',
    photo: 'fries-basket',
    icon: 'fries',
    items: [
      dd('Fresh-Cut Fries', 'From $3.20', 'Several sizes'),
      h('Home Fries'),
      h('Macaroni Salad'),
      h('Potato Salad'),
      h('Coleslaw'),
    ],
  },
  {
    id: 'kids',
    title: 'Kids',
    blurb: 'For the youngest regulars.',
    icon: 'star',
    items: [h('Chicken Fingers'), h('Grilled Cheese'), h('Hot Dog'), h('Chili Spaghetti')],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    blurb: 'Homemade, by the slice, while it lasts.',
    photo: 'cherry-pie',
    icon: 'pie',
    items: [h('Homemade Pie', 'By the slice'), h('Homemade Cake', 'By the slice')],
  },
];
