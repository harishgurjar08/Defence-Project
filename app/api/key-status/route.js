import { NextResponse } from 'next/server';

// Tells the frontend whether a server-side API key is configured
// so it can hide/show the "Set Key" UI
export async function GET() {
  const hasKey = Boolean(process.env.GEMINI_API_KEY);
  return NextResponse.json({ hasKey });
}
