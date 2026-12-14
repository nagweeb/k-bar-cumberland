/**
 * The K Bar menu.
 *
 * SOURCE
 *   Every `dd()` item is on K Bar's DoorDash store (checked December 2026). DoorDash says those
 *   prices are set directly by the merchant. They are labelled on the site as online ordering
 *   prices. In-store prices stay hidden until the owner confirms them: add `inStorePrice` and
 *   set `showInStorePrices`.
 *
 *   `h()` items are NOT on DoorDash. They come from older K Bar menu listings (breakfast and
 *   desserts are not sold through DoorDash at all). They show no price and are marked
 *   "call to confirm" until the owner checks them. `available: false` hides an item.
 *
 * NOTES
 *   Notes restate what K Bar's own DoorDash listing says (weights, sizes, what comes with it).
 *   Do not add ingredients, allergens or dietary labels unless the owner verifies them.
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
    blurb: 'Breakfast is served in the restaurant and is not on DoorDash. Call ahead to check what is on today.',
    icon: 'cup',
    items: [
      h('Eggs and Toast'),
      h('Eggs, Home Fries and Toast', 'With bacon, ham or sausage'),
      h('Egg Sandwich', 'With bacon, ham or sausage'),
      h('Pancakes'),
      h('Pecan Pancakes'),
      h('Blueberry Pancakes'),
      h('Pancakes and Eggs'),
      h('French Toast'),
      h('French Toast with Bacon, Ham or Sausage'),
      h('Home Fries'),
      h('Toast and Gravy'),
      h('Biscuits and Sausage Gravy'),
      h('Oatmeal'),
      h('Bacon, Sausage or Ham', 'Side order'),
    ],
  },
  {
    id: 'burgers',
    title: 'Burgers',
    blurb: 'Quarter-pound burgers, topped the way you like them.',
    photo: 'bacon-cheeseburger',
    icon: 'burger',
    items: [
      dd('Hamburger', '$8.20', '¼ lb burger with your choice of toppings'),
      dd('Cheeseburger', '$8.60', '¼ lb burger with your choice of toppings'),
      dd('Bacon Cheeseburger', '$11.85', '¼ lb burger with three slices of Kunzler bacon'),
      dd('Bacon Swiss Mushroom Burger', '$11.95', '¼ lb burger with Swiss, fried onion and mushrooms'),
      dd('Pizza Burger', '$8.60', 'Italian-seasoned patty with provolone, pepperoni and marinara on the side'),
    ],
  },
  {
    id: 'sandwiches',
    title: 'Sandwiches & Subs',
    blurb: 'On toast, muffin, wheat, white, rye or a bun. Ask for your bread.',
    photo: 'tuna-melt',
    icon: 'burger',
    items: [
      dd('Club', '$12.95', 'Three layers of toast with turkey, ham, bacon, American and provolone, lettuce, tomato and mayo'),
      dd('Reuben', '$11.60', 'Corned beef, Swiss and sauerkraut on grilled rye'),
      dd('Tuna Melt', '$8.90', 'Tuna salad and melted cheese on toasted bread'),
      dd('Long Tail Fish', '$11.65', 'A customer favorite: 5 oz breaded haddock'),
      dd('Square Fish', '$10.20', '4 oz breaded haddock'),
      dd('Oyster', '$10.00', 'Panko-breaded oysters'),
      dd('Tavern Ham', '$9.45', 'A customer favorite'),
      dd('Grilled Ham and Cheese', '$9.70', 'Tavern ham on a grilled cheese'),
      dd('Grilled Chicken', '$11.65'),
      dd('Breaded Chicken', '$11.65'),
      dd('Homemade Chicken Salad', '$8.15'),
      dd('Homemade Tuna Salad', '$8.15'),
      dd('Homemade Egg Salad', '$8.15'),
      dd('Sloppy Joe', '$8.60'),
      dd('Chili Dog', '$4.55', 'Kunzler hot dog with homemade sauce'),
      dd('Steak Sub', '$12.30'),
      dd('Chicken Sub', '$12.30', 'Grilled or breaded'),
      dd('Ham Hoagie', '$11.65'),
      dd('Turkey Hoagie', '$11.65'),
      h('BLT'),
      h('Crab Cake Sandwich'),
    ],
  },
  {
    id: 'chicken-seafood',
    title: 'Chicken & Seafood',
    blurb: 'Platters come with fresh-cut fries.',
    photo: 'crab-cake-fries',
    icon: 'fish',
    items: [
      dd('Homemade Crab Cake with Fries', '$16.90', '4 oz crab cake, the same family recipe for over 50 years'),
      dd('Two Homemade Crab Cakes with Fries', '$27.50'),
      dd('Long Tail Fish with Fries', '$14.90', 'One 5 oz haddock. Two pieces $21.40'),
      dd('Square Fish with Fries', '$13.30', 'One 4 oz haddock. Two pieces $20.80'),
      dd('Fried Shrimp with Fries', '$14.00', '8 oz breaded shrimp'),
      dd('Fried Oysters with Fries', '$14.95', 'Five panko-breaded oysters'),
      dd('Fried Clams with Fries', '$11.20', '4 oz breaded clams'),
      dd('Fried Chicken with Fries', '$18.45', 'Half a chicken: leg, thigh, breast and wing'),
      dd('Chicken Tenders with Fries', '$15.85'),
      dd('Wing Dings and Fries', '$16.55', 'Six mild wings'),
      dd('Wing Zings and Fries', '$14.65', 'Six spicy wings'),
    ],
  },
  {
    id: 'appetizers',
    title: 'Appetizers',
    blurb: 'Something crispy for the table.',
    photo: 'fried-pickles',
    icon: 'basket',
    items: [
      dd('Fried Pickles', '$7.75'),
      dd('Cheese Sticks', '$8.10'),
      dd('Fried Zucchini', '$7.75'),
      dd('Mushrooms', '$7.75'),
      dd('Cauliflower', '$7.75'),
      dd('Broccoli Bites', '$7.75'),
      dd('Pepper Poppers', '$7.75', 'Cream cheese–stuffed jalapeños'),
      dd('Fried Shrimp', '$10.40'),
      dd('Wing Dings or Wing Zings', '$13.00', 'Mild or spicy'),
    ],
  },
  {
    id: 'soups',
    title: 'Homemade Soups',
    blurb: 'By the cup, bowl, quart or gallon.',
    photo: 'chili-cup',
    icon: 'bowl',
    items: [
      dd('Chili', '$5.85', 'Cup'),
      dd('Potato Soup', '$5.15', 'Cup'),
      dd('Vegetable Soup', '$5.15', 'Cup'),
      dd('Northern Bean Soup', '$5.15', 'Cup'),
      dd('Chicken Rice Soup', '$4.55', 'Cup'),
    ],
  },
  {
    id: 'salads-sides',
    title: 'Salads & Sides',
    blurb: 'The fries are cut fresh. Deli salads come by the pint, quart or gallon too.',
    photo: 'pile-up',
    icon: 'fries',
    items: [
      dd('Pile-Up', '$17.90', 'House salad with ham, chicken or steak, fried onions and provolone, piled on fresh-cut fries'),
      dd('Chef Salad', '$15.90', 'House salad with cheese and egg, plus grilled or fried chicken, ham or steak'),
      dd('House Salad', '$7.75', 'Lettuce, carrots, purple cabbage, tomato, radish and cucumber'),
      dd('Fresh-Cut Fries', 'From $3.20', 'Four sizes'),
      dd('Crinkle Cut Fries', '$4.55'),
      dd('Potato Salad', '$4.90'),
      dd('Macaroni Salad', '$4.55'),
      dd('Coleslaw', '$4.55'),
      dd('Cottage Cheese', '$4.20'),
      dd('Apple Sauce', '$4.20'),
      dd('Brown Gravy', '$1.95'),
    ],
  },
  {
    id: 'kids',
    title: 'Kids',
    blurb: 'Each comes with fries and apple sauce.',
    icon: 'star',
    items: [
      dd('Chicken Tender', '$6.85'),
      dd('Grilled Cheese', '$6.85'),
      dd('Hot Dog', '$6.85'),
      dd('PB & J', '$5.55'),
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    blurb: 'Not sold on DoorDash. Ask at the counter.',
    icon: 'pie',
    items: [h('Homemade Pie', 'By the slice'), h('Homemade Cake', 'By the slice')],
  },
];

/** Dressings and sauces, listed compactly under the menu. DoorDash price per portion. */
export const sauces = {
  price: '$0.35',
  items: ['Ranch', 'Blue Cheese', 'Honey Mustard', 'Italian', 'French', '1000 Island', 'Vinegar & Oil', 'BBQ', 'Buffalo', 'Tartar', 'Cocktail', 'Marinara'],
};
