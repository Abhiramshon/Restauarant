import { MenuItem, Review } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Truffle Arancini',
    price: 14,
    description: 'Crispy risotto balls with black truffle and mozzarella.',
    category: 'Starters',
    image: 'https://picsum.photos/seed/arancini/600/400'
  },
  {
    id: '2',
    name: 'Burrata & Heirloom Tomato',
    price: 16,
    description: 'Creamy burrata, basil pesto, and aged balsamic.',
    category: 'Starters',
    image: 'https://picsum.photos/seed/burrata/600/400'
  },
  {
    id: '3',
    name: 'Grilled Ribeye Steak',
    price: 42,
    description: 'Prime ribeye with garlic butter and roasted root vegetables.',
    category: 'Main Course',
    image: 'https://picsum.photos/seed/steak/600/400'
  },
  {
    id: '4',
    name: 'Pan-Seared Salmon',
    price: 34,
    description: 'Atlantic salmon with lemon herb crust and asparagus.',
    category: 'Main Course',
    image: 'https://picsum.photos/seed/salmon/600/400'
  },
  {
    id: '5',
    name: 'Molten Lava Cake',
    price: 12,
    description: 'Warm chocolate cake with a gooey center and vanilla bean gelato.',
    category: 'Desserts',
    image: 'https://picsum.photos/seed/lavacake/600/400'
  },
  {
    id: '6',
    name: 'Classic Tiramisu',
    price: 10,
    description: 'Espresso-soaked ladyfingers with mascarpone cream.',
    category: 'Desserts',
    image: 'https://picsum.photos/seed/tiramisu/600/400'
  },
  {
    id: '7',
    name: 'Signature Old Fashioned',
    price: 15,
    description: 'Bourbon, maple syrup, and orange bitters.',
    category: 'Beverages',
    image: 'https://picsum.photos/seed/cocktail/600/400'
  },
  {
    id: '8',
    name: 'Fresh Mint Lemonade',
    price: 8,
    description: 'Hand-pressed lemons with fresh garden mint.',
    category: 'Beverages',
    image: 'https://picsum.photos/seed/lemonade/600/400'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Sophia Chen',
    rating: 5,
    comment: 'The best steak I have ever had! The atmosphere is simply magical.',
    image: 'https://picsum.photos/seed/user1/100/100'
  },
  {
    id: '2',
    name: 'Marcus Thorne',
    rating: 5,
    comment: 'Exceptional service and the truffle arancini are to die for.',
    image: 'https://picsum.photos/seed/user2/100/100'
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    rating: 4,
    comment: 'Beautiful presentation and very fresh ingredients. Highly recommend.',
    image: 'https://picsum.photos/seed/user3/100/100'
  }
];
