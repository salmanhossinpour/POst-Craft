import { GoogleGenAI, Type } from '@google/genai';
import { AIGenerateRequest, SlideContent, SlideLayoutType, AISettings, ContentArchetype } from '../src/types';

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
 * Helper to delay execution
 */
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Checks if an error is a transient/overload error (503, 429, UNAVAILABLE, high demand)
 */
function isTransientOrOverloadError(err: any): boolean {
  if (!err) return false;
  const msg = (err.message || '').toLowerCase() + ' ' + JSON.stringify(err).toLowerCase();
  return (
    msg.includes('503') ||
    msg.includes('unavailable') ||
    msg.includes('high demand') ||
    msg.includes('spikes in demand') ||
    msg.includes('overloaded') ||
    msg.includes('429') ||
    msg.includes('resource_exhausted') ||
    msg.includes('rate limit') ||
    msg.includes('500') ||
    msg.includes('internal error')
  );
}

/**
 * Calls Gemini with automatic retry and model fallback when encountering 503 or overload errors
 */
async function generateContentWithFallback(
  geminiAi: GoogleGenAI,
  primaryModel: string,
  generateParams: {
    contents: string;
    config?: any;
  }
): Promise<{ text: string; modelUsed: string }> {
  // Ordered list of candidate models to try if the primary is overloaded
  const fallbackCandidates = [
    primaryModel,
    'gemini-2.5-flash',
    'gemini-flash-latest',
    'gemini-3.1-flash-lite',
    'gemini-3.7-flash',
  ];
  
  // Deduplicate candidate models while preserving order
  const modelsToTry = Array.from(new Set(fallbackCandidates.filter(Boolean)));
  let lastError: any = null;

  for (let mIndex = 0; mIndex < modelsToTry.length; mIndex++) {
    const currentModel = modelsToTry[mIndex];
    const maxRetriesForThisModel = mIndex === 0 ? 2 : 1; // 2 attempts for primary, 1 for fallbacks

    for (let attempt = 0; attempt < maxRetriesForThisModel; attempt++) {
      try {
        if (mIndex > 0 || attempt > 0) {
          console.log(`[AI Resilience] Attempting model ${currentModel} (attempt ${attempt + 1}/${maxRetriesForThisModel})...`);
        }

        const response = await geminiAi.models.generateContent({
          model: currentModel,
          contents: generateParams.contents,
          config: generateParams.config,
        });

        const text = response.text || '';
        if (text.trim()) {
          if (currentModel !== primaryModel) {
            console.log(`[AI Resilience] Successfully fell back to model ${currentModel}`);
          }
          return { text, modelUsed: currentModel };
        }
      } catch (err: any) {
        lastError = err;
        console.warn(`[AI Resilience] Model ${currentModel} failed (attempt ${attempt + 1}):`, err?.message || err);

        if (isTransientOrOverloadError(err)) {
          // If retryable, wait a bit before retrying or switching models
          const waitTime = 1000 + attempt * 1000;
          await delay(waitTime);
          // Continue loop to retry or move to next fallback
        } else {
          // Non-retryable error (e.g. invalid API key), rethrow immediately
          throw err;
        }
      }
    }
  }

  // If all fallback models failed
  let humanError = 'هوش مصنوعی موقتاً با ترافیک بسیار بالا مواجه شده است.';
  if (lastError?.message) {
    if (lastError.message.includes('API key') || lastError.message.includes('API_KEY')) {
      humanError = 'کلید Google Gemini API نامعتبر است یا دسترسی لازم را ندارد.';
    } else if (isTransientOrOverloadError(lastError)) {
      humanError = 'سرورهای هوش مصنوعی در حال حاضر با بار ترافیکی بالا مواجه هستند. لطفاً چند لحظه بعد مجدداً دکمه تولید را بزنید یا در تنظیمات مدل دیگری را انتخاب کنید.';
    } else {
      humanError = `خطا در ارتباط با هوش مصنوعی: ${lastError.message}`;
    }
  }

  throw new Error(humanError);
}

/**
 * Intelligently detect the most appropriate archetype from topic text when set to 'auto'
 */
export function detectTopicArchetype(topic: string, requestedArchetype?: ContentArchetype): ContentArchetype {
  if (requestedArchetype && requestedArchetype !== 'auto') {
    return requestedArchetype;
  }

  const text = (topic || '').toLowerCase();

  // 1. Product / Service / Sale / Offer
  if (
    /تخفیف|قیمت|خرید|فروش|محصول|ساعت|کفش|هدفون|لباس|گوشی|کالا|پیشنهاد ویژه|ارسال رایگان|کد تخفیف|خرید آنلاین|معرفی ساعت|معرفی محصول|فروشگاه|خرید فوری|sale|discount|price|buy|product|shop|store|offer|deal|ecommerce/i.test(
      text
    )
  ) {
    return 'product';
  }

  // 2. Comparison / Vs / Before & After
  if (
    /مقایسه|در برابر|تفاوت|فرق|کدام یک|کدوم| یا |vs\b|versus|difference|compare|comparison|بررسی مقایسه|مزایا و معایب|قبل و بعد/i.test(
      text
    )
  ) {
    return 'comparison';
  }

  // 3. Quote / Philosophy / Mindset / Author
  if (
    /نقل[\s‌-]?قول|سخن|حکمت|سخنان|استیو جابز|انیشتین|ایلان ماسک|بیل گیتس|تفکر|نگرش|فلسفه|جمله ماندگار|درس زندگی|اندیشه|بزرگان|quote|mindset|philosophy|wisdom|saying|steve jobs/i.test(
      text
    )
  ) {
    return 'quote';
  }

  // 4. Statistics / Market Data / Percentages
  if (
    /آمار|درصد|گزارش|تحقیقات|تحلیل بازار|نرخ|ارقام|نمودار|رشد|stats|statistics|percent|%|data|report|survey|market share/i.test(
      text
    )
  ) {
    return 'stats';
  }

  // 5. Testimonial / Review / Case Study
  if (
    /رضایت|مشتری|داستان تحول|تجربه کاربری|داستان موفقیت|نظرات|نقد و بررسی|نتایج دانش‌پذیران|قبل و بعد مشتری|testimonial|case study|review|success story|client/i.test(
      text
    )
  ) {
    return 'testimonial';
  }

  // 6. Educational / Step-by-Step / Tutorial (Default strong archetype for social carousels)
  if (
    /آموزش|چگونه|چطور|مرحله|گام|ترفند|راهنما|چک‌لیست|روش|تکنیک|اشتباه|راهکار|یادگیری|توسعه|tutorial|how to|guide|steps|tips|learn|checklist|strategy/i.test(
      text
    )
  ) {
    return 'educational';
  }

  return 'educational';
}

/**
 * Clean and upgrade final_cta slide content if it contains generic phrases
 */
function upgradeFinalCtaSlide(
  slide: any,
  archetype: ContentArchetype,
  topic: string,
  brandName?: string
): any {
  let headline = slide.headline || '';
  let subheadline = slide.subheadline || '';
  let ctaNotes = slide.ctaNotes || '';
  let ctaButtons = slide.ctaButtons || [];

  const genericHeadlineWords = ['اقدام نهایی', 'نتیجه‌گیری', 'پایان', 'نتیجه گیری', 'خاتمه', 'اسلاید آخر', 'جمع‌بندی', 'جمع بندی'];
  const isGenericHeadline = !headline || genericHeadlineWords.some((w) => headline.includes(w)) || headline.trim().length < 8;

  if (isGenericHeadline) {
    if (archetype === 'product') {
      headline = '🎁 فقط برای ۵۰ سفارش اول: ۴۰٪ تخفیف و ارسال رایگان!';
    } else if (archetype === 'comparison') {
      headline = '⚖️ انتخاب نهایی شما کدام است؟ ۱ یا ۲؟';
    } else if (archetype === 'quote') {
      headline = '✨ کدام بخش از این صحبت عمیق‌ترین تلنگر برای شما بود؟';
    } else if (archetype === 'stats') {
      headline = '📊 آماده‌اید کسب‌وکارتان را با این روند همگام کنید؟';
    } else if (archetype === 'testimonial') {
      headline = '🎯 می‌خواهید چنین نتیجه‌ای را در کسب‌وکارتان بسازید؟';
    } else {
      headline = '📥 چک‌لیست و فایل کامل این آموزش را می‌خواهید؟';
    }
  }

  const genericSubWords = ['دنبال کنید', 'فالو کنید', 'امیدوارم لذت', 'با تشکر'];
  const isGenericSubheadline = !subheadline || (genericSubWords.some((w) => subheadline.includes(w)) && subheadline.length < 30);

  if (isGenericSubheadline) {
    if (archetype === 'product') {
      subheadline = 'کلمه «تخفیف» را در دایرکت یا کامنت ارسال کنید تا لینک خرید ویژه بلافاصله برایتان فرستاده شود.';
    } else if (archetype === 'comparison') {
      subheadline = 'تجربه و دیدگاه شخصی خودت را در کامنت‌ها بنویس تا با هم گفتگو کنیم.';
    } else if (archetype === 'quote') {
      subheadline = 'برای دریافت روزانه این بینش‌ها و نکات توسعه فردی، این پست را ذخیره و پیج را همراهی کنید.';
    } else if (archetype === 'stats') {
      subheadline = 'برای دریافت گزارش کامل و مشاوره تخصصی ارتقای استراتژی در دایرکت پیام دهید.';
    } else if (archetype === 'testimonial') {
      subheadline = 'برای بررسی رایگان وضعیت فعلی و دریافت نقشه راه اختصاصی همین حالا پیام دهید.';
    } else {
      subheadline = 'کلمه «آموزش» را در کامنت‌ها بنویسید تا نسخه PDF و فایل‌های کاربردی در دایرکت برایتان ارسال شود.';
    }
  }

  // Ensure high-converting buttons
  if (!Array.isArray(ctaButtons) || ctaButtons.length === 0 || ctaButtons.every((b: any) => !b.label || b.label.length < 4)) {
    if (archetype === 'product') {
      ctaButtons = [
        { label: 'ثبت سفارش از لینک بایو 🛒', action: 'buy' },
        { label: 'ارسال کلمه تخفیف در دایرکت 💬', action: 'dm' },
      ];
    } else if (archetype === 'comparison') {
      ctaButtons = [
        { label: 'نظرت رو در کامنت‌ها بنویس 💬', action: 'comment' },
        { label: 'ارسال برای دوستان و همکاران 🚀', action: 'share' },
      ];
    } else if (archetype === 'quote') {
      ctaButtons = [
        { label: 'ارسال برای کسی که بهش نیاز داره 💌', action: 'share' },
        { label: 'ذخیره این تلنگر مهم 📌', action: 'save' },
      ];
    } else if (archetype === 'stats') {
      ctaButtons = [
        { label: 'دریافت مشاوره و بررسی تخصصی 📞', action: 'contact' },
        { label: 'سیو برای تحلیل‌های بعدی 💾', action: 'save' },
      ];
    } else if (archetype === 'testimonial') {
      ctaButtons = [
        { label: 'درخواست بررسی رایگان در دایرکت 💬', action: 'dm' },
        { label: 'مشاهده سایر نمونه‌کارها 🌟', action: 'portfolio' },
      ];
    } else {
      ctaButtons = [
        { label: 'کامنت کلمه «آموزش» برای فایل PDF 📥', action: 'comment' },
        { label: 'سیو برای اجرای گام‌به‌گام 💾', action: 'save' },
      ];
    }
  }

  if (!ctaNotes || ctaNotes.trim().length < 5) {
    if (archetype === 'product') {
      ctaNotes = '🎁 کد تخفیف ویژه: OFF40 | ارسال رایگان به سراسر کشور';
    } else if (archetype === 'comparison') {
      ctaNotes = '📌 این پست را ذخیره کنید تا موقع تصمیم‌گیری اشتباه نکنید';
    } else if (archetype === 'quote') {
      ctaNotes = '💭 شما کدام دیدگاه را ترجیح می‌دهید؟ برامون بنویسید';
    } else if (archetype === 'educational') {
      ctaNotes = '⚡ به تمام کامنت‌ها ظرف ۵ دقیقه در دایرکت پاسخ داده می‌شود';
    } else {
      ctaNotes = '⚡ با ذخیره این پست، هر زمان نیاز داشتید در دسترس است';
    }
  }

  return {
    ...slide,
    layout: 'final_cta',
    headline,
    subheadline,
    ctaButtons,
    ctaNotes,
  };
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
    archetype = 'auto',
    tone = 'engaging',
    customTone,
    customInstructions,
    targetAudience,
    slideCount = 5,
    platform = 'instagram',
    language = 'fa',
    allowedLayouts,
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

  // Build Archetype specific instructions
  let archetypeDirective = '';
  switch (archetype) {
    case 'product':
      archetypeDirective = `The topic is PRODUCT / OFFER / SERVICE focused.
- Structure: Hook Problem -> Product Introduction & Hero Specs (layout 'product_showcase') -> Detailed Features/Benefits (layout 'listicle_steps' or 'product_showcase') -> Customer Review/Transformation (layout 'testimonial_review' or 'before_after_comparison') -> Clear Purchase CTA (layout 'final_cta').
- Include realistic product features, price/discount, and enticing productBadge (e.g. 'پیشنهاد ویژه' or 'تخفیف محدود') on product_showcase slides.`;
      break;
    case 'comparison':
      archetypeDirective = `The topic is COMPARISON / VERSUS / BEFORE & AFTER focused.
- Structure: Hook Question -> Direct Side-by-Side Comparison (layout 'before_after_comparison' with comparisonLeft vs comparisonRight) -> Key Differences / Breakdown -> Pros & Cons / Verdict -> Decision CTA.
- Ensure comparisonLeft and comparisonRight have clear titles (e.g. 'روش سنتی' vs 'روش مدرن' or 'اشتباه رایج' vs 'راهکار درست') and 2-4 bullet points each.`;
      break;
    case 'quote':
      archetypeDirective = `The topic is QUOTE / PHILOSOPHY / MINDSET focused.
- Structure: Hook Headline -> Main Inspiring Quote (layout 'quote_thought' with quoteAuthor and quoteAuthorRole) -> Deeper Meaning & Analysis -> Practical Life/Work Lessons -> Reflection CTA.
- The quote must be poignant, authentic, and memorable.`;
      break;
    case 'educational':
      archetypeDirective = `The topic is EDUCATIONAL / STEP-BY-STEP / HOW-TO focused.
- Structure: Hook Promise -> Sequential Steps / Tips (layout 'listicle_steps') -> Detailed Techniques / Golden Rules -> Summary Checklist -> Action CTA.
- Each step in listItems must have an actionable title and concise explanation.`;
      break;
    case 'stats':
      archetypeDirective = `The topic is DATA / METRICS / RESEARCH REPORT focused.
- Structure: Surprising Hook -> Core Metric / Chart Data (layout 'stat_data' with statNumber, statLabel, statDescription) -> Cause Analysis -> Industry Impact -> Discussion CTA.`;
      break;
    case 'testimonial':
      archetypeDirective = `The topic is CASE STUDY / TESTIMONIAL / TRANSFORMATION focused.
- Structure: Hook Story -> Client Feedback & Rating (layout 'testimonial_review' with testimonialRating 1-5, testimonialClient, testimonialRole) -> The Solution Applied -> Results Achieved -> Consultation CTA.`;
      break;
    case 'storytelling':
      archetypeDirective = `The topic is STORYTELLING / NARRATIVE / JOURNEY focused.
- Structure: Dramatic Hook -> The Conflict / Challenge -> The Turning Point -> The Epiphany & Moral -> Discussion CTA.`;
      break;
    case 'custom':
    case 'auto':
    default:
      archetypeDirective = `INTELLIGENT TOPIC-LAYOUT ALIGNMENT (CRITICAL):
Analyze the user's topic carefully and select the layout flow that BEST matches the topic's true nature:
- If the topic is about buying/selling a product, gadget, service, or course: Use 'product_showcase' and product-focused slides.
- If the topic compares two things (A vs B, Do vs Don't, Old vs New): Use 'before_after_comparison'.
- If the topic is a famous quote, philosophy, or motivational thought: Use 'quote_thought'.
- If the topic is a guide, tutorial, list of tools, or steps: Use 'listicle_steps'.
- If the topic mentions percentages, market growth, or survey numbers: Use 'stat_data'.
- If the topic is a review, client story, or feedback: Use 'testimonial_review'.
- DO NOT mix random mismatched slide layouts (e.g. do NOT put a random product price in a philosophy quote post, and do NOT insert a random quote in a technical 5-step tutorial) unless it directly serves the narrative! Every slide must have a coherent, logical connection to the topic.`;
      break;
  }

  // Allowed layouts restriction if specified by user
  let allowedLayoutsDirective = '';
  if (allowedLayouts && allowedLayouts.length > 0) {
    allowedLayoutsDirective = `STRICT LAYOUT CONSTRAINT: The user has specified that ONLY the following middle slide layouts are permitted: ${JSON.stringify(allowedLayouts)}. Do not use any other layout types for middle slides.`;
  }

  // Tone of voice directive
  const activeTone = customTone?.trim()
    ? `Custom Voice Tone: "${customTone.trim()}". Strictly adopt this exact persona, vocabulary, formality, and emotional energy throughout all slides.`
    : `Tone: ${tone}.`;

  // Custom user instructions
  const customInstructionsDirective = customInstructions?.trim()
    ? `MANDATORY CUSTOM CONTENT & CONSTRAINTS:\nThe user has provided the following specific content instructions that MUST be included in the carousel:\n"${customInstructions.trim()}"\nMake sure to explicitly incorporate these specific facts, names, prices, bullet points, or instructions into the slide content.`
    : '';

  const systemInstruction = `You are an elite viral social media copywriter, visual storyteller, and carousel architect specializing in ${platform.toUpperCase()}, Instagram carousels, and LinkedIn document decks.
Your job is to generate a cohesive, logical, high-retention, high-converting ${slideCount}-slide carousel on the requested topic.

${archetypeDirective}
${allowedLayoutsDirective}
${activeTone}
${customInstructionsDirective}

Layout Architecture:
1. Slide 1 MUST be layout 'intro_hook': a high-impact, curiosity-driven, or value-promising headline with a relevant badgeText.
2. Middle slides (Slides 2 to ${slideCount - 1}): Pick only layout types that logically fit the topic and archetype:
   - 'listicle_steps' for actionable steps, tips, tools, or best practices with listItems (array of { id, title, description, highlight })
   - 'before_after_comparison' with comparisonLeft and comparisonRight for DO vs DONT, Before vs After, or Option A vs Option B
   - 'product_showcase' for products/offers with productPrice, productOldPrice, productBadge, productFeatures, productCtaText
   - 'stat_data' for impactful numbers with statNumber (e.g. '۸۵٪' or '$2.4M'), statLabel, statDescription, statPercent
   - 'quote_thought' for profound mindset shifts with quoteAuthor, quoteAuthorRole, subheadline
   - 'testimonial_review' for client feedback with testimonialRating (1-5), testimonialClient, testimonialRole
3. Last slide (Slide ${slideCount}) MUST be 'final_cta': a compelling call to action with relevant ctaButtons and engaging ctaNotes.
4. Language: ${isPersian ? 'Persian (Farsi) with modern, authentic, natural, fluent, and highly engaging Persian copywriting' : 'English with punchy, high-converting copywriting'}.

Return ONLY a valid JSON object matching this schema:
{
  "title": "Short descriptive project title",
  "caption": "Full engaging caption with emojis, bullet points, value summary, and call to action",
  "hashtags": ["hashtag1", "hashtag2", "hashtag3", "hashtag4", "hashtag5"],
  "slides": [
    {
      "id": "slide-1",
      "layout": "intro_hook",
      "badgeText": "برچسب موضوع",
      "headline": "تیتر جذاب و کنجکاوی‌برانگیز",
      "subheadline": "توضیح تکمیلی یا وعده ارزش اسلاید",
      "bodyText": "متن کوتاه در صورت نیاز"
    }
  ]
}`;

  const prompt = `Generate a cohesive ${slideCount}-slide carousel for ${platform.toUpperCase()} on the topic:
Topic: "${topic}"
${activeTone}
${targetAudience ? `Target Audience: ${targetAudience}` : ''}
${brandName ? `Brand / Author: ${brandName}` : ''}
${customInstructions ? `Special Instructions: ${customInstructions}` : ''}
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

    const { text } = await generateContentWithFallback(geminiAi, modelName, {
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
                  layout: {
                    type: Type.STRING,
                    enum: [
                      'intro_hook',
                      'listicle_steps',
                      'before_after_comparison',
                      'product_showcase',
                      'quote_thought',
                      'stat_data',
                      'testimonial_review',
                      'final_cta',
                    ],
                  },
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

    rawJson = text || '{}';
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

    const { text } = await generateContentWithFallback(geminiAi, modelName, {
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

    rawJson = text || '{}';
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

    const { modelUsed } = await generateContentWithFallback(geminiAi, model, {
      contents: 'Say OK in 1 word',
    });

    const latencyMs = Date.now() - startTime;

    return {
      success: true,
      provider: 'Google Gemini',
      model: modelUsed,
      latencyMs,
      message: `اتصال به Google Gemini با موفقیت برقرار شد (${modelUsed}) و مدل آماده به کار است.`,
    };
  }
}
