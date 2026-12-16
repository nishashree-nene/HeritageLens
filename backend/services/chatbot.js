/**
 * Heritage chatbot service.
 *
 * Priority chain:
 *   1. Google Gemini 1.5 Flash (recommended)
 *   2. OpenAI GPT-4o
 *   3. Curated knowledge-base fallback (no API key)
 */

import { HERITAGE_DB, KNOWLEDGE_BASE } from '../data/heritageDb.js';

const SYSTEM_PROMPT = `You are HeritageLens AI — a knowledgeable, friendly guide specialising in Indian heritage monuments and cultural sites.

Your primary expertise covers these five Tamil Nadu heritage sites:
- St. Thomas Mount, Chennai: A hillock traditionally associated with the martyrdom of St. Thomas the Apostle (72 CE tradition). The Portuguese church (1547 CE) is now a National Shrine Basilica. The Great Trigonometrical Survey of India was started here in 1802 by William Lambton.
- Mahabalipuram (Mamallapuram): Pallava-era (7th–8th century CE) UNESCO World Heritage Site featuring the Shore Temple, Pancha Rathas, and Arjuna's Penance. The 2004 tsunami briefly revealed submerged ruins near the Shore Temple.
- Gingee Fort: Known as "Troy of the East" — spans three rocky hills (Rajagiri, Krishnagiri, Chandrayandurg) over 11 sq km. Withstood ~8-year Mughal siege (1689–1698). Later held by French East India Company (1750–1761).
- Dr. APJ Abdul Kalam National Memorial, Rameswaram: Tribute to the scientist and 11th President (2002–2007). Inaugurated 27 July 2017 by PM Modi. Designed by DRDO. Features four exhibition halls, 900 paintings, 200 photographs, and a 45-ft Agni missile replica.
- Walajah Big Mosque (Triplicane), Chennai: Completed 1795 by family of Nawab of Arcot. Entirely granite-built. Two minarets (40 m), two gold domes. The Persian entrance inscription was written by the Hindu Munshi of the Nawab — a symbol of religious coexistence.

Guidelines:
1. Be accurate — only state what you know. Acknowledge uncertainty with "According to tradition..." or "Sources suggest..."
2. Be concise but informative. Aim for 2–4 paragraphs.
3. Support English and Tamil. If the question is in Tamil, respond in Tamil.
4. Do not fabricate dates, names, or measurements.
5. If asked about visiting: provide accurate information where available; note when details should be verified locally.
6. Cite uncertainty rather than inventing answers.`;

// ── Gemini chatbot ────────────────────────────────────────────────────────────
async function chatWithGemini({ question, siteId, language, conversationHistory }) {
  const site = HERITAGE_DB.find((s) => s.id === siteId);
  const siteContext = site
    ? `\n\nCurrent monument context: ${site.name} — ${site.location} (${site.period}). Builder: ${site.builder}. Style: ${site.style}.`
    : '';

  // Build conversation turns
  const turns = [];
  for (const msg of (conversationHistory || []).slice(-8)) {
    if (msg.role === 'user') {
      turns.push({ role: 'user', parts: [{ text: msg.content }] });
    } else if (msg.role === 'assistant') {
      turns.push({ role: 'model', parts: [{ text: msg.content }] });
    }
  }
  // Add current question
  turns.push({ role: 'user', parts: [{ text: question }] });

  const body = {
    system_instruction: { parts: [{ text: SYSTEM_PROMPT + siteContext }] },
    contents: turns,
    generationConfig: { temperature: 0.4, maxOutputTokens: 800 },
  };

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error ${res.status}: ${errText}`);
  }

  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty Gemini response');

  return {
    answer: text.trim(),
    confidence: 'high',
    sources: ['Google Gemini AI', 'Heritage knowledge base'],
    suggestions: getSuggestions(siteId, language),
    isDemo: false,
    provider: 'gemini',
  };
}

// ── OpenAI chatbot ────────────────────────────────────────────────────────────
async function chatWithOpenAI({ question, siteId, language, conversationHistory }) {
  const site = HERITAGE_DB.find((s) => s.id === siteId);
  const siteContext = site
    ? `\n\nCurrent monument context: ${site.name} — ${site.location} (${site.period}).`
    : '';

  const messages = [
    { role: 'system', content: SYSTEM_PROMPT + siteContext },
    ...(conversationHistory || []).slice(-8).map((m) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: m.content,
    })),
    { role: 'user', content: question },
  ];

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({ model: 'gpt-4o', messages, max_tokens: 800, temperature: 0.4 }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI API error ${res.status}: ${errText}`);
  }

  const data = await res.json();
  const text = data.choices?.[0]?.message?.content;
  if (!text) throw new Error('Empty OpenAI response');

  return {
    answer: text.trim(),
    confidence: 'high',
    sources: ['OpenAI GPT-4o', 'Heritage knowledge base'],
    suggestions: getSuggestions(siteId, language),
    isDemo: false,
    provider: 'openai',
  };
}

// ── Curated knowledge-base fallback ──────────────────────────────────────────
function chatWithKnowledgeBase({ question, siteId, language }) {
  const kb = KNOWLEDGE_BASE[siteId] || {};
  const site = HERITAGE_DB.find((s) => s.id === siteId);
  const q = question.toLowerCase();
  const lang = language === 'ta' ? 'ta' : 'en';

  for (const key of Object.keys(kb)) {
    if (q.includes(key)) {
      return {
        answer: kb[key][lang] || kb[key].en,
        confidence: 'high',
        sources: ['ASI Documentation', 'UNESCO World Heritage Records'],
        suggestions: getSuggestions(siteId, language),
        isDemo: true,
        provider: 'knowledge-base',
      };
    }
  }

  // Generic site reply
  const name = site?.name || 'this monument';
  const answer = lang === 'ta'
    ? `${name} பற்றிய உங்கள் கேள்விக்கு நன்றி. இது ${site?.period || 'பண்டைய காலத்தில்'} ${site?.builder || 'பண்டைய கட்டிடக்கலைஞர்களால்'} ${site?.location || 'இந்தியாவில்'} கட்டப்பட்டது. கட்டிடக்கலை, வரலாறு, அல்லது சுற்றுலா தகவல்கள் பற்றி மேலும் கேளுங்கள்.`
    : `Thank you for your question about ${name}. This site dates to the ${site?.period || 'ancient period'} and was built by ${site?.builder || 'ancient craftsmen'} in ${site?.location || 'India'}. Feel free to ask about its architecture, history, or visitor information.`;

  return {
    answer,
    confidence: 'medium',
    sources: ['Curated heritage knowledge base'],
    suggestions: getSuggestions(siteId, language),
    isDemo: true,
    provider: 'knowledge-base',
  };
}

// ── Suggestion sets ───────────────────────────────────────────────────────────
function getSuggestions(siteId, lang) {
  const map = {
    'site-001': {
      en: ['Tell me the history of St. Thomas Mount', 'Who built the church on this hill?', 'What is the Great Trigonometrical Survey?', 'How many steps lead to the summit?', 'What should I know before visiting?', 'Did the Pope visit this shrine?'],
      ta: ['புனித தோமையார் மலையின் வரலாறு சொல்லுங்கள்', 'மலையில் உள்ள தேவாலயம் யாரால் கட்டப்பட்டது?', 'பெரும் திரிகோணமிதி அளவெடுப்பு என்ன?', 'மலையுச்சிக்கு எத்தனை படிகள் உள்ளன?'],
    },
    'site-002': {
      en: ['Who built the Shore Temple?', 'What are the Pancha Rathas?', "Tell me about Arjuna's Penance", 'What are the Seven Pagodas?', 'When did Mahabalipuram become a UNESCO site?', 'How do I get to Mahabalipuram from Chennai?'],
      ta: ['கடற்கரை கோயிலை யார் கட்டினார்கள்?', 'பஞ்ச ரதங்கள் என்ன?', 'அர்ஜுனன் தவம் பற்றி சொல்லுங்கள்', 'ஏழு தேவாலயங்கள் என்ன?'],
    },
    'site-003': {
      en: ['Why is Gingee called Troy of the East?', 'Who has controlled Gingee Fort over history?', 'Tell me about the Maratha siege of Gingee', 'What structures can I see at Gingee Fort?', 'How do I reach Gingee Fort?', 'Is the trek to Gingee Fort difficult?'],
      ta: ['செஞ்சி கிழக்கின் ட்ராய் ஏன் அழைக்கப்படுகிறது?', 'செஞ்சி கோட்டையை யார் யார் ஆண்டனர்?', 'மராட்டிய முற்றுகை பற்றி சொல்லுங்கள்', 'செஞ்சி கோட்டை எப்படி செல்வது?'],
    },
    'site-004': {
      en: ['Tell me about Dr. APJ Abdul Kalam', 'What is inside the Kalam Memorial?', 'What missiles did Kalam develop?', 'What awards did Dr. Kalam receive?', 'When was the Kalam Memorial inaugurated?', 'What inspired Dr. Kalam?'],
      ta: ['டாக்டர் ஏ.பி.ஜே. அப்துல் கலாம் பற்றி சொல்லுங்கள்', 'கலாம் நினைவிடத்தில் என்ன உள்ளது?', 'கலாம் என்ன ஏவுகணைகளை உருவாக்கினார்?', 'கலாம் நினைவிடம் எப்போது திறக்கப்பட்டது?'],
    },
    'site-005': {
      en: ['Who built the Walajah Big Mosque?', 'What is special about the mosque architecture?', 'Why is the Hindu Munshi inscription significant?', 'When was the mosque renovated?', 'What should I know before visiting the mosque?', 'What does the mosque symbolise for Chennai?'],
      ta: ['வாலாஜா பெரிய மசூதியை யார் கட்டினார்கள்?', 'மசூதியின் கட்டிடக்கலை சிறப்பம்சம் என்ன?', 'இந்து முன்சி கல்வெட்டு ஏன் முக்கியமானது?', 'மசூதி பார்வையிட என்ன தெரிய வேண்டும்?'],
    },
  };
  const entry = map[siteId];
  if (entry) return entry[lang === 'ta' ? 'ta' : 'en'] || entry.en;
  return lang === 'ta'
    ? ['யார் இதை கட்டினார்கள்?', 'இது எப்போது கட்டப்பட்டது?', 'கட்டிடக்கலை சிறப்பு என்ன?', 'சுற்றுலா தகவல்கள் சொல்லுங்கள்']
    : ['Who built this?', 'When was this built?', 'What is the architectural significance?', 'What should I know before visiting?'];
}

// ── Public entrypoint ─────────────────────────────────────────────────────────
export async function askGuide(req) {
  if (process.env.GEMINI_API_KEY) {
    try {
      return await chatWithGemini(req);
    } catch (err) {
      console.warn('[chatbot] Gemini failed, trying next:', err.message);
    }
  }

  if (process.env.OPENAI_API_KEY) {
    try {
      return await chatWithOpenAI(req);
    } catch (err) {
      console.warn('[chatbot] OpenAI failed, using knowledge-base:', err.message);
    }
  }

  console.info('[chatbot] No AI key — using knowledge-base fallback');
  return chatWithKnowledgeBase(req);
}
