import 'dotenv/config';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {
  getCatalogInfraStatus,
  getPublicCatalog,
  getPublicPrivateSpaceInfo,
  recordCustomerOrder,
} from './server/catalogDb.ts';

async function startServer() {
  const infra = getCatalogInfraStatus();
  if (!infra.neonConfigured) {
    console.warn(
      '[catalog] Neon PostgreSQL is not configured (missing DATABASE_URL). Public storefront will display preserved fallback items until DATABASE_URL is set.'
    );
  } else {
    console.log(
      `[catalog] Neon PostgreSQL configured via ${infra.neonEnvVar}. Cloudinary: ${
        infra.cloudinaryConfigured ? 'configured' : 'not configured'
      }.`
    );
  }

  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '256kb' }));

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Public read-only product catalog from shared Neon PostgreSQL database
  app.get('/api/products', async (_req: Request, res: Response) => {
    try {
      const catalog = await getPublicCatalog();
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      res.json(catalog);
    } catch (err) {
      console.error(
        '[api/products] Error loading catalog:',
        err instanceof Error ? err.message : 'unknown'
      );
      res.status(503).json({ error: 'Unable to load product catalog.' });
    }
  });

  // Public Private Space info
  app.get('/api/private-space', async (_req: Request, res: Response) => {
    try {
      const privateSpace = await getPublicPrivateSpaceInfo();
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      res.json({ privateSpace });
    } catch {
      res.status(503).json({ error: 'Unable to load private space details.' });
    }
  });

  // Optional customer order audit record alongside WhatsApp order dispatch
  app.post('/api/orders', async (req: Request, res: Response) => {
    try {
      const body = req.body as {
        type?: unknown;
        customerName?: unknown;
        customerPhone?: unknown;
        note?: unknown;
        items?: unknown;
        totalAmount?: unknown;
      };

      const customerName =
        typeof body?.customerName === 'string' ? body.customerName.trim() : '';
      const customerPhone =
        typeof body?.customerPhone === 'string' ? body.customerPhone.trim() : '';
      const type = body?.type === 'private_space' ? 'private_space' : 'order';

      if (
        customerName.length < 2 ||
        customerPhone.replace(/[^\d]/g, '').length < 10
      ) {
        res
          .status(400)
          .json({ error: 'Valid customer name and phone are required.' });
        return;
      }

      const rawItems = Array.isArray(body?.items) ? body.items : [];
      const safeItems = rawItems.slice(0, 50).map((item) => {
        const obj = (item && typeof item === 'object' ? item : {}) as Record<
          string,
          unknown
        >;
        const qty = Math.max(1, Math.min(999, Number(obj.quantity) || 1));
        const unitPrice = Math.max(0, Number(obj.unitPrice) || 0);
        return {
          name: String(obj.name || 'Item').slice(0, 120),
          category: String(obj.category || '').slice(0, 80),
          quantity: qty,
          unitPrice,
          subtotal: Math.round(qty * unitPrice * 100) / 100,
        };
      });

      const computedTotal =
        safeItems.length > 0
          ? safeItems.reduce((s, i) => s + i.subtotal, 0)
          : Math.max(0, Number(body?.totalAmount) || 0);

      const created = await recordCustomerOrder({
        type,
        customerName: customerName.slice(0, 80),
        customerPhone: customerPhone.slice(0, 24),
        note:
          typeof body?.note === 'string' ? body.note.trim().slice(0, 300) : '',
        items: safeItems,
        totalAmount: Math.round(computedTotal * 100) / 100,
      });

      res.status(201).json({ orderId: created.id, recorded: created.recorded });
    } catch {
      res.status(503).json({ error: 'Unable to store order record.' });
    }
  });

  // Reject unknown /api/* routes with JSON 404 instead of SPA HTML
  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  const distDir = path.resolve(process.cwd(), 'dist');
  const indexFile = path.join(distDir, 'index.html');
  const runningUnderTsx =
    process.execArgv.some((arg) => arg.includes('tsx')) ||
    process.argv.some((arg) => arg.includes('tsx')) ||
    process.env.npm_lifecycle_event === 'dev';

  const shouldUseViteDev =
    process.env.NODE_ENV !== 'production' &&
    (runningUnderTsx || !fs.existsSync(indexFile));

  let viteEnabled = false;
  if (shouldUseViteDev) {
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
      viteEnabled = true;
    } catch {
      viteEnabled = false;
    }
  }

  if (!viteEnabled) {
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req: Request, res: Response) => {
      if (fs.existsSync(indexFile)) {
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
