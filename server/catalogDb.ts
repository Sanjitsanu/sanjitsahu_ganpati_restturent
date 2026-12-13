import { neon, type NeonQueryFunction } from '@neondatabase/serverless';
import { v2 as cloudinary } from 'cloudinary';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_PRIVATE_SPACE_INFO,
  STARTER_PRODUCTS,
  isValidProductCategory,
  normalizeProductCategory,
  type CatalogProduct,
  type PrivateSpaceInfo,
  type ProductCategory,
} from './starterCatalog.ts';

export interface CatalogInfraStatus {
  neonConfigured: boolean;
  neonEnvVar: string | null;
  cloudinaryConfigured: boolean;
  missingNeonVars: string[];
  missingCloudinaryVars: string[];
}

export interface PublicCatalogResult {
  products: CatalogProduct[];
  source: 'neon' | 'starter-fallback';
  databaseConfigured: boolean;
  cloudinaryConfigured: boolean;
}

export interface ProductCreateInput {
  id?: string;
  name: string;
  price: number;
  description?: string;
  category: string;
  available?: boolean;
  imageFilePath?: string;
  imageUrl?: string | null;
}

export interface ProductUpdatePatch {
  name?: string;
  price?: number;
  description?: string;
  category?: string;
  available?: boolean;
  imageFilePath?: string;
  imageUrl?: string | null;
}

export interface OrderLineItem {
  name: string;
  category: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface NewCustomerOrder {
  type: 'order' | 'private_space';
  customerName: string;
  customerPhone: string;
  note: string;
  items: OrderLineItem[];
  totalAmount: number;
}

function cleanEnvValue(value: string | undefined): string {
  const trimmed = (value ?? '').trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function getNeonConnectionInfo(): { url: string | null; envName: string | null } {
  for (const key of ['DATABASE_URL', 'POSTGRES_URL', 'NEON_DATABASE_URL']) {
    const val = cleanEnvValue(process.env[key]);
    if (val) {
      return { url: val, envName: key };
    }
  }
  return { url: null, envName: null };
}

function getCloudinaryCredentials(): {
  configured: boolean;
  cloudName: string;
  apiKey: string;
  apiSecret: string;
  cloudinaryUrl: string;
  missing: string[];
} {
  const cloudinaryUrl = cleanEnvValue(process.env.CLOUDINARY_URL);
  const cloudName = cleanEnvValue(process.env.CLOUDINARY_CLOUD_NAME);
  const apiKey = cleanEnvValue(process.env.CLOUDINARY_API_KEY);
  const apiSecret = cleanEnvValue(process.env.CLOUDINARY_API_SECRET);

  if (cloudinaryUrl && cloudinaryUrl.startsWith('cloudinary://')) {
    return {
      configured: true,
      cloudName,
      apiKey,
      apiSecret,
      cloudinaryUrl,
      missing: [],
    };
  }

  const missing: string[] = [];
  if (!cloudName) missing.push('CLOUDINARY_CLOUD_NAME');
  if (!apiKey) missing.push('CLOUDINARY_API_KEY');
  if (!apiSecret) missing.push('CLOUDINARY_API_SECRET');

  return {
    configured: missing.length === 0,
    cloudName,
    apiKey,
    apiSecret,
    cloudinaryUrl: '',
    missing,
  };
}

export function getCatalogInfraStatus(): CatalogInfraStatus {
  const neonInfo = getNeonConnectionInfo();
  const cloudInfo = getCloudinaryCredentials();

  return {
    neonConfigured: Boolean(neonInfo.url),
    neonEnvVar: neonInfo.envName,
    cloudinaryConfigured: cloudInfo.configured,
    missingNeonVars: neonInfo.url ? [] : ['DATABASE_URL'],
    missingCloudinaryVars: cloudInfo.configured ? [] : cloudInfo.missing,
  };
}

function createNeonClient(): NeonQueryFunction<false, false> {
  const { url } = getNeonConnectionInfo();
  if (!url) {
    throw new Error(
      'Neon PostgreSQL is not configured. Missing server environment variable: DATABASE_URL (or POSTGRES_URL / NEON_DATABASE_URL).'
    );
  }
  return neon(url);
}

let migrationPromise: Promise<void> | null = null;
let migrationDone = false;

export async function ensureCatalogSchemaAndMigrate(): Promise<void> {
  if (migrationDone) return;
  if (migrationPromise) return migrationPromise;

  migrationPromise = (async () => {
    const sql = createNeonClient();

    await sql`
      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        price NUMERIC(12, 2) NOT NULL CHECK (price >= 0),
        description TEXT NOT NULL DEFAULT '',
        category TEXT NOT NULL,
        image_url TEXT,
        cloudinary_public_id TEXT,
        available BOOLEAN NOT NULL DEFAULT TRUE,
        created_at BIGINT NOT NULL,
        updated_at BIGINT NOT NULL
      )
    `;

    await sql`
      CREATE INDEX IF NOT EXISTS idx_products_available_created
      ON products (available, created_at DESC)
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS catalog_meta (
        meta_key TEXT PRIMARY KEY,
        meta_value TEXT NOT NULL,
        updated_at BIGINT NOT NULL
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS private_space_settings (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        capacity_note TEXT NOT NULL,
        pricing_note TEXT NOT NULL,
        slots_note TEXT NOT NULL,
        amenities_json TEXT NOT NULL,
        booking_open BOOLEAN NOT NULL DEFAULT TRUE,
        updated_at BIGINT NOT NULL,
        updated_by TEXT NOT NULL
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        order_type TEXT NOT NULL,
        customer_name TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        note TEXT NOT NULL DEFAULT '',
        items_json TEXT NOT NULL DEFAULT '[]',
        total_amount NUMERIC(12, 2) NOT NULL DEFAULT 0,
        created_at BIGINT NOT NULL
      )
    `;

    const existingMigration = await sql`
      SELECT meta_value FROM catalog_meta WHERE meta_key = 'starter_migrated_v1'
    `;

    if (existingMigration.length === 0) {
      for (const product of STARTER_PRODUCTS) {
        await sql`
          INSERT INTO products (
            id, name, price, description, category, image_url, cloudinary_public_id,
            available, created_at, updated_at
          )
          VALUES (
            ${product.id},
            ${product.name},
            ${product.price},
            ${product.description},
            ${product.category},
            ${product.imageUrl},
            ${null},
            ${product.available},
            ${product.createdAt},
            ${product.updatedAt}
          )
          ON CONFLICT (id) DO NOTHING
        `;
      }

      await sql`
        INSERT INTO catalog_meta (meta_key, meta_value, updated_at)
        VALUES ('starter_migrated_v1', 'done', ${Date.now()})
        ON CONFLICT (meta_key) DO NOTHING
      `;
    }

    migrationDone = true;
  })().catch((err) => {
    migrationPromise = null;
    throw err;
  });

  return migrationPromise;
}

function mapProductRow(row: Record<string, unknown>): CatalogProduct {
  const category = isValidProductCategory(row.category)
    ? row.category
    : 'Cakes & Customized Cakes';

  return {
    id: String(row.id),
    name: String(row.name),
    price: Math.round(Number(row.price) * 100) / 100,
    description: typeof row.description === 'string' ? row.description : '',
    category,
    imageUrl: typeof row.image_url === 'string' && row.image_url.trim() ? row.image_url.trim() : null,
    available: Boolean(row.available),
    createdAt: Number(row.created_at) || Date.now(),
    updatedAt: Number(row.updated_at) || Date.now(),
  };
}

export async function getPublicCatalog(): Promise<PublicCatalogResult> {
  const status = getCatalogInfraStatus();

  if (!status.neonConfigured) {
    return {
      products: STARTER_PRODUCTS.filter((p) => p.available),
      source: 'starter-fallback',
      databaseConfigured: false,
      cloudinaryConfigured: status.cloudinaryConfigured,
    };
  }

  await ensureCatalogSchemaAndMigrate();
  const sql = createNeonClient();

  const rows = await sql`
    SELECT id, name, price, description, category, image_url, available, created_at, updated_at
    FROM products
    WHERE available = TRUE
    ORDER BY created_at DESC
  `;

  return {
    products: (rows as Record<string, unknown>[]).map(mapProductRow),
    source: 'neon',
    databaseConfigured: true,
    cloudinaryConfigured: status.cloudinaryConfigured,
  };
}

export async function listAllCatalogProducts(): Promise<CatalogProduct[]> {
  await ensureCatalogSchemaAndMigrate();
  const sql = createNeonClient();

  const rows = await sql`
    SELECT id, name, price, description, category, image_url, available, created_at, updated_at
    FROM products
    ORDER BY created_at DESC
  `;

  return (rows as Record<string, unknown>[]).map(mapProductRow);
}

function configureCloudinarySdk(): void {
  const creds = getCloudinaryCredentials();
  if (!creds.configured) {
    throw new Error(
      `Cloudinary is not configured. Missing server environment variables: ${creds.missing.join(', ')} (or CLOUDINARY_URL).`
    );
  }

  if (creds.cloudinaryUrl) {
    const parsed = new URL(creds.cloudinaryUrl);
    cloudinary.config({
      cloud_name: parsed.hostname,
      api_key: decodeURIComponent(parsed.username),
      api_secret: decodeURIComponent(parsed.password),
      secure: true,
    });
  } else {
    cloudinary.config({
      cloud_name: creds.cloudName,
      api_key: creds.apiKey,
      api_secret: creds.apiSecret,
      secure: true,
    });
  }
}

export async function uploadImageToCloudinary(
  imageFilePath: string,
  publicIdHint?: string
): Promise<{ imageUrl: string; publicId: string }> {
  configureCloudinarySdk();

  const workspaceRoot = path.resolve(process.cwd());
  const normalizedInput = imageFilePath.startsWith('/assets/')
    ? path.join('public', imageFilePath.slice(1))
    : imageFilePath;
  const resolved = path.resolve(workspaceRoot, normalizedInput);

  if (
    resolved !== workspaceRoot &&
    !resolved.startsWith(`${workspaceRoot}${path.sep}`)
  ) {
    throw new Error('Image path must reside inside the project workspace.');
  }

  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
    throw new Error(`Image file not found: ${imageFilePath}`);
  }

  const result = await cloudinary.uploader.upload(resolved, {
    folder: 'shri-ganpati-cake-palace/products',
    public_id: publicIdHint
      ? publicIdHint.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 80)
      : undefined,
    resource_type: 'image',
    overwrite: true,
  });

  if (!result.secure_url) {
    throw new Error('Cloudinary upload succeeded without a secure_url.');
  }

  return {
    imageUrl: result.secure_url,
    publicId: result.public_id,
  };
}

function sanitizeImageUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/assets/') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  throw new Error('imageUrl must start with https:// or /assets/.');
}

function slugifyId(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 42);
  const rand = crypto.randomBytes(4).toString('hex');
  return `prod_${base || 'item'}_${rand}`;
}

export async function addCatalogProduct(
  input: ProductCreateInput
): Promise<CatalogProduct> {
  await ensureCatalogSchemaAndMigrate();
  const sql = createNeonClient();

  const name = input.name.trim();
  if (name.length < 2 || name.length > 160) {
    throw new Error('Product name must be between 2 and 160 characters.');
  }

  const price = Math.round(Number(input.price) * 100) / 100;
  if (!Number.isFinite(price) || price < 0) {
    throw new Error('Product price must be a non-negative number.');
  }

  const category: ProductCategory = normalizeProductCategory(input.category);
  const description = (input.description ?? '').trim().slice(0, 1000);
  const available = input.available !== false;
  const id = input.id?.trim() || slugifyId(name);
  const now = Date.now();

  let finalImageUrl = sanitizeImageUrl(input.imageUrl);
  let cloudinaryPublicId: string | null = null;

  if (input.imageFilePath) {
    const uploaded = await uploadImageToCloudinary(input.imageFilePath, id);
    finalImageUrl = uploaded.imageUrl;
    cloudinaryPublicId = uploaded.publicId;
  }

  const rows = await sql`
    INSERT INTO products (
      id, name, price, description, category, image_url, cloudinary_public_id,
      available, created_at, updated_at
    )
    VALUES (
      ${id},
      ${name},
      ${price},
      ${description},
      ${category},
      ${finalImageUrl},
      ${cloudinaryPublicId},
      ${available},
      ${now},
      ${now}
    )
    RETURNING id, name, price, description, category, image_url, available, created_at, updated_at
  `;

  return mapProductRow(rows[0] as Record<string, unknown>);
}

async function findTargetProductRow(selector: {
  id?: string;
  matchName?: string;
}): Promise<Record<string, unknown> | null> {
  const sql = createNeonClient();

  if (selector.id?.trim()) {
    const rows = await sql`
      SELECT * FROM products WHERE id = ${selector.id.trim()} LIMIT 1
    `;
    return (rows[0] as Record<string, unknown> | undefined) ?? null;
  }

  if (selector.matchName?.trim()) {
    const exactRows = await sql`
      SELECT * FROM products WHERE LOWER(name) = LOWER(${selector.matchName.trim()}) LIMIT 2
    `;
    if (exactRows.length === 1) {
      return exactRows[0] as Record<string, unknown>;
    }
    if (exactRows.length > 1) {
      throw new Error(
        `Multiple products match "${selector.matchName}". Please specify --id instead.`
      );
    }
  }

  return null;
}

export async function updateCatalogProduct(
  selector: { id?: string; matchName?: string },
  patch: ProductUpdatePatch
): Promise<CatalogProduct> {
  await ensureCatalogSchemaAndMigrate();
  const sql = createNeonClient();

  const existing = await findTargetProductRow(selector);
  if (!existing) {
    throw new Error('Matching product not found in Neon database.');
  }

  const id = String(existing.id);
  const nextName =
    patch.name !== undefined ? patch.name.trim() : String(existing.name);
  if (nextName.length < 2 || nextName.length > 160) {
    throw new Error('Product name must be between 2 and 160 characters.');
  }

  const nextPrice =
    patch.price !== undefined
      ? Math.round(Number(patch.price) * 100) / 100
      : Math.round(Number(existing.price) * 100) / 100;
  if (!Number.isFinite(nextPrice) || nextPrice < 0) {
    throw new Error('Product price must be a non-negative number.');
  }

  const nextCategory =
    patch.category !== undefined
      ? normalizeProductCategory(patch.category)
      : normalizeProductCategory(String(existing.category));

  const nextDescription =
    patch.description !== undefined
      ? patch.description.trim().slice(0, 1000)
      : String(existing.description ?? '');

  const nextAvailable =
    patch.available !== undefined ? Boolean(patch.available) : Boolean(existing.available);

  let nextImageUrl =
    patch.imageUrl !== undefined
      ? sanitizeImageUrl(patch.imageUrl)
      : (typeof existing.image_url === 'string' ? existing.image_url : null);
  let nextPublicId =
    typeof existing.cloudinary_public_id === 'string'
      ? existing.cloudinary_public_id
      : null;

  if (patch.imageFilePath) {
    const uploaded = await uploadImageToCloudinary(patch.imageFilePath, id);
    nextImageUrl = uploaded.imageUrl;
    nextPublicId = uploaded.publicId;
  }

  const now = Date.now();
  const rows = await sql`
    UPDATE products
    SET
      name = ${nextName},
      price = ${nextPrice},
      description = ${nextDescription},
      category = ${nextCategory},
      image_url = ${nextImageUrl},
      cloudinary_public_id = ${nextPublicId},
      available = ${nextAvailable},
      updated_at = ${now}
    WHERE id = ${id}
    RETURNING id, name, price, description, category, image_url, available, created_at, updated_at
  `;

  return mapProductRow(rows[0] as Record<string, unknown>);
}

export async function deleteCatalogProduct(selector: {
  id?: string;
  matchName?: string;
}): Promise<CatalogProduct> {
  await ensureCatalogSchemaAndMigrate();
  const sql = createNeonClient();

  const existing = await findTargetProductRow(selector);
  if (!existing) {
    throw new Error('Matching product not found in Neon database.');
  }

  const id = String(existing.id);
  const publicId =
    typeof existing.cloudinary_public_id === 'string' && existing.cloudinary_public_id.trim()
      ? existing.cloudinary_public_id.trim()
      : null;

  const rows = await sql`
    DELETE FROM products
    WHERE id = ${id}
    RETURNING id, name, price, description, category, image_url, available, created_at, updated_at
  `;

  if (publicId && getCloudinaryCredentials().configured) {
    try {
      configureCloudinarySdk();
      await cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
    } catch (err) {
      console.warn(
        '[cloudinary] Failed to delete remote asset for removed product:',
        err instanceof Error ? err.message : 'unknown'
      );
    }
  }

  return mapProductRow(rows[0] as Record<string, unknown>);
}

export async function getPublicPrivateSpaceInfo(): Promise<PrivateSpaceInfo> {
  const status = getCatalogInfraStatus();
  if (!status.neonConfigured) {
    return DEFAULT_PRIVATE_SPACE_INFO;
  }

  try {
    await ensureCatalogSchemaAndMigrate();
    const sql = createNeonClient();
    const rows = await sql`
      SELECT title, capacity_note, pricing_note, slots_note, amenities_json, booking_open, updated_at, updated_by
      FROM private_space_settings
      WHERE id = 1
      LIMIT 1
    `;

    if (rows.length === 0) {
      return DEFAULT_PRIVATE_SPACE_INFO;
    }

    const row = rows[0] as Record<string, unknown>;
    let amenities: string[] = DEFAULT_PRIVATE_SPACE_INFO.amenities;
    try {
      const parsed = JSON.parse(String(row.amenities_json || '[]'));
      if (Array.isArray(parsed)) {
        amenities = parsed.filter((x): x is string => typeof x === 'string');
      }
    } catch {
      // Keep defaults on malformed JSON
    }

    return {
      title: String(row.title || DEFAULT_PRIVATE_SPACE_INFO.title),
      capacityNote: String(row.capacity_note || DEFAULT_PRIVATE_SPACE_INFO.capacityNote),
      pricingNote: String(row.pricing_note || DEFAULT_PRIVATE_SPACE_INFO.pricingNote),
      slotsNote: String(row.slots_note || DEFAULT_PRIVATE_SPACE_INFO.slotsNote),
      amenities,
      bookingOpen: Boolean(row.booking_open),
      updatedAt: Number(row.updated_at) || Date.now(),
      updatedBy: String(row.updated_by || DEFAULT_PRIVATE_SPACE_INFO.updatedBy),
    };
  } catch (err) {
    console.warn(
      '[private-space] Falling back to defaults:',
      err instanceof Error ? err.message : 'unknown'
    );
    return DEFAULT_PRIVATE_SPACE_INFO;
  }
}

export async function recordCustomerOrder(
  order: NewCustomerOrder
): Promise<{ id: string | null; recorded: boolean }> {
  const status = getCatalogInfraStatus();
  if (!status.neonConfigured) {
    return { id: null, recorded: false };
  }

  await ensureCatalogSchemaAndMigrate();
  const sql = createNeonClient();
  const id = `ord_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
  const now = Date.now();

  await sql`
    INSERT INTO orders (
      id, order_type, customer_name, customer_phone, note, items_json, total_amount, created_at
    )
    VALUES (
      ${id},
      ${order.type},
      ${order.customerName},
      ${order.customerPhone},
      ${order.note},
      ${JSON.stringify(order.items)},
      ${order.totalAmount},
      ${now}
    )
  `;

  return { id, recorded: true };
}
