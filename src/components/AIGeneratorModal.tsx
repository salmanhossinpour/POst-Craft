import React, { useState } from 'react';
import { AIGenerateRequest, CarouselProject, Platform, AISettings, ContentArchetype, SlideLayoutType } from '../types';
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
  HelpCircle,
  ShoppingBag,
  Scale,
  Quote,
  GraduationCap,
  BarChart3,
  Star,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  FileText,
  SlidersHorizontal
} from 'lucide-react';
import { COLOR_PALETTES } from '../data/palettes';

interface AIGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerated: (project: CarouselProject) => void;
  aiSettings?: AISettings;
  onOpenAiSettings?: () => void;
}

interface TopicPresetItem {
  text: string;
  archetype: ContentArchetype;
  tone: string;
  badge: string;
}

const CATEGORIZED_PRESETS: TopicPresetItem[] = [
  {
    badge: '🛍️ محصولی',
    text: 'معرفی ساعت هوشمند پرو مکس با ۴۰٪ تخفیف افتتاحیه و ارسال رایگان',
    archetype: 'product',
    tone: 'sales',
  },
  {
    badge: '⚖️ مقایسه‌ای',
    text: 'مقایسه کارمندی و فریلنسری: کدام یک در سال ۲۰۲۶ درآمد و آزادی بیشتری دارد؟',
    archetype: 'comparison',
    tone: 'engaging',
  },
  {
    badge: '💬 نقل‌قول',
    text: '۳ درس ماندگار و نقل‌قول متحول‌کننده از استیو جابز درباره تمرکز و نوآوری',
    archetype: 'quote',
    tone: 'storytelling',
  },
  {
    badge: '🎓 آموزشی',
    text: '۵ اشتباه مرگبار در راه‌اندازی پیج فروشگاهی و چک‌لیست اصلاح آن',
    archetype: 'educational',
    tone: 'educational',
  },
  {
    badge: '📊 آماری',
    text: 'چرا ۸۵٪ از کمپین‌های تبلیغاتی شکست می‌خورند؟ آمار و راهکار حل آن',
    archetype: 'stats',
    tone: 'professional',
  },
];

const ARCHETYPE_OPTIONS: { id: ContentArchetype; label: string; icon: any; desc: string }[] = [
  {
    id: 'auto',
    label: '🤖 انتخاب هوشمند هوش مصنوعی',
    icon: Sparkles,
    desc: 'تشخیص خودکار بهترین ساختار بر اساس موضوع شما (بدون تداخل و بی‌ربطی)',
  },
  {
    id: 'product',
    label: '🛍️ معرفی و فروش محصول / خدمت',
    icon: ShoppingBag,
    desc: 'تمرکز بر ویژگی‌ها، قیمت، پیشنهاد ویژه، مزایا و خرید',
  },
  {
    id: 'comparison',
    label: '⚖️ مقایسه، تحلیل و قبل / بعد',
    icon: Scale,
    desc: 'بررسی جانبی، مقایسه روش درست و غلط، مزایا و معایب',
  },
  {
    id: 'quote',
    label: '💬 نقل‌قول، تفکر و نگرش',
    icon: Quote,
    desc: 'سخن بزرگان، بررسی عمیق مفهوم، پیام کلیدی و تحول فکری',
  },
  {
    id: 'educational',
    label: '🎓 آموزشی و قدم‌به‌قدم',
    icon: GraduationCap,
    desc: 'نکات کاربردی، چک‌لیست مراحل، ترفندها و راهنمای عملی',
  },
  {
    id: 'stats',
    label: '📊 آمار، ارقام و گزارش',
    icon: BarChart3,
    desc: 'تحلیل داده‌ها، نمودارها، درصدها و نتیجه‌گیری',
  },
  {
    id: 'testimonial',
    label: '⭐ نقد و رضایت مشتری',
    icon: Star,
    desc: 'تجربه کاربر، داستان تحول، امتیاز و اثبات اجتماعی',
  },
  {
    id: 'custom',
    label: '🎨 سفارشی (انتخاب دستی ساختارها)',
    icon: SlidersHorizontal,
    desc: 'تعیین دقیق ساختارها و اسلایدهای مجاز توسط شما',
  },
];

const AVAILABLE_LAYOUTS: { id: SlideLayoutType; label: string; icon: string }[] = [
  { id: 'listicle_steps', label: '📑 لیست و مراحل', icon: '📝' },
  { id: 'before_after_comparison', label: '⚖️ مقایسه قبل / بعد', icon: '⚖️' },
  { id: 'product_showcase', label: '🛍️ معرفی محصول و قیمت', icon: '🏷️' },
  { id: 'quote_thought', label: '💬 نقل‌قول و سخن بزرگان', icon: '💭' },
  { id: 'stat_data', label: '📊 آمار، ارقام و درصد', icon: '📈' },
  { id: 'testimonial_review', label: '⭐ رضایت مشتری و امتیاز', icon: '🌟' },
];

function getSuggestedArchetype(topicText: string): ContentArchetype {
  const text = (topicText || '').toLowerCase();
  if (
    /تخفیف|قیمت|خرید|فروش|محصول|ساعت|کفش|هدفون|لباس|گوشی|کالا|پیشنهاد ویژه|ارسال رایگان|کد تخفیف|خرید آنلاین|معرفی ساعت|معرفی محصول|فروشگاه|خرید فوری|sale|discount|price|buy|product|shop|store|offer|deal|ecommerce/i.test(
      text
    )
  ) {
    return 'product';
  }
  if (
    /مقایسه|در برابر|تفاوت|فرق|کدام یک|کدوم| یا |vs\b|versus|difference|compare|comparison|بررسی مقایسه|مزایا و معایب|قبل و بعد/i.test(
      text
    )
  ) {
    return 'comparison';
  }
  if (
    /نقل[\s‌-]?قول|سخن|حکمت|سخنان|استیو جابز|انیشتین|ایلان ماسک|بیل گیتس|تفکر|نگرش|فلسفه|جمله ماندگار|درس زندگی|اندیشه|بزرگان|quote|mindset|philosophy|wisdom|saying|steve jobs/i.test(
      text
    )
  ) {
    return 'quote';
  }
  if (
    /آمار|درصد|گزارش|تحقیقات|تحلیل بازار|نرخ|ارقام|نمودار|رشد|stats|statistics|percent|%|data|report|survey|market share/i.test(
      text
    )
  ) {
    return 'stats';
  }
  if (
    /رضایت|مشتری|داستان تحول|تجربه کاربری|داستان موفقیت|نظرات|نقد و بررسی|نتایج دانش‌پذیران|قبل و بعد مشتری|testimonial|case study|review|success story|client/i.test(
      text
    )
  ) {
    return 'testimonial';
  }
  if (
    /آموزش|چگونه|چطور|مرحله|گام|ترفند|راهنما|چک‌لیست|روش|تکنیک|اشتباه|راهکار|یادگیری|توسعه|tutorial|how to|guide|steps|tips|learn|checklist|strategy/i.test(
      text
    )
  ) {
    return 'educational';
  }
  return 'educational';
}

export const AIGeneratorModal: React.FC<AIGeneratorModalProps> = ({
  isOpen,
  onClose,
  onGenerated,
  aiSettings,
  onOpenAiSettings,
}) => {
  const [topic, setTopic] = useState('');
  const [archetype, setArchetype] = useState<ContentArchetype>('auto');
  const [tone, setTone] = useState<string>('engaging');
  const [isCustomTone, setIsCustomTone] = useState(false);
  const [customTone, setCustomTone] = useState('');
  const [customInstructions, setCustomInstructions] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [slideCount, setSlideCount] = useState<number>(5);
  const [platform, setPlatform] = useState<Platform>('instagram');
  const [language, setLanguage] = useState<'fa' | 'en'>('fa');
  const [brandName, setBrandName] = useState('');
  const [allowedLayouts, setAllowedLayouts] = useState<SlideLayoutType[]>([
    'listicle_steps',
    'before_after_comparison',
    'product_showcase',
    'quote_thought',
    'stat_data',
    'testimonial_review',
  ]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const isUsingOpenRouter = aiSettings?.provider === 'openrouter';
  const activeModelDisplay = isUsingOpenRouter
    ? `OpenRouter: ${aiSettings?.openrouterModel || 'deepseek/deepseek-chat'}`
    : `Google Gemini: ${aiSettings?.geminiModel || 'gemini-3.7-flash'}`;

  const toggleLayout = (layoutId: SlideLayoutType) => {
    if (allowedLayouts.includes(layoutId)) {
      if (allowedLayouts.length === 1) return; // keep at least 1
      setAllowedLayouts(allowedLayouts.filter((l) => l !== layoutId));
    } else {
      setAllowedLayouts([...allowedLayouts, layoutId]);
    }
  };

  const handleApplyPreset = (item: TopicPresetItem) => {
    setTopic(item.text);
    setArchetype(item.archetype);
    setTone(item.tone);
    setIsCustomTone(false);
  };

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('لطفاً موضوع یا ایده پست اسلایدی را وارد کنید.');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const requestBody: AIGenerateRequest = {
        topic: topic.trim(),
        archetype,
        tone: isCustomTone && customTone.trim() ? 'custom' : tone,
        customTone: isCustomTone && customTone.trim() ? customTone.trim() : undefined,
        customInstructions: customInstructions.trim() || undefined,
        targetAudience: targetAudience.trim() || undefined,
        slideCount,
        platform,
        language,
        brandName: brandName.trim() || undefined,
        allowedLayouts: archetype === 'custom' ? allowedLayouts : undefined,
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

      // Determine default palette based on tone/archetype/platform
      let selectedPalette = COLOR_PALETTES[0]; // dark-luxury
      if (archetype === 'product' || tone === 'sales') selectedPalette = COLOR_PALETTES[3]; // crimson-sales
      else if (platform === 'linkedin') selectedPalette = COLOR_PALETTES[1]; // neo-indigo
      else if (archetype === 'educational' || tone === 'educational') selectedPalette = COLOR_PALETTES[2]; // emerald-trust
      else if (archetype === 'quote') selectedPalette = COLOR_PALETTES[4]; // amber-warm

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
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-5 sm:p-6 space-y-5 shadow-2xl relative my-auto max-h-[94vh] overflow-y-auto custom-scrollbar">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3.5 sticky top-0 bg-slate-900/95 backdrop-blur-sm z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-fuchsia-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base sm:text-lg text-slate-100 flex items-center gap-2">
                <span>تولید هوشمند سناریو و اسلاید با هوش مصنوعی</span>
              </h2>
              <p className="text-xs text-slate-400">طراحی ساختار هدفمند بر اساس نوع محتوا، محصول، نقل‌قول یا مقایسه</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Active AI Engine Banner */}
        <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            {isUsingOpenRouter ? (
              <Globe className="w-4 h-4 text-purple-400 shrink-0" />
            ) : (
              <Zap className="w-4 h-4 text-amber-400 shrink-0" />
            )}
            <div className="min-w-0">
              <span className="text-[11px] text-slate-400 block">موتور هوش مصنوعی:</span>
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
              <span>تنظیمات مدل</span>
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
                <span>بررسی کلید API و تنظیمات</span>
              </button>
            )}
          </div>
        )}

        {/* 1. Topic Input & Presets */}
        <div className="space-y-2.5">
          <label className="text-xs font-bold text-slate-200 flex items-center justify-between">
            <span>موضوع یا ایده پست اسلایدی: <span className="text-rose-400">*</span></span>
            <span className="text-[11px] text-slate-500 font-normal">واضح و با جزییات بنویسید</span>
          </label>
          <textarea
            rows={2}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="مثال: معرفی هدفون بی‌سیم نویز کنسلینگ با قیمت ویژه، یا مقایسه فریلنسری با کارمندی، یا ۳ نقل‌قول کلیدی..."
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-3.5 text-xs sm:text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 resize-none font-medium leading-relaxed"
          />

          {/* Quick Presets */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center gap-1 text-[11px] text-slate-400">
              <Lightbulb className="w-3 h-3 text-amber-400" />
              <span>نمونه‌های آماده با ساختار تفکیک‌شده:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIZED_PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyPreset(p)}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-950/80 hover:bg-indigo-950/50 text-slate-300 hover:text-indigo-300 border border-slate-800 hover:border-indigo-500/40 transition-colors text-right cursor-pointer flex items-center gap-1.5"
                >
                  <span className="text-[10px] opacity-80">{p.badge}</span>
                  <span className="truncate max-w-[200px] sm:max-w-xs">{p.text}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Content Archetype Selector */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-200 block">
              هدف و قالب ساختاری اسلایدها (Archetype):
            </label>
            {topic.trim().length > 3 && (
              <span className="text-[11px] text-indigo-400 font-medium flex items-center gap-1">
                <span>🎯 تشخیص خودکار:</span>
                <span className="font-bold underline">
                  {ARCHETYPE_OPTIONS.find((o) => o.id === getSuggestedArchetype(topic))?.label || 'آموزشی'}
                </span>
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {ARCHETYPE_OPTIONS.map((opt) => {
              const isSelected = archetype === opt.id;
              const IconComp = opt.icon;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setArchetype(opt.id)}
                  className={`p-3 rounded-2xl border text-right transition-all cursor-pointer flex items-start gap-2.5 ${
                    isSelected
                      ? 'bg-gradient-to-l from-indigo-950/80 to-slate-900 border-indigo-500 text-slate-100 shadow-md shadow-indigo-950/50 ring-1 ring-indigo-500/40'
                      : 'bg-slate-950/60 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    <IconComp className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-xs flex items-center justify-between">
                      <span>{opt.label}</span>
                      {isSelected && <CheckCircle className="w-3.5 h-3.5 text-indigo-400 shrink-0" />}
                    </div>
                    <p className="text-[10.5px] text-slate-400 mt-0.5 leading-snug">{opt.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Layout Selection (Visible when archetype === 'custom') */}
        {archetype === 'custom' && (
          <div className="p-3.5 rounded-2xl bg-indigo-950/20 border border-indigo-500/30 space-y-2">
            <span className="text-xs font-bold text-indigo-300 block">
              ساختارهای مجاز برای اسلایدهای میانی را انتخاب کنید:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {AVAILABLE_LAYOUTS.map((layout) => {
                const checked = allowedLayouts.includes(layout.id);
                return (
                  <button
                    key={layout.id}
                    type="button"
                    onClick={() => toggleLayout(layout.id)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-medium border flex items-center gap-2 transition-all cursor-pointer ${
                      checked
                        ? 'bg-indigo-600/30 border-indigo-500 text-indigo-200 font-bold'
                        : 'bg-slate-950/80 border-slate-800 text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <span>{layout.icon}</span>
                    <span className="truncate">{layout.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. Tone of Voice & Custom Tone */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-200">لحن نگارش و نگارش محتوا:</label>
            <button
              type="button"
              onClick={() => setIsCustomTone(!isCustomTone)}
              className={`text-[11px] font-bold px-2 py-0.5 rounded-lg border transition-colors cursor-pointer ${
                isCustomTone
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200 border-slate-700'
              }`}
            >
              {isCustomTone ? '✓ لحن سفارشی فعال' : '+ لحن کاستوم و دلخواه'}
            </button>
          </div>

          {!isCustomTone ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'engaging', label: '🔥 پرانرژی و ویروسی' },
                { id: 'educational', label: '🎓 آموزشی و گام‌به‌گام' },
                { id: 'sales', label: '🛍️ فروشگاهی و آفر' },
                { id: 'professional', label: '💼 رسمی و شرکتی' },
                { id: 'storytelling', label: '📖 داستانی و الهام‌بخش' },
                { id: 'casual', label: '💬 صمیمی و خودمانی' },
                { id: 'humorous', label: '🎭 طنز و کنایه‌دار' },
                { id: 'minimal', label: '✨ مینیمال و فلسفی' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTone(t.id)}
                  className={`py-2 px-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer text-center truncate ${
                    tone === t.id
                      ? 'bg-indigo-600/30 border-indigo-500 text-indigo-200 shadow-sm'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-1.5">
              <input
                type="text"
                value={customTone}
                onChange={(e) => setCustomTone(e.target.value)}
                placeholder="مثال: کاملاً عامیانه، صمیمی، همراه با اصطلاحات بازار و ایجاد حس هیجان و فوریت تخفیف..."
                className="w-full bg-slate-950 border border-indigo-500/50 rounded-xl p-2.5 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-400"
              />
              <p className="text-[10.5px] text-indigo-400/80">
                هوش مصنوعی تمامی اسلایدها و تیترها را با این لحن دقیق بازنویسی می‌کند.
              </p>
            </div>
          )}
        </div>

        {/* 4. Custom Content / Instructions */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-200 flex items-center justify-between">
            <span>نکات کلیدی، قیمت‌ها یا محتوای کاستوم (اختیاری):</span>
            <span className="text-[11px] text-slate-500 font-normal">جزییاتی که باید حتماً ذکر شوند</span>
          </label>
          <textarea
            rows={2}
            value={customInstructions}
            onChange={(e) => setCustomInstructions(e.target.value)}
            placeholder="مثال: قیمت محصول ۱,۲۰۰,۰۰۰ تومان، تخفیف ۳۰٪ با کد OFF30، نقل‌قول حتماً از بیل گیتس باشد، در اسلاید پایانی دعوت به دانلود کتابچه شود..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 resize-none font-medium leading-relaxed"
          />
        </div>

        {/* 5. Slide Count & Platform */}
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
        </div>

        {/* 6. Language, Brand, & Target Audience (Expandable/Advanced) */}
        <div className="border-t border-slate-800/80 pt-3">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-xs text-slate-400 hover:text-slate-200 font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            {showAdvanced ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>تنظیمات تکمیلی (نام برند، مخاطب هدف و زبان)</span>
          </button>

          {showAdvanced && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-300 block">زبان محتوا:</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 cursor-pointer"
                >
                  <option value="fa">🇮🇷 فارسی</option>
                  <option value="en">🇺🇸 English</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-300 block">نام برند / پیج:</label>
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="مثال: دیجی‌شاپ"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-300 block">مخاطبان هدف:</label>
                <input
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  placeholder="مثال: صاحبان کسب‌وکار، دانشجویان"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          )}
        </div>

        {/* Generate Button */}
        <div className="pt-2 sticky bottom-0 bg-slate-900/95 backdrop-blur-sm pb-1">
          <button
            onClick={handleGenerate}
            disabled={isLoading || !topic.trim()}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-extrabold text-sm shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>هوش مصنوعی در حال پردازش و خلق اسلایدهای هدفمند...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                <span>ساخت خودکار {slideCount} اسلاید هوشمند</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};


