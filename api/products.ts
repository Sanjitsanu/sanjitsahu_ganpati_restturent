import { getPublicCatalog } from '../server/catalogDb.ts';
import {
  type ServerlessRequest,
  type ServerlessResponse,
  applySecurityHeaders,
  methodNotAllowed,
  sendJson,
} from '../server/vercelHttp.ts';

export default async function handler(
  req: ServerlessRequest,
  res: ServerlessResponse
): Promise<void> {
  applySecurityHeaders(res, false);

  if (req.method !== 'GET') {
    methodNotAllowed(res, ['GET']);
    return;
  }

  try {
    const catalog = await getPublicCatalog();
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    sendJson(res, 200, catalog);
  } catch (err) {
    console.error(
      '[api/products] Error loading catalog:',
      err instanceof Error ? err.message : 'unknown'
    );
    sendJson(res, 503, { error: 'Unable to load product catalog.' });
  }
}
