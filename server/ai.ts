import { GoogleGenAI, Type } from '@google/genai';
import { AIGenerateRequest, SlideContent, SlideLayoutType, AISettings } from '../src/types';

/**
 * Robust JSON parser that strips markdown code blocks or extracts JSON objects
 */
function extractAndParseJSON(text: string): any {
  if (!text || typeof text !== 'string') return {};
  
  let cleaned = text.trim();
  
  // Remove markdown code fences if present (```json ... ``` or ``` ...)
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
  }
  
  try {
    return JSON.parse(cleaned);
  } catch (err) {
    // Try to find the outermost matching braces { ... }
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      const sub = cleaned.substring(firstBrace, lastBrace + 1);
      return JSON.parse(sub);
    }
    throw new Error('پاسخ دریافت شده از هوش مصنوعی ساختار معتبر JSON ندارد.');
  }
}

/**
 * Generate full carousel content using either Google Gemini or OpenRouter
 */
export async function generateCarouselContent(params: AIGenerateRequest, defaultSettings?: AISettings): Promise<{
  title: string;
  slides: SlideContent[];
  caption: string;
  hashtags: string[];
}> {
  const {
    topic,
    tone = 'engaging',
    targetAudience,
    slideCount = 5,
    platform = 'instagram',
    language = 'fa',
    brandName,
    aiSettings,
  } = params;

  const isPersian = language === 'fa';
  const effectiveSettings: AISettings = {
    provider: aiSettings?.provider || defaultSettings?.provider || 'gemini',
    geminiApiKey: aiSettings?.geminiApiKey || defaultSettings?.geminiApiKey || process.env.GEMINI_API_KEY,
    geminiModel: aiSettings?.geminiModel || defaultSettings?.geminiModel || 'gemini-3.7-flash',
    openrouterApiKey: aiSettings?.openrouterApiKey || defaultSettings?.openrouterApiKey || process.env.OPENROUTER_API_KEY,
    openrouterModel: aiSettings?.openrouterModel || defaultSettings?.openrouterModel || 'anthropic/claude-3.5-sonnet',
  };

  const systemInstruction = `You are a world-class viral social media carousel designer, copywriter, and marketing strategist specializing in ${platform.toUpperCase()}, Instagram carousels, LinkedIn document decks, and Twitter/X slide breakdowns.
Your job is to generate a high-retention, high-converting ${slideCount}-slide carousel on the requested topic.

Return ONLY a valid JSON object matching this structure:
{
  "title": "Short descriptive project title",
  "caption": "Full engaging caption with emojis, value summary, and call to action",
  "hashtags": ["hashtag1", "hashtag2", "hashtag3", "hashtag4", "hashtag5"],
  "slides": [
    {
      "id": "slide-1",
      "layout": "intro_hook",
      "badgeText": "معرفی / شروع",
      "headline": "Main captivating hook headline",
      "subheadline": "Secondary supporting text that creates curiosity",
      "bodyText": "Optional short summary"
    },
    {
      "id": "slide-2",
      "layout": "listicle_steps",
      "headline": "Step or tips title",
      "subheadline": "Context",
      "listItems": [
        { "id": "item-1", "title": "Item 1 Title", "description": "Short explanation", "highlight": "مهم" },
        { "id": "item-2", "title": "Item 2 Title", "description": "Short explanation" }
      ]
    },
    {
      "id": "slide-${slideCount}",
      "layout": "final_cta",
      "headline": "Call to action headline",
      "subheadline": "What to do next",
      "ctaButtons": [{ "label": "ذخیره پست 💾", "action": "save" }, { "label": "ارسال برای دوستان 🚀", "action": "share" }],
      "ctaNotes": "💬 برای دریافت فایل رایگان، کلمه اسلاید را کامنت کنید"
    }
  ]
}

Layout guidelines:
1. Slide 1 MUST be layout 'intro_hook': a powerful attention-grabbing hook with curiosity or high value promise.
2. Middle slides (Slides 2 to ${slideCount - 1}) must use a rich variety of layouts suitable for the topic:
   - 'listicle_steps' for actionable steps, tips, tools, or best practices with listItems
   - 'before_after_comparison' with comparisonLeft and comparisonRight for DO vs DONT, Before vs After
   - 'product_showcase' for products/offers with productPrice, productBadge, productFeatures
   - 'stat_data' for impactful numbers with statNumber (e.g. '۸۵٪'), statLabel, statDescription
   - 'quote_thought' for powerful mindset shifts with quoteAuthor, quoteAuthorRole
   - 'testimonial_review' for client feedback with testimonialRating (1-5), testimonialClient, testimonialRole
3. Last slide (Slide ${slideCount}) MUST be 'final_cta'.
4. Language: ${isPersian ? 'Persian (Farsi) with natural, fluent, engaging vocabulary and authentic Persian phrasing' : 'English with sharp, punchy phrasing'}.`;

  const prompt = `Generate a ${slideCount}-slide social media carousel about:
Topic: "${topic}"
Tone: ${tone}
${targetAudience ? `Target Audience: ${targetAudience}` : ''}
${brandName ? `Brand / Author: ${brandName}` : ''}
Target Platform: ${platform}
Language: ${isPersian ? 'Persian (Farsi)' : 'English'}

Output pure JSON only.`;

  let rawJson = '';

  if (effectiveSettings.provider === 'openrouter') {
    const apiKey = effectiveSettings.openrouterApiKey?.trim();
    if (!apiKey) {
      throw new Error('کلید OpenRouter API تنظیم نشده است. لطفاً در بخش تنظیمات هوش مصنوعی، کلید API خود را وارد کنید.');
    }

    const modelId = effectiveSettings.openrouterModel?.trim() || 'anthropic/claude-3.5-sonnet';

    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://carousel-studio.app',
        'X-Title': 'Carousel Studio AI',
      },
      body: JSON.stringify({
        model: modelId,
        messages: [
          { role: 'system', content: systemInstruction },
          { role: 'user', content: prompt },
        ],
        temperature: 0.7,
      }),
    });

    if (!res.ok) {
      let errText = 'خطا در ارتباط با OpenRouter';
      try {
        const errJson = await res.json();
        errText = errJson?.error?.message || errJson?.message || JSON.stringify(errJson);
      } catch (e) {
        errText = await res.text();
      }
      throw new Error(`OpenRouter Error (${res.status}): ${errText}`);
    }

    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    if (!content) {
      throw new Error('پاسخی از مدل OpenRouter دریافت نشد.');
    }
    rawJson = content;
  } else {
    // Default: Google Gemini
    const apiKey = effectiveSettings.geminiApiKey?.trim();
    if (!apiKey) {
      throw new Error('کلید Google Gemini API تنظیم نشده است. لطفاً از بخش تنظیمات هوش مصنوعی کلید API خود را وارد کنید.');
    }

    const geminiAi = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const modelName = effectiveSettings.geminiModel?.trim() || 'gemini-3.7-flash';

    const response = await geminiAi.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            caption: { type: Type.STRING },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
            slides: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  layout: { type: Type.STRING },
                  badgeText: { type: Type.STRING },
                  headline: { type: Type.STRING },
                  subheadline: { type: Type.STRING },
                  bodyText: { type: Type.STRING },
                  listItems: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        highlight: { type: Type.STRING },
                      },
                    },
                  },
                  quoteAuthor: { type: Type.STRING },
                  quoteAuthorRole: { type: Type.STRING },
                  comparisonLeft: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      badge: { type: Type.STRING },
                      type: { type: Type.STRING },
                      items: { type: Type.ARRAY, items: { type: Type.STRING } },
                    },
                  },
                  comparisonRight: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      badge: { type: Type.STRING },
                      type: { type: Type.STRING },
                      items: { type: Type.ARRAY, items: { type: Type.STRING } },
                    },
                  },
                  productPrice: { type: Type.STRING },
                  productOldPrice: { type: Type.STRING },
                  productBadge: { type: Type.STRING },
                  productImageUrl: { type: Type.STRING },
                  productFeatures: { type: Type.ARRAY, items: { type: Type.STRING } },
                  productCtaText: { type: Type.STRING },
                  statNumber: { type: Type.STRING },
                  statLabel: { type: Type.STRING },
                  statDescription: { type: Type.STRING },
                  statPercent: { type: Type.NUMBER },
                  testimonialRating: { type: Type.NUMBER },
                  testimonialClient: { type: Type.STRING },
                  testimonialRole: { type: Type.STRING },
                  ctaNotes: { type: Type.STRING },
                },
                required: ['layout', 'headline'],
              },
            },
          },
          required: ['title', 'slides', 'caption', 'hashtags'],
        },
      },
    });

    rawJson = response.text || '{}';
  }

  const parsed = extractAndParseJSON(rawJson);

  // Format and ensure valid IDs for all slides
  const formattedSlides: SlideContent[] = (parsed.slides || []).map((slide: any, index: number) => ({
    ...slide,
    id: slide.id || `slide-${Date.now()}-${index}`,
    layout: (slide.layout as SlideLayoutType) || (index === 0 ? 'intro_hook' : index === (parsed.slides || []).length - 1 ? 'final_cta' : 'listicle_steps'),
    listItems: (slide.listItems || []).map((item: any, lIndex: number) => ({
      ...item,
      id: item.id || `item-${index}-${lIndex}`,
    })),
  }));

  return {
    title: parsed.title || topic,
    slides: formattedSlides,
    caption: parsed.caption || '',
    hashtags: parsed.hashtags || [],
  };
}

/**
 * Enhance a single slide with AI using selected provider
 */
export async function enhanceSlideTextWithAI(
  prompt: string,
  currentSlide: SlideContent,
  language: 'fa' | 'en',
  aiSettings?: AISettings,
  defaultSettings?: AISettings
): Promise<SlideContent> {
  const isPersian = language === 'fa';
  const effectiveSettings: AISettings = {
    provider: aiSettings?.provider || defaultSettings?.provider || 'gemini',
    geminiApiKey: aiSettings?.geminiApiKey || defaultSettings?.geminiApiKey || process.env.GEMINI_API_KEY,
    geminiModel: aiSettings?.geminiModel || defaultSettings?.geminiModel || 'gemini-3.7-flash',
    openrouterApiKey: aiSettings?.openrouterApiKey || defaultSettings?.openrouterApiKey || process.env.OPENROUTER_API_KEY,
    openrouterModel: aiSettings?.openrouterModel || defaultSettings?.openrouterModel || 'anthropic/claude-3.5-sonnet',
  };

  const systemInstruction = `You are a creative copywriter and content strategist. 
Your task is to rewrite, enhance, or polish this slide's textual content according to the user's prompt in ${isPersian ? 'Persian (Farsi)' : 'English'}.
Return ONLY a valid JSON object with updated fields (e.g. badgeText, headline, subheadline, bodyText, statNumber, statLabel, statDescription, quoteAuthor, quoteAuthorRole).`;

  const userPrompt = `Instruction: "${prompt}"
Current Slide JSON: ${JSON.stringify(currentSlide)}
Return pure JSON with enhanced fields.`;

  let rawJson = '';

  if (effectiveSettings.provider === 'openrouter') {
    const apiKey = effectiveSettings.openrouterApiKey?.trim();
    if (!apiKey) {
      throw new Error('کلید OpenRouter API تنظیم نشده است.');
    }

    const modelId = effectiveSettings.openrouterModel?.trim() || 'anthropic/claude-3.5-sonnet';

    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://carousel-studio.app',
      },
      body: JSON.stringify({
        model: modelId,
        messages: [
          { role: 'system', content: systemInstruction },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`OpenRouter Error (${res.status}): ${errText}`);
    }

    const data = await res.json();
    rawJson = data?.choices?.[0]?.message?.content || '{}';
  } else {
    // Gemini
    const apiKey = effectiveSettings.geminiApiKey?.trim();
    if (!apiKey) {
      throw new Error('کلید Google Gemini API تنظیم نشده است.');
    }

    const geminiAi = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const modelName = effectiveSettings.geminiModel?.trim() || 'gemini-3.7-flash';

    const response = await geminiAi.models.generateContent({
      model: modelName,
      contents: `${userPrompt}\n${systemInstruction}`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            badgeText: { type: Type.STRING },
            headline: { type: Type.STRING },
            subheadline: { type: Type.STRING },
            bodyText: { type: Type.STRING },
            statNumber: { type: Type.STRING },
            statLabel: { type: Type.STRING },
            statDescription: { type: Type.STRING },
            quoteAuthor: { type: Type.STRING },
            quoteAuthorRole: { type: Type.STRING },
          },
        },
      },
    });

    rawJson = response.text || '{}';
  }

  const parsed = extractAndParseJSON(rawJson);
  return {
    ...currentSlide,
    ...parsed,
  };
}

/**
 * Test AI connection and latency for specified provider and model
 */
export async function testAIConnection(settings: AISettings): Promise<{
  success: boolean;
  provider: string;
  model: string;
  latencyMs: number;
  message: string;
}> {
  const startTime = Date.now();

  if (settings.provider === 'openrouter') {
    const apiKey = settings.openrouterApiKey?.trim() || process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      throw new Error('لطفاً کلید OpenRouter API را وارد کنید.');
    }

    const model = settings.openrouterModel?.trim() || 'deepseek/deepseek-chat';

    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://carousel-studio.app',
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: 'Say "OK" in 1 word' }],
        max_tokens: 5,
      }),
    });

    const latencyMs = Date.now() - startTime;

    if (!res.ok) {
      let errDetail = '';
      try {
        const errJson = await res.json();
        errDetail = errJson?.error?.message || JSON.stringify(errJson);
      } catch (e) {
        errDetail = await res.text();
      }
      throw new Error(`خطای OpenRouter (${res.status}): ${errDetail}`);
    }

    return {
      success: true,
      provider: 'OpenRouter',
      model,
      latencyMs,
      message: 'اتصال به OpenRouter با موفقیت برقرار شد و مدل آماده پاسخ‌گویی است.',
    };
  } else {
    // Google Gemini
    const apiKey = settings.geminiApiKey?.trim() || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('لطفاً کلید Google Gemini API را وارد کنید.');
    }

    const model = settings.geminiModel?.trim() || 'gemini-3.7-flash';

    const geminiAi = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const resp = await geminiAi.models.generateContent({
      model,
      contents: 'Say OK in 1 word',
    });

    const latencyMs = Date.now() - startTime;

    return {
      success: true,
      provider: 'Google Gemini',
      model,
      latencyMs,
      message: 'اتصال به Google Gemini با موفقیت برقرار شد و مدل آماده به کار است.',
    };
  }
}
