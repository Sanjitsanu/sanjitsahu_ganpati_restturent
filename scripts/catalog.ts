import 'dotenv/config';
import {
  addCatalogProduct,
  deleteCatalogProduct,
  ensureCatalogSchemaAndMigrate,
  getCatalogInfraStatus,
  listAllCatalogProducts,
  updateCatalogProduct,
} from '../server/catalogDb.ts';

function parseFlags(args: string[]): Record<string, string> {
  const flags: Record<string, string> = {};
  for (let i = 0; i < args.length; i += 1) {
    const token = args[i];
    if (!token.startsWith('--')) continue;
    const key = token.slice(2);
    const next = args[i + 1];
    if (next !== undefined && !next.startsWith('--')) {
      flags[key] = next;
      i += 1;
    } else {
      flags[key] = 'true';
    }
  }
  return flags;
}

function parseBoolFlag(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined) return fallback;
  const low = value.trim().toLowerCase();
  if (low === 'false' || low === '0' || low === 'no' || low === 'unavailable' || low === 'hidden') {
    return false;
  }
  if (low === 'true' || low === '1' || low === 'yes' || low === 'available') {
    return true;
  }
  return fallback;
}

function requireNeonOrExit(): void {
  const status = getCatalogInfraStatus();
  if (!status.neonConfigured) {
    console.error(
      'ERROR: Neon PostgreSQL is not configured. Missing environment variable: ' +
        status.missingNeonVars.join(', ')
    );
    process.exit(1);
  }
}

async function main(): Promise<void> {
  const [command = 'status', ...rest] = process.argv.slice(2);
  const flags = parseFlags(rest);

  if (command === 'status') {
    const status = getCatalogInfraStatus();
    console.log(JSON.stringify(status, null, 2));
    if (!status.neonConfigured) {
      process.exitCode = 1;
    }
    return;
  }

  if (command === 'migrate') {
    requireNeonOrExit();
    await ensureCatalogSchemaAndMigrate();
    const products = await listAllCatalogProducts();
    console.log(`Migration complete. Total products in Neon: ${products.length}`);
    return;
  }

  if (command === 'list') {
    requireNeonOrExit();
    const products = await listAllCatalogProducts();
    console.log(JSON.stringify(products, null, 2));
    return;
  }

  if (command === 'add') {
    requireNeonOrExit();
    if (!flags.name || !flags.price || !flags.category) {
      console.error(
        'Usage: npx tsx scripts/catalog.ts add --name "..." --price 500 --category "Customized Cakes" [--description "..."] [--image "/path/to/image"] [--available true]'
      );
      process.exit(1);
    }

    if (flags.image && !getCatalogInfraStatus().cloudinaryConfigured) {
      const status = getCatalogInfraStatus();
      console.error(
        'ERROR: Cloudinary is not configured, so the product image could not be uploaded. Missing: ' +
          status.missingCloudinaryVars.join(', ') +
          ' (or CLOUDINARY_URL).'
      );
      process.exit(1);
    }

    const created = await addCatalogProduct({
      name: flags.name,
      price: Number(flags.price),
      category: flags.category,
      description: flags.description ?? '',
      available: parseBoolFlag(flags.available, true),
      imageFilePath: flags.image,
      imageUrl: flags['image-url'],
    });
    console.log(JSON.stringify(created, null, 2));
    return;
  }

  if (command === 'update') {
    requireNeonOrExit();
    if (!flags.id && !flags.match) {
      console.error(
        'Usage: npx tsx scripts/catalog.ts update --id "..." | --match "Product Name" [--name "..."] [--price 550] [--category "..."] [--description "..."] [--image "/path/to/image"] [--available true|false]'
      );
      process.exit(1);
    }

    if (flags.image && !getCatalogInfraStatus().cloudinaryConfigured) {
      const status = getCatalogInfraStatus();
      console.error(
        'ERROR: Cloudinary is not configured, so the replacement image could not be uploaded. Missing: ' +
          status.missingCloudinaryVars.join(', ') +
          ' (or CLOUDINARY_URL).'
      );
      process.exit(1);
    }

    const updated = await updateCatalogProduct(
      { id: flags.id, matchName: flags.match },
      {
        name: flags.name,
        price: flags.price !== undefined ? Number(flags.price) : undefined,
        category: flags.category,
        description: flags.description,
        available:
          flags.available !== undefined
            ? parseBoolFlag(flags.available, true)
            : undefined,
        imageFilePath: flags.image,
        imageUrl: flags['image-url'],
      }
    );
    console.log(JSON.stringify(updated, null, 2));
    return;
  }

  if (command === 'delete') {
    requireNeonOrExit();
    if (!flags.id && !flags.match) {
      console.error(
        'Usage: npx tsx scripts/catalog.ts delete --id "..." | --match "Product Name"'
      );
      process.exit(1);
    }
    const deleted = await deleteCatalogProduct({
      id: flags.id,
      matchName: flags.match,
    });
    console.log(JSON.stringify({ deleted }, null, 2));
    return;
  }

  console.error(`Unknown command: ${command}`);
  process.exit(1);
}

main().catch((err) => {
  console.error('Catalog command failed:', err instanceof Error ? err.message : err);
  process.exit(1);
});
