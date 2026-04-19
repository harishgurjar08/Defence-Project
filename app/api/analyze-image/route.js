import { NextResponse } from 'next/server';

const GEMINI_MODEL    = 'gemini-2.5-flash';
const GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models';

export async function POST(request) {
  try {
    const body    = await request.json();
    const { prompt, system, imageBase64, mimeType, userApiKey } = body;

    // Use server env key first, fallback to user-provided key
    const apiKey = process.env.GEMINI_API_KEY || userApiKey;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'No API key configured. Please set GEMINI_API_KEY or provide your own key.' },
        { status: 401 }
      );
    }

    if (!prompt || !system || !imageBase64 || !mimeType) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    const url     = `${GEMINI_BASE_URL}/${GEMINI_MODEL}:generateContent?key=${apiKey}`;
    const payload = {
      system_instruction: { parts: [{ text: system }] },
      contents: [
        {
          role: 'user',
          parts: [
            { inline_data: { mime_type: mimeType, data: imageBase64 } },
            { text: prompt },
          ],
        },
      ],
      generationConfig: { temperature: 0.3, maxOutputTokens: 1024 },
    };

    const resp = await fetch(url, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload),
    });

    const data = await resp.json();

    if (data.error) {
      const code = data.error.code || '?';
      const msg  = data.error.message || 'Unknown error';
      return NextResponse.json(
        { error: `GEMINI API ERROR [${code}]: ${msg}` },
        { status: resp.status }
      );
    }

    const parts  = data.candidates?.[0]?.content?.parts ?? [];
    const result = parts.map(p => p.text || '').join('');

    return NextResponse.json({ result });
  } catch (err) {
    console.error('Analyze image API error:', err);
    return NextResponse.json({ error: `Server error: ${err.message}` }, { status: 500 });
  }
}

// Increase body size limit for image uploads (4.5MB default -> 10MB)
export const config = {
  api: { bodyParser: { sizeLimit: '10mb' } },
};
