export const PRODUCT_CATEGORIES = [
  'Cakes & Customized Cakes',
  'Sweets & Dairy Products',
  'Snacks & Cold Drinks',
  'Chocolates',
  'Birthday Celebration Items',
  'Private Space Booking',
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export interface CatalogProduct {
  id: string;
  name: string;
  price: number;
  description: string;
  category: ProductCategory;
  imageUrl: string | null;
  available: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface PrivateSpaceInfo {
  title: string;
  capacityNote: string;
  pricingNote: string;
  slotsNote: string;
  amenities: string[];
  bookingOpen: boolean;
  updatedAt: number;
  updatedBy: string;
}

export const DEFAULT_PRIVATE_SPACE_INFO: PrivateSpaceInfo = {
  title: 'Private Celebration Lounge',
  capacityNote: 'Comfortable seating for intimate family & birthday gatherings',
  pricingNote: 'Custom cake, snack platters & lounge booking packages available',
  slotsNote: 'Daily celebration slots · Morning, Afternoon & Evening',
  amenities: [
    'Sofa & table seating area',
    'Custom cake & snack counter service',
    'Birthday decor friendly space',
  ],
  bookingOpen: true,
  updatedAt: 1733800000000,
  updatedBy: 'Shri Ganpati Cake Palace',
};

/**
 * Shared catalog items included in the repository and migrated automatically
 * when Neon PostgreSQL (DATABASE_URL) is connected.
 */
export const STARTER_PRODUCTS: CatalogProduct[] = [
  {
    id: 'prod_mini_pizza_75',
    name: 'Mini Pizza',
    price: 75,
    description: 'Small size, great taste — freshly baked cheesy veggie mini pizza.',
    category: 'Snacks & Cold Drinks',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_11.10.48_PM_90f021b3.jpeg',
    available: true,
    createdAt: 1797148992000,
    updatedAt: 1797148992000,
  },
  {
    id: 'prod_big_pizza_150',
    name: 'Big Pizza',
    price: 150,
    description: 'Large size, more happiness — freshly baked loaded cheese veggie pizza.',
    category: 'Snacks & Cold Drinks',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_11.10.48_PM_90f021b3.jpeg',
    available: true,
    createdAt: 1797148991000,
    updatedAt: 1797148991000,
  },
  {
    id: 'prod_hot_dog_60',
    name: 'Hot Dog',
    price: 60,
    description: 'Soft bun with tasty savoury fast-food filling and sauces.',
    category: 'Snacks & Cold Drinks',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_11.10.48_PM_90f021b3.jpeg',
    available: true,
    createdAt: 1797148990000,
    updatedAt: 1797148990000,
  },
  {
    id: 'prod_cheese_roll_70',
    name: 'Cheese Roll',
    price: 70,
    description: 'Crispy roll with cheesy delight — fresh hot counter snack.',
    category: 'Snacks & Cold Drinks',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_11.10.48_PM_90f021b3.jpeg',
    available: true,
    createdAt: 1797148989000,
    updatedAt: 1797148989000,
  },
  {
    id: 'prod_paneer_peties_30',
    name: 'Paneer Patties (Peties)',
    price: 30,
    description: 'Crunchy flaky pastry puff stuffed with spiced paneer filling.',
    category: 'Snacks & Cold Drinks',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_11.10.48_PM_90f021b3.jpeg',
    available: true,
    createdAt: 1797148988000,
    updatedAt: 1797148988000,
  },
  {
    id: 'prod_black_forest_pastry_50',
    name: 'Black Forest Pastry',
    price: 50,
    description: 'Rich chocolate & cream cake pastry topped with cherries and dark chocolate curls.',
    category: 'Cakes & Customized Cakes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_11.10.48_PM_90f021b3.jpeg',
    available: true,
    createdAt: 1797148987000,
    updatedAt: 1797148987000,
  },
  {
    id: 'prod_white_forest_pastry_50',
    name: 'White Forest Pastry',
    price: 50,
    description: 'Light vanilla sponge pastry layered with fresh whipped cream.',
    category: 'Cakes & Customized Cakes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_11.10.48_PM_90f021b3.jpeg',
    available: true,
    createdAt: 1797148986000,
    updatedAt: 1797148986000,
  },
  {
    id: 'prod_choco_chips_pastry_60',
    name: 'Choco Chips Pastry',
    price: 60,
    description: 'Chocolatey delight pastry loaded with rich cocoa cream and choco chips.',
    category: 'Cakes & Customized Cakes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_11.10.48_PM_90f021b3.jpeg',
    available: true,
    createdAt: 1797148985000,
    updatedAt: 1797148985000,
  },
  {
    id: 'prod_cup_cake_50',
    name: 'Cup Cake',
    price: 50,
    description: 'Small cake, big joy — freshly baked soft cupcake with cream swirl.',
    category: 'Cakes & Customized Cakes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_11.10.48_PM_90f021b3.jpeg',
    available: true,
    createdAt: 1797148984000,
    updatedAt: 1797148984000,
  },
  {
    id: 'prod_pineapple_pastry_50',
    name: 'Pineapple Pastry',
    price: 50,
    description: 'Fresh & fruity pineapple-flavoured cream pastry slice.',
    category: 'Cakes & Customized Cakes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_11.10.48_PM_90f021b3.jpeg',
    available: true,
    createdAt: 1797148983000,
    updatedAt: 1797148983000,
  },
  {
    id: 'prod_butterscotch_pastry_50',
    name: 'Butter Scotch Pastry',
    price: 50,
    description: 'Sweet caramel and crunchy butterscotch flavour cream pastry.',
    category: 'Cakes & Customized Cakes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_11.10.48_PM_90f021b3.jpeg',
    available: true,
    createdAt: 1797148982000,
    updatedAt: 1797148982000,
  },
  {
    id: 'prod_red_velvet_pastry_60',
    name: 'Red Velvet Pastry',
    price: 60,
    description: 'Classic red velvet taste with smooth velvety cream frosting.',
    category: 'Cakes & Customized Cakes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_11.10.48_PM_90f021b3.jpeg',
    available: true,
    createdAt: 1797148981000,
    updatedAt: 1797148981000,
  },
  {
    id: 'prod_chocolate_decoration_cake_500',
    name: 'Chocolate Decoration Cake (Per Kg)',
    price: 500,
    description:
      '₹500/kg · Fresh whipped cream & chocolate cake topped with dark chocolate curls, chocolate crumb border, and bright red cherries.',
    category: 'Cakes & Customized Cakes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_10.53.44_PM_92f55857.jpeg',
    available: true,
    createdAt: 1797145798000,
    updatedAt: 1797145798000,
  },
  {
    id: 'prod_white_cream_pastry_40',
    name: 'White Cream Pastry (Per Pc)',
    price: 40,
    description:
      '₹40/pc · Soft layered sponge pastry finished with smooth whipped cream swirls and crunchy pistachio garnish.',
    category: 'Cakes & Customized Cakes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_10.53.43_PM_9d41d21e.jpeg',
    available: true,
    createdAt: 1797145797000,
    updatedAt: 1797145797000,
  },
  {
    id: 'prod_malkist_cheese_biscuits_30',
    name: 'Malkist Cheese Biscuits',
    price: 30,
    description:
      'Crispy cheese-flavoured layered Malkist cracker biscuits pack with sweet-savory glaze.',
    category: 'Snacks & Cold Drinks',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_10.53.42_PM_35b5f663.jpeg',
    available: true,
    createdAt: 1797145796000,
    updatedAt: 1797145796000,
  },
  {
    id: 'prod_amul_cheese_block_130',
    name: 'Amul Cheese Block',
    price: 130,
    description:
      'Creamy Amul processed cheese block ideal for sandwiches, pasta, burgers, and home snacks.',
    category: 'Sweets & Dairy Products',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_11.15.47_PM_fd57d771.jpeg',
    available: true,
    createdAt: 1797145795000,
    updatedAt: 1797146255000,
  },
  {
    id: 'prod_amul_diced_cheese_120',
    name: 'Amul Diced Cheese',
    price: 120,
    description:
      'Amul Mozzarella & Cheddar diced cheese blend, ready for pizzas, garlic bread, and baked dishes.',
    category: 'Sweets & Dairy Products',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_10.53.41_PM__1__aeb94134.jpeg',
    available: true,
    createdAt: 1797145794000,
    updatedAt: 1797145794000,
  },
  {
    id: 'prod_amul_cheese_slices_80',
    name: 'Amul Cheese Slices',
    price: 80,
    description:
      'Individually wrapped Amul processed cheese slices pack for quick burgers, toasts, and wraps.',
    category: 'Sweets & Dairy Products',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_11.15.47_PM__1__da5a1b73.jpeg',
    available: true,
    createdAt: 1797145793000,
    updatedAt: 1797146255000,
  },
  {
    id: 'prod_golden_party_candles_50',
    name: 'Golden Party Candles (Pack)',
    price: 50,
    description:
      'Stylish metallic golden spiral birthday candles pack for celebration cakes.',
    category: 'Birthday Celebration Items',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_10.53.41_PM_c1db3688.jpeg',
    available: true,
    createdAt: 1797145792000,
    updatedAt: 1797145792000,
  },
  {
    id: 'prod_red_party_candles_40',
    name: 'Red Party Candles (Pack)',
    price: 40,
    description:
      'Metallic red spiral birthday candles pack to top off birthday and anniversary cakes.',
    category: 'Birthday Celebration Items',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_10.53.41_PM_c1db3688.jpeg',
    available: true,
    createdAt: 1797145791000,
    updatedAt: 1797145791000,
  },
  {
    id: 'prod_pink_party_candles_40',
    name: 'Pink Party Candles (Pack)',
    price: 40,
    description:
      'Metallic pink spiral birthday candles pack ideal for kids and themed birthday cakes.',
    category: 'Birthday Celebration Items',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_10.53.41_PM_c1db3688.jpeg',
    available: true,
    createdAt: 1797145790000,
    updatedAt: 1797145790000,
  },
  {
    id: 'prod_pringles_sour_cream_169',
    name: 'Pringles Sour Cream & Onion',
    price: 169,
    description:
      'Crunchy stacked potato crisps canister with classic tangy sour cream & onion seasoning.',
    category: 'Snacks & Cold Drinks',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_10.53.40_PM_e2c475e9.jpeg',
    available: true,
    createdAt: 1797145789000,
    updatedAt: 1797145789000,
  },
  {
    id: 'prod_pringles_original_169',
    name: 'Pringles Original',
    price: 169,
    description:
      'Classic lightly salted crispy Pringles potato crisps canister.',
    category: 'Snacks & Cold Drinks',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_10.53.40_PM_e2c475e9.jpeg',
    available: true,
    createdAt: 1797145788000,
    updatedAt: 1797145788000,
  },
  {
    id: 'prod_dibs_achari_attack_50',
    name: 'DIBS Achari Attack',
    price: 50,
    description:
      'Crunchy DIBS potato crisps canister seasoned with bold Indian Achari Attack masala.',
    category: 'Snacks & Cold Drinks',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_10.53.40_PM__1__6e41f88f.jpeg',
    available: true,
    createdAt: 1797145787000,
    updatedAt: 1797145787000,
  },
  {
    id: 'prod_golden_sphere_cake_550',
    name: 'Golden Sphere Drip Cream Cake',
    price: 550,
    description:
      'Textured white-and-blue whipped cream cake accented with a golden glaze drip, metallic gold spheres, glazed chocolate medallions, and gold sugar pearls.',
    category: 'Cakes & Customized Cakes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_10.50.21_PM__2__025f10e6.jpeg',
    available: true,
    createdAt: 1797145485000,
    updatedAt: 1797145485000,
  },
  {
    id: 'prod_chocolate_overload_cake_650',
    name: 'Chocolate Overload Cakesicle Cake',
    price: 650,
    description:
      'Rich chocolate ganache drip cake loaded with a chocolate cakesicle, golden Ferrero truffle, Oreo cookies, chocolate bars, truffle rosettes, and white pearls.',
    category: 'Cakes & Customized Cakes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_10.50.21_PM__1__edd689ae.jpeg',
    available: true,
    createdAt: 1797145412000,
    updatedAt: 1797145412000,
  },
  {
    id: 'prod_teddy_chocochip_cake_350',
    name: 'Cute Teddy Choco-Chip Cake',
    price: 350,
    description:
      'Kids-favorite fresh cream cake topped with glossy red glaze, twin handcrafted cream figurines, colorful chocolate-chip bowls, and vanilla buttercream rosettes.',
    category: 'Cakes & Customized Cakes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_10.50.21_PM_41a24732.jpeg',
    available: true,
    createdAt: 1797145341000,
    updatedAt: 1797145341000,
  },
  {
    id: 'prod_butterfly_blossom_cake_350',
    name: 'Butterfly Blossom Glaze Cake',
    price: 350,
    description:
      'Fresh whipped-cream cake with glossy strawberry-red glaze, a golden butterfly topper, piped yellow-and-white cream blossoms, silver pearls, and blue-and-white cream swirls.',
    category: 'Cakes & Customized Cakes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_10.50.20_PM__1__4a16b394.jpeg',
    available: true,
    createdAt: 1797145256000,
    updatedAt: 1797145256000,
  },
  {
    id: 'prod_pineapple_glaze_cake_350',
    name: 'Pineapple Cream Glaze Cake',
    price: 350,
    description:
      'Fresh whipped-cream cake finished with glossy golden pineapple glaze, marbled chocolate border, cherries, and handcrafted chocolate fans.',
    category: 'Cakes & Customized Cakes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_10.50.20_PM_96170369.jpeg',
    available: true,
    createdAt: 1797145005000,
    updatedAt: 1797145005000,
  },
  {
    id: 'starter_ring_ceremony_cake_01',
    name: 'Two-Tier Happy Ring Ceremony Cake',
    price: 1000,
    description:
      'Two-tier white and blush-pink cream celebration cake decorated with red & pink roses, gold leaf accents, pearl sprinkles, and a golden Happy Ring Ceremony topper.',
    category: 'Cakes & Customized Cakes',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_5.01.58_AM_75acb97e.jpeg',
    available: true,
    createdAt: 1733800000000,
    updatedAt: 1733800000000,
  },
];

const CATEGORY_ALIASES: Record<string, ProductCategory> = {
  'cakes & customized cakes': 'Cakes & Customized Cakes',
  'customized cakes': 'Cakes & Customized Cakes',
  'custom cakes': 'Cakes & Customized Cakes',
  cakes: 'Cakes & Customized Cakes',
  'sweets & dairy products': 'Sweets & Dairy Products',
  'sweets & dairy': 'Sweets & Dairy Products',
  sweets: 'Sweets & Dairy Products',
  mithai: 'Sweets & Dairy Products',
  dairy: 'Sweets & Dairy Products',
  'snacks & cold drinks': 'Snacks & Cold Drinks',
  'snacks & drinks': 'Snacks & Cold Drinks',
  snacks: 'Snacks & Cold Drinks',
  'cold drinks': 'Snacks & Cold Drinks',
  chocolates: 'Chocolates',
  chocolate: 'Chocolates',
  'birthday celebration items': 'Birthday Celebration Items',
  'birthday items': 'Birthday Celebration Items',
  birthday: 'Birthday Celebration Items',
  'private space booking': 'Private Space Booking',
  'private space': 'Private Space Booking',
};

export function isValidProductCategory(value: unknown): value is ProductCategory {
  return (
    typeof value === 'string' &&
    (PRODUCT_CATEGORIES as readonly string[]).includes(value)
  );
}

export function normalizeProductCategory(input: string): ProductCategory {
  const cleaned = input.trim();
  if (isValidProductCategory(cleaned)) {
    return cleaned;
  }
  const alias = CATEGORY_ALIASES[cleaned.toLowerCase()];
  if (alias) {
    return alias;
  }
  throw new Error(
    `Invalid category "${input}". Allowed categories: ${PRODUCT_CATEGORIES.join(', ')}.`
  );
}
