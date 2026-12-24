import type { IncomingMessage, ServerResponse } from 'node:http';
import { processAnonymousReportRequest } from '../server/reportSecurity.ts';

/** Vercel Serverless Function adapter sharing server validation and Supabase persistence. */
export default async function handler(
  req: IncomingMessage & { method?: string; body?: unknown; headers: Record<string, string | string[] | undefined> },
  res: ServerResponse & {
    setHeader: (name: string, value: string) => void;
    status: (code: number) => { json: (data: unknown) => void };
  },
) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, errorCode: 'methodNotAllowed' });
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const callerKey = Array.isArray(forwarded)
    ? forwarded[0] ?? 'anon'
    : String(forwarded ?? 'anon').split(',')[0].trim();

  const outcome = await processAnonymousReportRequest(req.body, callerKey);
  res.status(outcome.status).json(outcome.body);
}
