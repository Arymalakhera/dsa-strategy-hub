import { NextResponse } from 'next/server';
import { handleSocraticRequest, SocraticRequestPayload } from '@/lib/socraticEngine';

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
    const body = (await req.json()) as SocraticRequestPayload;
    const result = await handleSocraticRequest(body, ip);
    return NextResponse.json(result.body, { status: result.status });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Failed to process Socratic mentor response.';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
