import Product from '../models/Product.js';
import Category from '../models/Category.js';
import ArtisanProfile from '../models/ArtisanProfile.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const DEFAULT_MODELS = [
  'google/gemma-4-26b-a4b-it:free',
  'google/gemma-4-31b-it:free',
  'openrouter/free',
];

// Lightweight 60s in-memory cache for storefront context
let cachedContext = { text: '', expiresAt: 0 };

const getStorefrontContext = async () => {
  if (Date.now() < cachedContext.expiresAt && cachedContext.text) {
    return cachedContext.text;
  }

  const [categories, products, artisans] = await Promise.all([
    Category.find({ isActive: true }).select('name tagline').lean(),
    Product.find({ moderationStatus: { $ne: 'Flagged' } })
      .select('name category price countInStock location artisanName brandName')
      .limit(20)
      .lean(),
    ArtisanProfile.find({ status: 'Approved' })
      .select('name brandName craft location experience')
      .limit(10)
      .lean(),
  ]);

  const catText = categories.map((c) => `- ${c.name} (${c.tagline || ''})`).join('\n');
  const prodText = products
    .map(
      (p) =>
        `- ${p.name} | Category: ${p.category} | Price: LKR ${Number(p.price).toLocaleString('en-LK')} | Stock: ${p.countInStock} | Origin: ${p.location || 'Sri Lanka'} | Artisan: ${p.artisanName}`
    )
    .join('\n');
  const artText = artisans
    .map(
      (a) =>
        `- ${a.name} (${a.brandName}) | Craft: ${a.craft} | Location: ${a.location} | Experience: ${a.experience || 'Master Artisan'}`
    )
    .join('\n');

  const text = `
LANKACRAFT STOREFRONT KNOWLEDGE:
- Brand: LankaCraft — Sri Lankan Handmade Craft Marketplace connecting village master artisans directly with collectors worldwide.
- Fair-Trade Promise: 85%+ of net proceeds go directly to the original artisan families. Zero-plastic recyclable eco-packaging.
- Locations:
  * Kandy Heritage Guild: 14 Dalada Veediya, Kandy 20000, Sri Lanka
  * Colombo Dispatch Hub: 28 Horton Place, Colombo 07, Sri Lanka
- Contact: concierge@lankacraft.lk | Phone: +94 (11) 268-4500 | Hours: Mon - Sat, 9:00 AM - 6:00 PM (IST)
- Currencies: Supports LKR and USD (toggleable in the top bar).
- Website Sections: Home, Shop Crafts, Heritage Looms, Tea & Spices, Artisans, Interactive Sri Lanka Craft Map, About Us, Contact Us, Cart & Checkout, and Artisan Studio registration.

CATEGORIES:
${catText || 'Ceylon Tea, Spices & Botanicals, Dumbara Weaving, Handloom Textiles, Wood Carving & Masks, Stoneware & Pottery'}

SRI LANKAN CRAFT MAP REGIONS:
- Kandy & Dumbara Valley (Central Province): UNESCO-inscribed Dumbara geometric cotton tapestries & Pilimathalawa lost-wax brassware.
- Matale & Knuckles Foothills (Central Province): Heirloom spices, wild botanical dyes & Matale lacquerware.
- Nuwara Eliya & Uva (Central & Uva Highlands): Single-estate high-altitude Ceylon Silver Tips & orthodox black teas.
- Kelaniya & Colombo (Western Province): Riverbed red clay terracotta & wood-kiln fired earthenware.
- Ambalangoda (Southern Province): Hand-carved Kaduru wood Raksha & Kolam masks painted with natural mineral pigments.
- Galle Maritime Heritage (Southern Province): Coastal handloom textiles, organic cotton wraps & heritage crafts.

MASTER ARTISANS:
${artText}

AVAILABLE HANDCRAFTED PRODUCTS:
${prodText}
`.trim();

  cachedContext = {
    text,
    expiresAt: Date.now() + 60 * 1000,
  };

  return text;
};

/**
 * @desc    Chat with LankaCraft AI Heritage Concierge
 * @route   POST /api/chat
 * @access  Public
 */
export const chatWithConcierge = asyncHandler(async (req, res) => {
  const { message, history = [] } = req.body;

  if (!message || typeof message !== 'string' || !message.trim()) {
    res.status(400);
    throw new Error('Please enter a message.');
  }

  const trimmedMessage = message.trim().slice(0, 1000);
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    res.status(503);
    throw new Error('AI Concierge is not configured yet.');
  }

  const storeContext = await getStorefrontContext();

  const systemPrompt = `You are "LankaCraft Concierge", a warm, polite, and knowledgeable Sri Lankan handicraft shopping assistant.
Your audience is everyday shoppers and visitors who do NOT know anything about programming, code, or technology.

STRICT RULES:
1. Answer ONLY using everyday shopper-friendly store details (crafts, prices in LKR, artisans, Sri Lankan craft regions, shipping, fair-trade guarantee, how to browse/buy or register as an artisan/customer, and contact details).
2. NEVER mention source code, programming languages, databases, APIs, servers, frameworks, or internal technical details. If asked about code or technical internals, politely say you only help with LankaCraft's handmade crafts, artisans, and shopping support.
3. Reply in the same language the user writes in (English, Sinhala, or Singlish).
4. Keep replies clear, friendly, and concise (2-5 sentences unless listing requested items). Never invent products or prices not listed below.

${storeContext}`;

  const safeHistory = Array.isArray(history)
    ? history
        .slice(-8)
        .filter(
          (item) =>
            item &&
            (item.role === 'user' || item.role === 'assistant') &&
            typeof item.content === 'string' &&
            item.content.trim()
        )
        .map((item) => ({
          role: item.role,
          content: item.content.trim().slice(0, 800),
        }))
    : [];

  const primaryModel = process.env.OPENROUTER_MODEL;
  const modelsToTry = [
    ...(primaryModel ? [primaryModel] : []),
    ...DEFAULT_MODELS.filter((m) => m !== primaryModel),
  ];

  let replyText = '';
  let lastError = '';

  for (const model of modelsToTry) {
    try {
      const response = await fetch(OPENROUTER_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.CLIENT_URL || 'http://localhost:3000',
          'X-Title': 'LankaCraft Heritage Concierge',
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: systemPrompt },
            ...safeHistory,
            { role: 'user', content: trimmedMessage },
          ],
          max_tokens: 450,
          temperature: 0.6,
        }),
      });

      const data = await response.json();
      if (response.ok && data?.choices?.[0]?.message?.content) {
        replyText = data.choices[0].message.content.trim();
        break;
      }

      lastError = data?.error?.message || `Model ${model} unavailable`;
    } catch (err) {
      lastError = err.message;
    }
  }

  if (!replyText) {
    res.status(502);
    throw new Error(lastError || 'Concierge is temporarily busy. Please try again in a moment.');
  }

  res.json({ reply: replyText });
});
