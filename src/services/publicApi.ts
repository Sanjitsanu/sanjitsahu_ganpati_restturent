import { PrivateSpaceInfo, Product } from '../types/catalog';

export interface PublicCatalogResponse {
  products: Product[];
  source: 'neon' | 'starter-fallback';
  databaseConfigured: boolean;
  cloudinaryConfigured: boolean;
}

export async function fetchPublicCatalogApi(): Promise<PublicCatalogResponse> {
  const res = await fetch('/api/products', { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Failed to load product catalog.');
  }
  const data = (await res.json()) as Partial<PublicCatalogResponse>;
  return {
    products: Array.isArray(data.products) ? data.products : [],
    source: data.source === 'neon' ? 'neon' : 'starter-fallback',
    databaseConfigured: Boolean(data.databaseConfigured),
    cloudinaryConfigured: Boolean(data.cloudinaryConfigured),
  };
}

export async function fetchPublicPrivateSpaceApi(): Promise<PrivateSpaceInfo> {
  const res = await fetch('/api/private-space', { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Failed to load private space info.');
  }
  const data = (await res.json()) as { privateSpace: PrivateSpaceInfo };
  return data.privateSpace;
}

export async function submitCustomerOrderApi(payload: {
  type: 'order' | 'private_space';
  customerName: string;
  customerPhone: string;
  note: string;
  items: Array<{
    name: string;
    category: string;
    quantity: number;
    unitPrice: number;
  }>;
  totalAmount: number;
}): Promise<void> {
  await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).catch(() => {});
}
