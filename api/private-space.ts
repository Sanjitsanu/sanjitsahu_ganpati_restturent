import { getPublicPrivateSpaceInfo } from '../server/catalogDb.ts';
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
    const privateSpace = await getPublicPrivateSpaceInfo();
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    sendJson(res, 200, { privateSpace });
  } catch {
    sendJson(res, 503, { error: 'Unable to load private space details.' });
  }
}
