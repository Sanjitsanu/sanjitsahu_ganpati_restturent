import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { getAllImageRecords } from '../services/imageStore';
import {
  STARTER_FALLBACK_PRODUCTS,
  loadCart,
  loadCustomerDetails,
  loadLegacyBrowserProducts,
  loadSettings,
  mergeCatalogProducts,
  saveCart,
  saveCustomerDetails,
} from '../services/localStore';
import {
  fetchPublicCatalogApi,
  fetchPublicPrivateSpaceApi,
} from '../services/publicApi';
import {
  CartItem,
  CustomerDetails,
  PrivateSpaceInfo,
  Product,
  ShopSettings,
} from '../types/catalog';

const DEFAULT_PRIVATE_SPACE_FALLBACK: PrivateSpaceInfo = {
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

interface StoreContextValue {
  products: Product[];
  availableProducts: Product[];
  catalogLoading: boolean;
  refreshCatalog: () => Promise<void>;
  settings: ShopSettings;
  cart: CartItem[];
  customer: CustomerDetails;
  privateSpaceInfo: PrivateSpaceInfo;
  imageUrls: Record<string, string>;
  imagesReady: boolean;
  addToCart: (productId: string, quantity: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  updateCustomer: (details: CustomerDetails) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [products, setProducts] = useState<Product[]>(() =>
    mergeCatalogProducts(STARTER_FALLBACK_PRODUCTS, loadLegacyBrowserProducts())
  );
  const [catalogLoading, setCatalogLoading] = useState<boolean>(true);
  const [settings] = useState<ShopSettings>(() => loadSettings());
  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [customer, setCustomer] = useState<CustomerDetails>(() =>
    loadCustomerDetails()
  );
  const [privateSpaceInfo, setPrivateSpaceInfo] = useState<PrivateSpaceInfo>(
    DEFAULT_PRIVATE_SPACE_FALLBACK
  );
  const [imageUrls, setImageUrls] = useState<Record<string, string>>({});
  const [imagesReady, setImagesReady] = useState<boolean>(false);

  const refreshImageUrls = useCallback(async () => {
    try {
      const records = await getAllImageRecords();
      setImageUrls((prev) => {
        Object.values(prev).forEach((url) => URL.revokeObjectURL(url));
        const next: Record<string, string> = {};
        for (const rec of records) {
          if (rec.blob) {
            next[rec.id] = URL.createObjectURL(rec.blob);
          }
        }
        return next;
      });
    } catch {
      // Ignore IndexedDB unavailability
    } finally {
      setImagesReady(true);
    }
  }, []);

  const refreshCatalog = useCallback(async () => {
    try {
      const result = await fetchPublicCatalogApi();
      const serverProducts = result.products;
      const legacy = loadLegacyBrowserProducts();
      setProducts(mergeCatalogProducts(serverProducts, legacy));
    } catch {
      setProducts(
        mergeCatalogProducts(
          STARTER_FALLBACK_PRODUCTS,
          loadLegacyBrowserProducts()
        )
      );
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshImageUrls();
    void refreshCatalog();
    void fetchPublicPrivateSpaceApi()
      .then((info) => setPrivateSpaceInfo(info))
      .catch(() => {});

    return () => {
      setImageUrls((prev) => {
        Object.values(prev).forEach((url) => URL.revokeObjectURL(url));
        return {};
      });
    };
  }, [refreshImageUrls, refreshCatalog]);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  useEffect(() => {
    saveCustomerDetails(customer);
  }, [customer]);

  useEffect(() => {
    if (catalogLoading) return;
    const validIds = new Set(
      products.filter((p) => p.available).map((p) => p.id)
    );
    setCart((prev) => {
      const filtered = prev.filter((item) => validIds.has(item.productId));
      return filtered.length === prev.length ? prev : filtered;
    });
  }, [products, catalogLoading]);

  const availableProducts = useMemo(
    () => products.filter((p) => p.available),
    [products]
  );

  const addToCart = useCallback((productId: string, quantity: number) => {
    const qty = Math.max(1, Math.floor(quantity));
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { productId, quantity: qty }];
    });
  }, []);

  const updateCartQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        setCart((prev) => prev.filter((i) => i.productId !== productId));
        return;
      }
      setCart((prev) =>
        prev.map((i) =>
          i.productId === productId ? { ...i, quantity: Math.floor(quantity) } : i
        )
      );
    },
    []
  );

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const updateCustomer = useCallback((details: CustomerDetails) => {
    setCustomer(details);
  }, []);

  const value: StoreContextValue = {
    products,
    availableProducts,
    catalogLoading,
    refreshCatalog,
    settings,
    cart,
    customer,
    privateSpaceInfo,
    imageUrls,
    imagesReady,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    updateCustomer,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
