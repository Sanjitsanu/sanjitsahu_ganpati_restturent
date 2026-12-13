import {
  CartItem,
  CustomerDetails,
  PRODUCT_CATEGORIES,
  Product,
  ProductCategory,
  ShopSettings,
} from '../types/catalog';

const PRODUCTS_KEY = 'sgcp_products_v1';
const SETTINGS_KEY = 'sgcp_settings_v2';
const LEGACY_SETTINGS_KEY = 'sgcp_settings_v1';
const CART_KEY = 'sgcp_cart_v1';
const CUSTOMER_KEY = 'sgcp_customer_v1';
const LEGACY_ADMIN_SESSION_KEY = 'sgcp_admin_unlocked_v1';

export const STARTER_FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'prod_mini_pizza_75',
    name: 'Mini Pizza',
    price: 75,
    description: 'Small size, great taste — freshly baked cheesy veggie mini pizza.',
    category: 'Snacks & Cold Drinks',
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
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
    imageId: null,
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_5.01.58_AM_75acb97e.jpeg',
    available: true,
    createdAt: 1733800000000,
    updatedAt: 1733800000000,
  },
];

export const BUSINESS_INFO = {
  nameHindi: 'श्री गणपति केक पैलेश',
  nameEnglish: 'SHRI GANPATI CAKE PALACE',
  proprietor: 'शुभम कुमार',
  location: 'संगत मोड़, रजौली, बिहार, भारत (Sangat Mod, Rajoli, Bihar, India)',
  mapsQuery: 'SHRI GANPATI CAKE PALACE, Sangat Mod, Rajoli, Bihar, India',
  primaryWhatsApp: '+919631641077',
  secondaryPhone: '+918862840983',
  instagramHandle: '@ganpati_cake',
  instagramUrl: 'https://www.instagram.com/ganpati_cake/',
} as const;

export const DEFAULT_WHATSAPP_NUMBER = BUSINESS_INFO.primaryWhatsApp;

export const DEFAULT_SETTINGS: ShopSettings = {
  shopName: BUSINESS_INFO.nameEnglish,
  shopNameHindi: BUSINESS_INFO.nameHindi,
  proprietor: BUSINESS_INFO.proprietor,
  tagline: 'Freshly Crafted Cakes, Pure Mithai, Chocolates & Private Celebration Lounge',
  whatsappNumber: BUSINESS_INFO.primaryWhatsApp,
  secondaryPhone: BUSINESS_INFO.secondaryPhone,
  address: BUSINESS_INFO.location,
  instagramHandle: BUSINESS_INFO.instagramHandle,
  instagramUrl: BUSINESS_INFO.instagramUrl,
  hours: 'Open Daily · 8:30 AM – 10:00 PM',
};

function isValidCategory(value: unknown): value is ProductCategory {
  return (
    typeof value === 'string' &&
    (PRODUCT_CATEGORIES as readonly string[]).includes(value)
  );
}

export function sanitizeProduct(raw: unknown): Product | null {
  if (!raw || typeof raw !== 'object') return null;
  const item = raw as Record<string, unknown>;
  const id = typeof item.id === 'string' && item.id.trim() ? item.id.trim() : '';
  const name = typeof item.name === 'string' ? item.name.trim() : '';
  const priceNum = Number(item.price);
  if (!id || !name || !Number.isFinite(priceNum) || priceNum < 0) return null;

  return {
    id,
    name,
    price: Math.round(priceNum * 100) / 100,
    description: typeof item.description === 'string' ? item.description.trim() : '',
    category: isValidCategory(item.category) ? item.category : 'Cakes & Customized Cakes',
    imageId: typeof item.imageId === 'string' && item.imageId.trim() ? item.imageId : null,
    imageUrl: typeof item.imageUrl === 'string' && item.imageUrl.trim() ? item.imageUrl.trim() : null,
    available: typeof item.available === 'boolean' ? item.available : true,
    createdAt: typeof item.createdAt === 'number' ? item.createdAt : Date.now(),
    updatedAt: typeof item.updatedAt === 'number' ? item.updatedAt : Date.now(),
  };
}

export function loadLegacyBrowserProducts(): Product[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(sanitizeProduct).filter((p): p is Product => p !== null);
  } catch {
    return [];
  }
}

export function mergeCatalogProducts(
  primary: Product[],
  secondary: Product[]
): Product[] {
  const byId = new Map<string, Product>();
  for (const p of secondary) {
    byId.set(p.id, p);
  }
  for (const p of primary) {
    byId.set(p.id, p);
  }
  return Array.from(byId.values()).sort((a, b) => b.createdAt - a.createdAt);
}

export function loadSettings(): ShopSettings {
  try {
    sessionStorage.removeItem(LEGACY_ADMIN_SESSION_KEY);
    localStorage.removeItem(LEGACY_SETTINGS_KEY);

    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<ShopSettings>;
    return {
      shopName: BUSINESS_INFO.nameEnglish,
      shopNameHindi: BUSINESS_INFO.nameHindi,
      proprietor: BUSINESS_INFO.proprietor,
      tagline: parsed.tagline?.trim() || DEFAULT_SETTINGS.tagline,
      whatsappNumber: BUSINESS_INFO.primaryWhatsApp,
      secondaryPhone: BUSINESS_INFO.secondaryPhone,
      address: BUSINESS_INFO.location,
      instagramHandle: BUSINESS_INFO.instagramHandle,
      instagramUrl: BUSINESS_INFO.instagramUrl,
      hours: parsed.hours?.trim() || DEFAULT_SETTINGS.hours,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item.productId === 'string' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadCustomerDetails(): CustomerDetails {
  try {
    const raw = localStorage.getItem(CUSTOMER_KEY);
    if (!raw) return { name: '', phone: '', note: '' };
    const parsed = JSON.parse(raw) as Partial<CustomerDetails>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      phone: typeof parsed.phone === 'string' ? parsed.phone : '',
      note: typeof parsed.note === 'string' ? parsed.note : '',
    };
  } catch {
    return { name: '', phone: '', note: '' };
  }
}

export function saveCustomerDetails(details: CustomerDetails): void {
  try {
    localStorage.setItem(CUSTOMER_KEY, JSON.stringify(details));
  } catch {
    // Ignore storage quota errors
  }
}
