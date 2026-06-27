const ROSTER = require('./characters/roster');

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_MODEL = 'llama-3.3-70b-versatile';
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';

async function rewriteAsCharacter(message, characterKey) {
  const character = ROSTER[characterKey];
  if (!character) {
    const valid = Object.keys(ROSTER).join(', ');
    throw new Error(`Unknown character "${characterKey}". Valid options: ${valid}`);
  }

  if (!GROQ_API_KEY) {
    throw new Error(
      'GROQ_API_KEY is not set. Get a free key at https://console.groq.com/keys and export it.'
    );
  }

  const systemPrompt = `You rewrite messages in the voice of specific characters from The Office. Output ONLY the rewritten message — no preamble, no quotes around it, no stage directions or asterisks. Keep it SHORT: one sentence, occasionally two if the character would naturally pause for effect. Real Office dialogue is clipped and punchy, even for rambling characters — think one quick line, not a monologue.`;

  let userPrompt = `Rewrite this message so it sounds like ${character.label} wrote it. Keep it to one short sentence (two max).

Voice/style: ${character.voice}`;

  if (character.avoidPhrases?.length) {
    userPrompt += `\n\nDo NOT use any of these phrases or close variants of them: ${character.avoidPhrases.join(', ')}.`;
  }

  if (character.example) {
    userPrompt += `\n\nExample of the right length and tone (don't reuse this content, just match the style): "${character.example}"`;
  }

  userPrompt += `\n\nOriginal message: "${message}"`;

  const res = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: character.temperature ?? 0.9,
      max_tokens: 60,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Groq API error (${res.status}): ${body}`);
  }

  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;

  if (!text) {
    throw new Error('Groq returned an empty response — try again.');
  }

  return text.trim();
}

module.exports = { rewriteAsCharacter, ROSTER };
