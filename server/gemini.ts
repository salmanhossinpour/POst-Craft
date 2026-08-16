import { GoogleGenAI, Type } from '@google/genai';
import { AIGenerateRequest, SlideContent, SlideLayoutType } from '../src/types';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

export async function generateCarouselContent(params: AIGenerateRequest): Promise<{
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
  } = params;

  const isPersian = language === 'fa';

  const systemInstruction = `You are a world-class viral social media carousel designer, copywriter, and marketing strategist specializing in ${platform.toUpperCase()}, Instagram carousels, LinkedIn document decks, and Twitter/X slide breakdowns.
Your job is to generate a high-retention, high-converting ${slideCount}-slide carousel on the requested topic.

Guidelines:
1. First slide (Slide 1) MUST be an 'intro_hook': a powerful attention-grabbing hook with curiosity or high value promise, badge text, and compelling subtitle.
2. Middle slides (Slides 2 to ${slideCount - 1}) must use a rich variety of layouts suitable for the topic:
   - 'listicle_steps' for actionable steps, tips, tools, or best practices with clear title and concise description
   - 'before_after_comparison' for DO vs DONT, Before vs After, or Product comparison
   - 'product_showcase' for e-commerce products, sales promotions, pricing, and features
   - 'stat_data' for impactful numbers, percentages, or research data
   - 'quote_thought' for powerful mindset shifts, philosophy, or memorable wisdom
   - 'testimonial_review' for client feedback, social proof, or ratings
3. Last slide (Slide ${slideCount}) MUST be a 'final_cta': a call-to-action slide asking the audience to Save, Share, Comment, Follow, or Order.
4. Language: ${isPersian ? 'Persian (Farsi) with natural, fluent, engaging vocabulary' : 'English with sharp, punchy phrasing'}.
5. Also provide an engaging caption with line breaks and 5-10 relevant trending hashtags (without the # symbol in the array).`;

  const prompt = `Generate a ${slideCount}-slide social media carousel about:
Topic: "${topic}"
Tone: ${tone}
${targetAudience ? `Target Audience: ${targetAudience}` : ''}
${brandName ? `Brand / Author: ${brandName}` : ''}
Target Platform: ${platform}`;

  const response = await ai.models.generateContent({
    model: 'gemini-3.7-flash',
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: {
            type: Type.STRING,
            description: 'Short descriptive title for this carousel project',
          },
          caption: {
            type: Type.STRING,
            description: 'Full engaging caption ready to copy-paste with emojis and call to action',
          },
          hashtags: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Relevant hashtags (words without #)',
          },
          slides: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                layout: {
                  type: Type.STRING,
                  description: 'Layout type: intro_hook, listicle_steps, quote_thought, before_after_comparison, product_showcase, stat_data, testimonial_review, final_cta',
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

  const parsed = JSON.parse(response.text || '{}');
  
  // Format and ensure valid IDs for all slides
  const formattedSlides: SlideContent[] = (parsed.slides || []).map((slide: any, index: number) => ({
    ...slide,
    id: slide.id || `slide-${Date.now()}-${index}`,
    layout: (slide.layout as SlideLayoutType) || (index === 0 ? 'intro_hook' : index === parsed.slides.length - 1 ? 'final_cta' : 'listicle_steps'),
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

export async function enhanceSlideTextWithAI(prompt: string, currentSlide: SlideContent, language: 'fa' | 'en'): Promise<SlideContent> {
  const isPersian = language === 'fa';
  const response = await ai.models.generateContent({
    model: 'gemini-3.7-flash',
    contents: `User instruction: "${prompt}"
Current Slide Content JSON: ${JSON.stringify(currentSlide)}
Rewrite or enhance the slide content in ${isPersian ? 'Persian (Farsi)' : 'English'} according to the instruction. Return the updated slide object JSON.`,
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

  const parsed = JSON.parse(response.text || '{}');
  return {
    ...currentSlide,
    ...parsed,
  };
}
