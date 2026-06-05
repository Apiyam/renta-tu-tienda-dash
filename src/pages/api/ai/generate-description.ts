import type { NextApiRequest, NextApiResponse } from 'next';

type Body = {
  name?: string;
  category?: string;
  subcategory?: string;
  type?: string;
};

type OkBody = { description: string };
type ErrBody = { error: string };

const MAX_WORDS = 50;

function truncateWords(text: string, maxWords: number): string {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return text.trim();
  return words.slice(0, maxWords).join(' ');
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<OkBody | ErrBody>
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'OPENAI_API_KEY no está configurada' });
  }

  const { name, category, subcategory, type } = req.body as Body;
  const trimmedName = typeof name === 'string' ? name.trim() : '';

  if (trimmedName.length <= 5) {
    return res.status(400).json({
      error: 'El nombre debe tener más de 5 caracteres',
    });
  }

  const contextParts = [
    `Nombre: ${trimmedName}`,
    type ? `Tipo: ${type}` : null,
    category ? `Categoría: ${category}` : null,
    subcategory ? `Subcategoría: ${subcategory}` : null,
  ].filter(Boolean);

  const systemPrompt =
    'Eres un redactor de catálogos comerciales. Escribes descripciones claras, atractivas y profesionales en español. Responde solo con el texto de la descripción, sin títulos ni comillas.';

  const userPrompt = `Genera una descripción corta para un catálogo en línea (máximo ${MAX_WORDS} palabras).

${contextParts.join('\n')}`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.7,
        max_tokens: 150,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      const errBody = await response.text();
      console.error('OpenAI error:', response.status, errBody);
      return res.status(502).json({ error: 'No se pudo generar la descripción' });
    }

    const data = await response.json();
    const raw =
      data?.choices?.[0]?.message?.content?.trim() ||
      '';

    if (!raw) {
      return res.status(502).json({ error: 'Respuesta vacía del modelo' });
    }

    return res.status(200).json({
      description: truncateWords(raw, MAX_WORDS),
    });
  } catch (e) {
    console.error('generate-description:', e);
    return res.status(500).json({ error: 'Error interno al generar la descripción' });
  }
}
