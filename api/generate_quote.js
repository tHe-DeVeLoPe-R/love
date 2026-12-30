// Vercel Serverless Function: Generate a fresh 10-30 word Roman Urdu quote via Groq
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ status: 'fallback', message: 'GROQ_API_KEY not configured' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const recentQuotes = Array.isArray(body.recent_quotes) ? body.recent_quotes.slice(-14) : [];

    const avoidBlock = recentQuotes.length > 0
      ? `\n\nDo NOT repeat or closely copy any of these recent quotes from the past 14 days:\n- ${recentQuotes.join('\n- ')}`
      : '';

    const prompt = `You are Saad writing one short, deeply romantic, decent, and affectionate daily love quote for your shy wife Aneeza in natural casual Roman Urdu (mixed with simple English words like love, smile, heart, hug if natural).
Rules:
1. Length MUST be strictly 10 to 30 words.
2. Speak directly to her ("Aneeza", "meri jaan", "tum").
3. Keep it sweet, respectful, warm, and heartfelt (not overly explicit or formal).
4. Output ONLY the quote text itself, with no quotation marks, no intro, and no word count.${avoidBlock}`;

    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: 'You write short, heartfelt Roman Urdu love quotes from a husband Saad to his wife Aneeza.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.95,
        max_tokens: 90
      })
    });

    if (!groqRes.ok) {
      const errText = await groqRes.text();
      return res.status(502).json({ status: 'error', message: errText });
    }

    const data = await groqRes.json();
    let quote = (data.choices?.[0]?.message?.content || '').trim();
    quote = quote.replace(/^["'“”]+|["'“”]+$/g, '').trim();

    return res.status(200).json({ status: 'success', quote });
  } catch (err) {
    return res.status(500).json({ status: 'error', message: err.message });
  }
}
