import type { IncomingMessage, ServerResponse } from 'http';
import { handleSocraticRequest, SocraticRequestPayload } from '../../src/lib/socraticEngine';

interface VercelRequest extends IncomingMessage {
  body?: SocraticRequestPayload | string;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

async function readJsonBody(req: VercelRequest): Promise<SocraticRequestPayload> {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string') {
    return JSON.parse(req.body) as SocraticRequestPayload;
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? (JSON.parse(raw) as SocraticRequestPayload) : {};
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Method Not Allowed' }));
    return;
  }

  try {
    const forwarded = req.headers['x-forwarded-for'];
    const ipHeader = Array.isArray(forwarded) ? forwarded[0] : forwarded;
    const ip = ipHeader?.split(',')[0]?.trim() || req.socket?.remoteAddress || '127.0.0.1';

    const body = await readJsonBody(req);
    const result = await handleSocraticRequest(body, ip);

    res.statusCode = result.status;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(result.body));
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Failed to process Socratic mentor response.';
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: msg }));
  }
}
