import React, { useState } from 'react';
import { AIGenerateRequest, CarouselProject, Platform, AISettings } from '../types';
import { 
  Sparkles, 
  Wand2, 
  Loader2, 
  Instagram, 
  Linkedin, 
  Twitter, 
  Layers, 
  Sliders, 
  Target, 
  CheckCircle,
  Lightbulb,
  Settings2,
  Globe,
  Zap,
  HelpCircle
} from 'lucide-react';
import { COLOR_PALETTES } from '../data/palettes';

interface AIGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerated: (project: CarouselProject) => void;
  aiSettings?: AISettings;
  onOpenAiSettings?: () => void;
}

const TOPIC_PRESETS = [
  '۵ اشتباه مرگبار در راه‌اندازی فروشگاه آنلاین و راهکارهای حل آن',
  'راهنمای جامع افزایش فروش با هوش مصنوعی در سال ۲۰۲۶',
  'معرفی محصول ساعت هوشمند پرو مکس با ۴۰٪ تخفیف افتتاحیه',
  'مقایسه کارمندی و فریلنسری: کدام یک در سال ۲۰۲۶ بهتر است؟',
  '۳ نقل قول متحول‌کننده از استیو جابز درباره تمرکز و نوآوری',
  'چک‌لیست ۱۰ مرحله‌ای تولید محتوای ویروسی در اینستاگرام',
];

export const AIGeneratorModal: React.FC<AIGeneratorModalProps> = ({
  isOpen,
  onClose,
  onGenerated,
  aiSettings,
  onOpenAiSettings,
}) => {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState<AIGenerateRequest['tone']>('engaging');
  const [targetAudience, setTargetAudience] = useState('');
  const [slideCount, setSlideCount] = useState<number>(5);
  const [platform, setPlatform] = useState<Platform>('instagram');
  const [language, setLanguage] = useState<'fa' | 'en'>('fa');
  const [brandName, setBrandName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const isUsingOpenRouter = aiSettings?.provider === 'openrouter';
  const activeModelDisplay = isUsingOpenRouter
    ? `OpenRouter: ${aiSettings?.openrouterModel || 'deepseek/deepseek-chat'}`
    : `Google Gemini: ${aiSettings?.geminiModel || 'gemini-3.7-flash'}`;

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('لطفاً موضوع پست اسلایدی را وارد کنید.');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const requestBody: AIGenerateRequest = {
        topic: topic.trim(),
        tone,
        targetAudience: targetAudience.trim() || undefined,
        slideCount,
        platform,
        language,
        brandName: brandName.trim() || undefined,
        aiSettings,
      };

      const response = await fetch('/api/ai/generate-carousel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.details || errorData.error || 'خطا در ارتباط با هوش مصنوعی');
      }

      const generatedData = await response.json();

      // Determine default palette based on tone/platform
      let selectedPalette = COLOR_PALETTES[0]; // dark-luxury
      if (tone === 'sales') selectedPalette = COLOR_PALETTES[3]; // crimson-sales
      else if (platform === 'linkedin') selectedPalette = COLOR_PALETTES[1]; // neo-indigo
      else if (tone === 'educational') selectedPalette = COLOR_PALETTES[2]; // emerald-trust

      const newProject: CarouselProject = {
        id: `carousel-${Date.now()}`,
        title: generatedData.title || topic,
        topic: topic,
        platform,
        aspectRatio: platform === 'twitter' ? '1:1' : '4:5',
        fontFamily: language === 'fa' ? 'vazir' : 'outfit',
        palette: selectedPalette,
        bgStyle: 'gradient_mesh',
        direction: language === 'fa' ? 'rtl' : 'ltr',
        brandKit: {
          name: brandName.trim() || (language === 'fa' ? 'برند شما' : 'Your Brand'),
          handle: '@yourbrand',
          website: 'yourbrand.com',
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
          showOnSlides: true,
          position: 'bottom',
          showPageNumbers: true,
          showSwipeIndicator: true,
        },
        slides: generatedData.slides || [],
        caption: generatedData.caption,
        hashtags: generatedData.hashtags,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      onGenerated(newProject);
      onClose();
    } catch (err: any) {
      console.error('AI Generation Error:', err);
      setError(err.message || 'خطا در تولید اسلایدها با هوش مصنوعی. لطفاً مجدداً امتحان کنید.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 space-y-5 shadow-2xl relative my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base sm:text-lg text-slate-100 flex items-center gap-2">
                <span>تولید خودکار اسلاید با هوش مصنوعی</span>
              </h2>
              <p className="text-xs text-slate-400">موضوع دلخواهتان را بنویسید تا سناریوی کامل اسلایدها طراحی شود</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Active AI Engine Banner & Switcher */}
        <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            {isUsingOpenRouter ? (
              <Globe className="w-4 h-4 text-purple-400 shrink-0" />
            ) : (
              <Zap className="w-4 h-4 text-amber-400 shrink-0" />
            )}
            <div className="min-w-0">
              <span className="text-[11px] text-slate-400 block">مدل فعال:</span>
              <span className="font-bold text-slate-200 truncate block font-mono text-[11px]">
                {activeModelDisplay}
              </span>
            </div>
          </div>
          {onOpenAiSettings && (
            <button
              type="button"
              onClick={onOpenAiSettings}
              className="px-2.5 py-1.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 hover:text-indigo-200 border border-indigo-500/30 font-bold text-[11px] flex items-center gap-1 cursor-pointer transition-colors shrink-0"
            >
              <Settings2 className="w-3.5 h-3.5" />
              <span>تغییر مدل / راهنما</span>
            </button>
          )}
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3 bg-red-950/60 border border-red-500/40 rounded-2xl text-xs text-red-200 leading-relaxed space-y-2">
            <p>{error}</p>
            {onOpenAiSettings && (
              <button
                type="button"
                onClick={onOpenAiSettings}
                className="text-[11px] font-bold text-indigo-300 underline hover:text-indigo-200 flex items-center gap-1 cursor-pointer"
              >
                <HelpCircle className="w-3 h-3" />
                <span>تنظیم کلید API و مشاهده راهنما</span>
              </button>
            )}
          </div>
        )}

        {/* Topic Input & Presets */}
        <div className="space-y-2.5">
          <label className="text-xs font-bold text-slate-200 block">
            موضوع یا ایده پست اسلایدی: <span className="text-rose-400">*</span>
          </label>
          <textarea
            rows={2}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="مثال: ۵ تکنیک کاربردی روانشناسی برای فروش بیشتر و افزایش سود در اینستاگرام..."
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-3.5 text-xs sm:text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 resize-none font-medium leading-relaxed"
          />

          {/* Quick Presets */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center gap-1 text-[11px] text-slate-400">
              <Lightbulb className="w-3 h-3 text-amber-400" />
              <span>موضوعات پیشنهادی آماده:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {TOPIC_PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setTopic(p)}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-950/80 hover:bg-indigo-950/50 text-slate-300 hover:text-indigo-300 border border-slate-800 hover:border-indigo-500/40 transition-colors text-right cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Configurations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Platform */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 block">شبکه اجتماعی هدف:</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPlatform('instagram')}
                className={`py-2 px-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  platform === 'instagram'
                    ? 'bg-gradient-to-r from-pink-600/20 to-purple-600/20 border-pink-500 text-pink-300 shadow-sm'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>اینستاگرام</span>
              </button>

              <button
                type="button"
                onClick={() => setPlatform('linkedin')}
                className={`py-2 px-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  platform === 'linkedin'
                    ? 'bg-blue-600/20 border-blue-500 text-blue-300 shadow-sm'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>لینکدین</span>
              </button>

              <button
                type="button"
                onClick={() => setPlatform('twitter')}
                className={`py-2 px-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  platform === 'twitter'
                    ? 'bg-sky-600/20 border-sky-500 text-sky-300 shadow-sm'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Twitter className="w-3.5 h-3.5" />
                <span>توییتر / X</span>
              </button>
            </div>
          </div>

          {/* Tone */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 block">لحن نگارش و محتوا:</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="engaging">🔥 جذاب، پرانرژی و ویروسی</option>
              <option value="educational">🎓 آموزشی، آموزنده و گام‌به‌گام</option>
              <option value="sales">🛍️ فروشگاهی، متقاعدکننده و با آفر تخفیف</option>
              <option value="professional">💼 شرکتی، تحلیلی و مدیریتی</option>
              <option value="storytelling">📖 داستانی، الهام‌بخش و احساسی</option>
              <option value="minimal">✨ مینیمال، خلاصه و متفکرانه</option>
            </select>
          </div>

          {/* Slide Count */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span>تعداد اسلایدها:</span>
              <span className="font-mono text-indigo-400 font-extrabold">{slideCount} اسلاید</span>
            </div>
            <div className="flex items-center gap-3 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <input
                type="range"
                min="3"
                max="10"
                value={slideCount}
                onChange={(e) => setSlideCount(parseInt(e.target.value, 10))}
                className="w-full accent-indigo-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Language & Brand */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 block">زبان و نام برند (اختیاری):</label>
            <div className="flex gap-2">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="w-24 bg-slate-950 border border-slate-800 rounded-xl px-2 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="fa">🇮🇷 فارسی</option>
                <option value="en">🇺🇸 English</option>
              </select>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="نام برند یا پیج شما"
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <div className="pt-2">
          <button
            onClick={handleGenerate}
            disabled={isLoading || !topic.trim()}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-extrabold text-sm shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>هوش مصنوعی در حال خلق اسلایدها و سناریو...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                <span>ساخت خودکار {slideCount} اسلاید با هوش مصنوعی</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

