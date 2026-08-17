import React, { useState, useEffect, useRef } from 'react';
import { SlideContent, SlideLayoutType, AISettings } from '../types';
import { 
  Sparkles, 
  Plus, 
  Trash2, 
  Image, 
  ShoppingBag, 
  Quote, 
  ListOrdered, 
  Scale, 
  TrendingUp, 
  Star, 
  Megaphone,
  Layers,
  Wand2,
  CheckCircle2,
  XCircle,
  Loader2,
  Settings2,
  HelpCircle,
  Upload,
  ClipboardPaste,
  SlidersHorizontal,
  ImageIcon
} from 'lucide-react';

interface SlideEditorProps {
  slide: SlideContent;
  index: number;
  totalSlides: number;
  onUpdateSlide: (updated: SlideContent) => void;
  onDeleteSlide?: () => void;
  onDuplicateSlide?: () => void;
  aiSettings?: AISettings;
  onOpenAiSettings?: () => void;
}

const LAYOUT_OPTIONS: { type: SlideLayoutType; labelFa: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { type: 'intro_hook', labelFa: 'قلاب / شروع جذاب', icon: Megaphone },
  { type: 'listicle_steps', labelFa: 'مراحل و لیست موارد', icon: ListOrdered },
  { type: 'product_showcase', labelFa: 'محصول و فروشگاهی', icon: ShoppingBag },
  { type: 'before_after_comparison', labelFa: 'مقایسه و درست/غلط', icon: Scale },
  { type: 'stat_data', labelFa: 'آمار و نمودار داده', icon: TrendingUp },
  { type: 'quote_thought', labelFa: 'نقل قول و جمله قصار', icon: Quote },
  { type: 'testimonial_review', labelFa: 'رضایت مشتری / نظر', icon: Star },
  { type: 'final_cta', labelFa: 'کال تو اکشن / پایانی', icon: Layers },
];

const PRESET_PRODUCT_IMAGES = [
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&auto=format&fit=crop&q=80',
];

export const SlideEditor: React.FC<SlideEditorProps> = ({
  slide,
  index,
  totalSlides,
  onUpdateSlide,
  onDeleteSlide,
  onDuplicateSlide,
  aiSettings,
  onOpenAiSettings,
}) => {
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [showAiModal, setShowAiModal] = useState(false);

  const handleLayoutChange = (layout: SlideLayoutType) => {
    let updated = { ...slide, layout };

    // Initialize layout-specific structures if not existing
    if (layout === 'listicle_steps' && (!updated.listItems || updated.listItems.length === 0)) {
      updated.listItems = [
        { id: `item-1`, title: 'مورد اول: تعریف دقیق هدف', description: 'توضیحات کوتاه و کاربردی درباره این مورد', highlight: 'مهم' },
        { id: `item-2`, title: 'مورد دوم: اجرای پیوسته', description: 'استمرار روزانه ضامن موفقیت نهایی است', highlight: 'راهکار' },
      ];
    }
    if (layout === 'product_showcase' && !updated.productPrice) {
      updated.productPrice = '۱,۲۵۰,۰۰۰ تومان';
      updated.productOldPrice = '۱,۹۰۰,۰۰۰ تومان';
      updated.productBadge = '۳۵٪ تخفیف ویژه';
      updated.productImageUrl = PRESET_PRODUCT_IMAGES[0];
      updated.productFeatures = ['ارسال سریع و رایگان', 'گارانتی اصالت کالا', 'ضمانت بازگشت ۷ روزه'];
      updated.productCtaText = 'سفارش در دایرکت';
    }
    if (layout === 'before_after_comparison' && !updated.comparisonLeft) {
      updated.comparisonLeft = {
        title: 'روش نامناسب',
        badge: 'اشتباه ❌',
        type: 'negative',
        items: ['تمرکز بدون برنامه‌ریزی', 'عدم پیگیری نتایج', 'اتلاف انرژی'],
      };
      updated.comparisonRight = {
        title: 'روش استاندارد',
        badge: 'صحیح ✅',
        type: 'positive',
        items: ['استفاده از هوش مصنوعی', 'زمان‌بندی منظم پست‌ها', 'رشد ۳ برابری'],
      };
    }
    if (layout === 'stat_data' && !updated.statNumber) {
      updated.statNumber = '۸۵٪';
      updated.statLabel = 'رشد تعامل مخاطبان';
      updated.statPercent = 85;
      updated.statDescription = 'طبق آمار پست‌های اسلایدی بیشترین نرخ اشتراک‌گذاری و ذخیره را دارند.';
    }
    if (layout === 'testimonial_review' && !updated.testimonialRating) {
      updated.testimonialRating = 5;
      updated.testimonialClient = 'مهندس صادقی';
      updated.testimonialRole = 'مدیرعامل شرکت نوین تک';
      updated.bodyText = '«استفاده از این ابزار سرعت طراحی محتوای تیم ما رو چند برابر کرد و خروجی‌ها فوق‌العاده شیک هستن.»';
    }
    if (layout === 'final_cta' && (!updated.ctaButtons || updated.ctaButtons.length === 0)) {
      updated.ctaButtons = [
        { label: 'این پست رو سیو کن 💾', action: 'save' },
        { label: 'برای همکارت بفرست 🚀', action: 'share' },
      ];
      updated.ctaNotes = '💬 کلمه "اسلاید" رو کامنت کن تا پکیج رایگان برات ارسال بشه';
    }

    onUpdateSlide(updated);
  };

  const [aiError, setAiError] = useState<string | null>(null);

  const handleAiEnhance = async (actionPrompt: string) => {
    try {
      setIsAiLoading(true);
      setAiError(null);
      const res = await fetch('/api/ai/enhance-slide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: actionPrompt,
          currentSlide: slide,
          language: 'fa',
          aiSettings,
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.details || data.error || 'خطا در ارتقای هوشمند اسلاید');
      }
      if (data) {
        onUpdateSlide(data);
        setShowAiModal(false);
      }
    } catch (err: any) {
      console.error('Failed to enhance slide with AI:', err);
      setAiError(err.message || 'خطا در اعمال هوش مصنوعی');
    } finally {
      setIsAiLoading(false);
    }
  };

  // Image Upload helper
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'productImageUrl' | 'customImageBg' | 'testimonialAvatar') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      onUpdateSlide({
        ...slide,
        [field]: reader.result as string,
      });
    };
    reader.readAsDataURL(file);
  };

  const [isSlideBgDragging, setIsSlideBgDragging] = useState(false);
  const slideBgInputRef = useRef<HTMLInputElement | null>(null);

  const processSlideBgFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      onUpdateSlide({
        ...slide,
        customImageBg: reader.result as string,
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-5">
      {/* Header with Title & Action Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold text-sm border border-indigo-500/30 shrink-0">
            {index + 1}
          </div>
          <div>
            <h3 className="font-bold text-xs sm:text-sm text-slate-100">ویرایش اسلاید شماره {index + 1}</h3>
            <p className="text-[11px] sm:text-xs text-slate-400">از مجموع {totalSlides} اسلاید</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setShowAiModal(true)}
            className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-[11px] sm:text-xs font-bold shadow-md hover:from-indigo-500 hover:to-violet-500 transition-all cursor-pointer active:scale-95"
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span>بهینه‌سازی هوشمند</span>
          </button>
          {onDuplicateSlide && (
            <button
              onClick={onDuplicateSlide}
              title="تکثیر این اسلاید"
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer active:scale-95"
            >
              <Plus className="w-4 h-4" />
            </button>
          )}
          {onDeleteSlide && totalSlides > 1 && (
            <button
              onClick={onDeleteSlide}
              title="حذف این اسلاید"
              className="p-1.5 rounded-lg bg-red-950/40 border border-red-500/20 hover:bg-red-900/50 text-red-400 transition-colors cursor-pointer active:scale-95"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Layout Type Selector Grid */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-indigo-400" />
          <span>نوع و ساختار اسلاید:</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {LAYOUT_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const isSelected = slide.layout === opt.type;
            return (
              <button
                key={opt.type}
                onClick={() => handleLayoutChange(opt.type)}
                className={`p-2.5 rounded-xl border text-right transition-all flex flex-col gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300 shadow-sm'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-indigo-400' : 'text-slate-400'}`} />
                  {isSelected && <span className="w-2 h-2 rounded-full bg-indigo-500" />}
                </div>
                <span className="text-xs font-bold truncate">{opt.labelFa}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Common Text Inputs */}
      <div className="space-y-3.5 bg-slate-900/40 p-4 rounded-2xl border border-slate-800/80">
        {/* Badge Text */}
        <div>
          <label className="text-xs font-medium text-slate-400 block mb-1">متن برچسب بالای اسلاید (Badge):</label>
          <input
            type="text"
            value={slide.badgeText || ''}
            onChange={(e) => onUpdateSlide({ ...slide, badgeText: e.target.value })}
            placeholder="مثال: 🔥 نکته طلایی یا گام اول"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Headline with Size Control */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-bold text-slate-200">عنوان اصلی (Headline):</label>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <span>سایز:</span>
              <button
                type="button"
                onClick={() => onUpdateSlide({ ...slide, headlineSize: Math.max(70, (slide.headlineSize ?? 100) - 10) })}
                className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono font-bold cursor-pointer"
              >
                A-
              </button>
              <span className="font-mono text-indigo-400 min-w-[32px] text-center font-bold">
                {slide.headlineSize ?? 100}٪
              </span>
              <button
                type="button"
                onClick={() => onUpdateSlide({ ...slide, headlineSize: Math.min(180, (slide.headlineSize ?? 100) + 10) })}
                className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono font-bold cursor-pointer"
              >
                A+
              </button>
            </div>
          </div>
          <textarea
            rows={2}
            value={slide.headline}
            onChange={(e) => onUpdateSlide({ ...slide, headline: e.target.value })}
            placeholder="عنوان جذاب و متقاعدکننده اسلاید"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 resize-none font-medium"
          />
        </div>

        {/* Subheadline with Size Control */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-medium text-slate-400">زیرعنوان یا توضیح تکمیلی:</label>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <span>سایز:</span>
              <button
                type="button"
                onClick={() => onUpdateSlide({ ...slide, subheadlineSize: Math.max(70, (slide.subheadlineSize ?? 100) - 10) })}
                className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono font-bold cursor-pointer"
              >
                A-
              </button>
              <span className="font-mono text-indigo-400 min-w-[32px] text-center font-bold">
                {slide.subheadlineSize ?? 100}٪
              </span>
              <button
                type="button"
                onClick={() => onUpdateSlide({ ...slide, subheadlineSize: Math.min(180, (slide.subheadlineSize ?? 100) + 10) })}
                className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono font-bold cursor-pointer"
              >
                A+
              </button>
            </div>
          </div>
          <textarea
            rows={2}
            value={slide.subheadline || ''}
            onChange={(e) => onUpdateSlide({ ...slide, subheadline: e.target.value })}
            placeholder="توضیح یا مقدمه کوتاه برای جذب توجه"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 resize-none"
          />
        </div>

        {/* Body Text (for Intro, Quote, Testimonial) with Size Control */}
        {(slide.layout === 'intro_hook' || slide.layout === 'quote_thought' || slide.layout === 'testimonial_review') && (
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-medium text-slate-400">
                {slide.layout === 'quote_thought' ? 'متن نقل قول:' : 'متن پاراگراف اصلی:'}
              </label>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <span>سایز:</span>
                <button
                  type="button"
                  onClick={() => onUpdateSlide({ ...slide, bodySize: Math.max(70, (slide.bodySize ?? 100) - 10) })}
                  className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono font-bold cursor-pointer"
                >
                  A-
                </button>
                <span className="font-mono text-indigo-400 min-w-[32px] text-center font-bold">
                  {slide.bodySize ?? 100}٪
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateSlide({ ...slide, bodySize: Math.min(180, (slide.bodySize ?? 100) + 10) })}
                  className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono font-bold cursor-pointer"
                >
                  A+
                </button>
              </div>
            </div>
            <textarea
              rows={3}
              value={slide.bodyText || ''}
              onChange={(e) => onUpdateSlide({ ...slide, bodyText: e.target.value })}
              placeholder="متن کامل پیام یا نقل قول را وارد کنید..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 resize-none"
            />
          </div>
        )}
      </div>

      {/* LAYOUT SPECIFIC EDITORS */}

      {/* 1. LISTICLE ITEMS EDITOR */}
      {slide.layout === 'listicle_steps' && (
        <div className="space-y-3 bg-slate-900/40 p-4 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-200">آیتم‌های لیست و مراحل:</label>
            <button
              onClick={() => {
                const current = slide.listItems || [];
                onUpdateSlide({
                  ...slide,
                  listItems: [
                    ...current,
                    { id: `item-${Date.now()}`, title: `مورد جدید ${current.length + 1}`, description: 'توضیح این مورد', highlight: 'نکته' },
                  ],
                });
              }}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600/20 text-indigo-400 text-xs font-semibold hover:bg-indigo-600/30 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>افزودن مورد</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {(slide.listItems || []).map((item, idx) => (
              <div key={item.id || idx} className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-1">
                    <span className="w-5 h-5 rounded-md bg-indigo-600/30 text-indigo-400 text-[10px] font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const updatedItems = [...(slide.listItems || [])];
                        updatedItems[idx] = { ...updatedItems[idx], title: e.target.value };
                        onUpdateSlide({ ...slide, listItems: updatedItems });
                      }}
                      placeholder="عنوان مورد"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <input
                    type="text"
                    value={item.highlight || ''}
                    onChange={(e) => {
                      const updatedItems = [...(slide.listItems || [])];
                      updatedItems[idx] = { ...updatedItems[idx], highlight: e.target.value };
                      onUpdateSlide({ ...slide, listItems: updatedItems });
                    }}
                    placeholder="برچسب (اختیاری)"
                    className="w-24 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-[11px] text-indigo-300 focus:outline-none focus:border-indigo-500"
                  />
                  {(slide.listItems || []).length > 1 && (
                    <button
                      onClick={() => {
                        const updatedItems = (slide.listItems || []).filter((_, i) => i !== idx);
                        onUpdateSlide({ ...slide, listItems: updatedItems });
                      }}
                      className="p-1 text-red-400 hover:text-red-300 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <textarea
                  rows={2}
                  value={item.description || ''}
                  onChange={(e) => {
                    const updatedItems = [...(slide.listItems || [])];
                    updatedItems[idx] = { ...updatedItems[idx], description: e.target.value };
                    onUpdateSlide({ ...slide, listItems: updatedItems });
                  }}
                  placeholder="توضیحات تکمیلی این مورد..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. PRODUCT SHOWCASE EDITOR */}
      {slide.layout === 'product_showcase' && (
        <div className="space-y-4 bg-slate-900/40 p-4 rounded-2xl border border-slate-800/80">
          <label className="text-xs font-bold text-slate-200 block">اطلاعات محصول و فروشگاه:</label>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">قیمت فعلی با تخفیف:</label>
              <input
                type="text"
                value={slide.productPrice || ''}
                onChange={(e) => onUpdateSlide({ ...slide, productPrice: e.target.value })}
                placeholder="مثال: ۱,۴۵۰,۰۰۰ تومان"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">قیمت قبلی (خط‌خورده):</label>
              <input
                type="text"
                value={slide.productOldPrice || ''}
                onChange={(e) => onUpdateSlide({ ...slide, productOldPrice: e.target.value })}
                placeholder="مثال: ۲,۲۰۰,۰۰۰ تومان"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">بج تخفیف یا آفر:</label>
              <input
                type="text"
                value={slide.productBadge || ''}
                onChange={(e) => onUpdateSlide({ ...slide, productBadge: e.target.value })}
                placeholder="مثال: ۴۰٪ تخفیف ویژه"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">متن دکمه خرید / CTA:</label>
              <input
                type="text"
                value={slide.productCtaText || ''}
                onChange={(e) => onUpdateSlide({ ...slide, productCtaText: e.target.value })}
                placeholder="مثال: سفارش آنلاین در دایرکت"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Product Image Selection / Upload */}
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1.5">تصویر محصول:</label>
            <div className="flex items-center gap-3">
              {slide.productImageUrl && (
                <img
                  src={slide.productImageUrl}
                  alt="Product"
                  className="w-14 h-14 rounded-xl object-cover border border-slate-700 shrink-0"
                />
              )}
              <div className="flex-1 space-y-1.5">
                <input
                  type="text"
                  value={slide.productImageUrl || ''}
                  onChange={(e) => onUpdateSlide({ ...slide, productImageUrl: e.target.value })}
                  placeholder="لینک مستقیم تصویر یا انتخاب از پایین"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                />
                <label className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-medium text-slate-300 cursor-pointer">
                  <Image className="w-3.5 h-3.5" />
                  <span>آپلود عکس از کامپیوتر/گوشی</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, 'productImageUrl')}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Quick Preset Images */}
            <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-800">
              <span className="text-[11px] text-slate-500">عکس‌های آماده:</span>
              <div className="flex items-center gap-1.5">
                {PRESET_PRODUCT_IMAGES.map((imgUrl, i) => (
                  <button
                    key={i}
                    onClick={() => onUpdateSlide({ ...slide, productImageUrl: imgUrl })}
                    className="w-7 h-7 rounded-md overflow-hidden border border-slate-700 hover:scale-110 transition-transform cursor-pointer"
                  >
                    <img src={imgUrl} alt="preset" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Features Checklist */}
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1">ویژگی‌های برجسته محصول (هر خط یک ویژگی):</label>
            <textarea
              rows={3}
              value={(slide.productFeatures || []).join('\n')}
              onChange={(e) => {
                const feats = e.target.value.split('\n').filter((f) => f.trim().length > 0);
                onUpdateSlide({ ...slide, productFeatures: feats });
              }}
              placeholder="رویه تنفس‌پذیر&#10;کفی ضدضربه مموری فوم&#10;ارسال رایگان سراسری"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 font-medium"
            />
          </div>
        </div>
      )}

      {/* 3. BEFORE / AFTER COMPARISON EDITOR */}
      {slide.layout === 'before_after_comparison' && (
        <div className="space-y-4 bg-slate-900/40 p-4 rounded-2xl border border-slate-800/80">
          <label className="text-xs font-bold text-slate-200 block">تنظیمات مقایسه دوطرفه:</label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Left Column (Negative / Old) */}
            <div className="p-3 bg-slate-950 rounded-xl border border-red-500/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-red-400 flex items-center gap-1">
                  <XCircle className="w-3.5 h-3.5" />
                  طرف اول (نامناسب/قبل)
                </span>
              </div>
              <input
                type="text"
                value={slide.comparisonLeft?.title || ''}
                onChange={(e) =>
                  onUpdateSlide({
                    ...slide,
                    comparisonLeft: {
                      title: e.target.value,
                      badge: slide.comparisonLeft?.badge || 'اشتباه ❌',
                      type: 'negative',
                      items: slide.comparisonLeft?.items || [],
                    },
                  })
                }
                placeholder="عنوان ستون اول"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-slate-100 focus:outline-none"
              />
              <textarea
                rows={3}
                value={(slide.comparisonLeft?.items || []).join('\n')}
                onChange={(e) =>
                  onUpdateSlide({
                    ...slide,
                    comparisonLeft: {
                      title: slide.comparisonLeft?.title || 'روش قدیم',
                      badge: slide.comparisonLeft?.badge || 'اشتباه ❌',
                      type: 'negative',
                      items: e.target.value.split('\n'),
                    },
                  })
                }
                placeholder="موارد را خط‌به‌خط وارد کنید"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none resize-none"
              />
            </div>

            {/* Right Column (Positive / New) */}
            <div className="p-3 bg-slate-950 rounded-xl border border-emerald-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  طرف دوم (صحیح/بعد)
                </span>
              </div>
              <input
                type="text"
                value={slide.comparisonRight?.title || ''}
                onChange={(e) =>
                  onUpdateSlide({
                    ...slide,
                    comparisonRight: {
                      title: e.target.value,
                      badge: slide.comparisonRight?.badge || 'صحیح ✅',
                      type: 'positive',
                      items: slide.comparisonRight?.items || [],
                    },
                  })
                }
                placeholder="عنوان ستون دوم"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-slate-100 focus:outline-none"
              />
              <textarea
                rows={3}
                value={(slide.comparisonRight?.items || []).join('\n')}
                onChange={(e) =>
                  onUpdateSlide({
                    ...slide,
                    comparisonRight: {
                      title: slide.comparisonRight?.title || 'روش جدید',
                      badge: slide.comparisonRight?.badge || 'صحیح ✅',
                      type: 'positive',
                      items: e.target.value.split('\n'),
                    },
                  })
                }
                placeholder="موارد را خط‌به‌خط وارد کنید"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none resize-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* 4. STAT DATA EDITOR */}
      {slide.layout === 'stat_data' && (
        <div className="space-y-3 bg-slate-900/40 p-4 rounded-2xl border border-slate-800/80">
          <label className="text-xs font-bold text-slate-200 block">اطلاعات آماری و نمودار داده:</label>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">عدد یا درصد بزرگ:</label>
              <input
                type="text"
                value={slide.statNumber || ''}
                onChange={(e) => onUpdateSlide({ ...slide, statNumber: e.target.value })}
                placeholder="مثال: ۸۵٪ یا ۳.۵x"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 font-mono font-bold focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">عنوان شاخص:</label>
              <input
                type="text"
                value={slide.statLabel || ''}
                onChange={(e) => onUpdateSlide({ ...slide, statLabel: e.target.value })}
                placeholder="مثال: رشد نرخ تبدیل"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>درصد پرشدگی نوار پیشرفت:</span>
              <span className="font-mono font-bold text-indigo-400">{slide.statPercent ?? 85}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={slide.statPercent ?? 85}
              onChange={(e) => onUpdateSlide({ ...slide, statPercent: parseInt(e.target.value, 10) })}
              className="w-full accent-indigo-500 h-2 bg-slate-950 rounded-lg cursor-pointer"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1">توضیح تحلیلی زیر عدد:</label>
            <textarea
              rows={2}
              value={slide.statDescription || ''}
              onChange={(e) => onUpdateSlide({ ...slide, statDescription: e.target.value })}
              placeholder="توضیح کوتاه درباره چرایی یا جزئیات این آمار"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 resize-none"
            />
          </div>
        </div>
      )}

      {/* 5. QUOTE AUTHOR EDITOR */}
      {slide.layout === 'quote_thought' && (
        <div className="grid grid-cols-2 gap-3 bg-slate-900/40 p-4 rounded-2xl border border-slate-800/80">
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1">نام گوینده / نویسنده:</label>
            <input
              type="text"
              value={slide.quoteAuthor || ''}
              onChange={(e) => onUpdateSlide({ ...slide, quoteAuthor: e.target.value })}
              placeholder="مثال: استیو جابز"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1">سمت یا عنوان:</label>
            <input
              type="text"
              value={slide.quoteAuthorRole || ''}
              onChange={(e) => onUpdateSlide({ ...slide, quoteAuthorRole: e.target.value })}
              placeholder="مثال: بنیان‌گذار اپل"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      )}

      {/* 6. TESTIMONIAL REVIEW EDITOR */}
      {slide.layout === 'testimonial_review' && (
        <div className="space-y-3 bg-slate-900/40 p-4 rounded-2xl border border-slate-800/80">
          <label className="text-xs font-bold text-slate-200 block">اطلاعات نظر و مشتری:</label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">نام مشتری:</label>
              <input
                type="text"
                value={slide.testimonialClient || ''}
                onChange={(e) => onUpdateSlide({ ...slide, testimonialClient: e.target.value })}
                placeholder="مثال: مریم کریمی"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1">شغل / برند مشتری:</label>
              <input
                type="text"
                value={slide.testimonialRole || ''}
                onChange={(e) => onUpdateSlide({ ...slide, testimonialRole: e.target.value })}
                placeholder="مثال: طراح ارشد UI/UX"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-400">تعداد ستاره‌ها:</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => onUpdateSlide({ ...slide, testimonialRating: star })}
                  className="p-1 cursor-pointer"
                >
                  <Star
                    className={`w-5 h-5 ${
                      star <= (slide.testimonialRating || 5)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-700'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 7. FINAL CTA EDITOR */}
      {slide.layout === 'final_cta' && (
        <div className="space-y-4 bg-slate-900/40 p-4 rounded-2xl border border-slate-800/80">
          <label className="text-xs font-bold text-slate-200 block">دکمه‌ها و اقدام نهایی (Call To Action):</label>
          
          {/* CTA Buttons List */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-slate-400">متن دکمه‌های فراخوان عمل:</label>
              {(slide.ctaButtons || []).length < 3 && (
                <button
                  type="button"
                  onClick={() => {
                    const currentButtons = slide.ctaButtons || [
                      { label: 'سیو کن برای بعد 💾', action: 'save' },
                      { label: 'ارسال برای دوستان 🚀', action: 'share' },
                    ];
                    onUpdateSlide({
                      ...slide,
                      ctaButtons: [...currentButtons, { label: 'ارسال پیام در دایرکت 💬', action: 'dm' }],
                    });
                  }}
                  className="text-[11px] font-bold text-indigo-400 hover:text-indigo-300 cursor-pointer"
                >
                  + افزودن دکمه جدید
                </button>
              )}
            </div>

            {((slide.ctaButtons && slide.ctaButtons.length > 0) ? slide.ctaButtons : [
              { label: 'سیو کن برای بعد 💾', action: 'save' },
              { label: 'ارسال برای دوستان 🚀', action: 'share' },
            ]).map((btn, bIdx) => (
              <div key={bIdx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={btn.label}
                  onChange={(e) => {
                    const currentButtons = [...(slide.ctaButtons || [
                      { label: 'سیو کن برای بعد 💾', action: 'save' },
                      { label: 'ارسال برای دوستان 🚀', action: 'share' },
                    ])];
                    currentButtons[bIdx] = { ...currentButtons[bIdx], label: e.target.value };
                    onUpdateSlide({ ...slide, ctaButtons: currentButtons });
                  }}
                  placeholder={`دکمه شماره ${bIdx + 1}`}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    const currentButtons = (slide.ctaButtons || [
                      { label: 'سیو کن برای بعد 💾', action: 'save' },
                      { label: 'ارسال برای دوستان 🚀', action: 'share' },
                    ]).filter((_, i) => i !== bIdx);
                    onUpdateSlide({ ...slide, ctaButtons: currentButtons });
                  }}
                  className="p-2 text-slate-500 hover:text-red-400 cursor-pointer transition-colors"
                  title="حذف دکمه"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {/* Quick Preset Buttons */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                'ثبت سفارش با تخفیف 🛍️',
                'ارسال پیام در دایرکت 💬',
                'کامنت کلمه «آموزش» 📥',
                'ذخیره برای بعد 💾',
                'اشتراک‌گذاری با دوستان 🚀',
              ].map((preset, pIdx) => (
                <button
                  key={pIdx}
                  type="button"
                  onClick={() => {
                    const currentButtons = slide.ctaButtons && slide.ctaButtons.length > 0
                      ? [...slide.ctaButtons]
                      : [{ label: 'سیو کن برای بعد 💾', action: 'save' }];
                    if (currentButtons.length < 3) {
                      onUpdateSlide({
                        ...slide,
                        ctaButtons: [...currentButtons, { label: preset, action: 'custom' }],
                      });
                    } else {
                      currentButtons[0] = { ...currentButtons[0], label: preset };
                      onUpdateSlide({ ...slide, ctaButtons: currentButtons });
                    }
                  }}
                  className="text-[10px] px-2 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer border border-slate-700/50"
                >
                  + {preset}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1">یادداشت نهایی یا پیشنهاد ویژه / کد تخفیف:</label>
            <input
              type="text"
              value={slide.ctaNotes || ''}
              onChange={(e) => onUpdateSlide({ ...slide, ctaNotes: e.target.value })}
              placeholder="مثال: 🎁 کد تخفیف اختصاصی: OFF40 | ارسال رایگان"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      )}

      {/* 8. SLIDE-SPECIFIC CUSTOM BACKGROUND & OPACITY OVERRIDE */}
      <div className="space-y-3 bg-slate-900/40 p-4 rounded-2xl border border-slate-800/80">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-indigo-400" />
            <span>تصویر پس‌زمینه اختصاصی این اسلاید (اختیاری):</span>
          </label>
          <div className="flex items-center gap-2">
            {slide.customImageBg && (
              <button
                onClick={() => onUpdateSlide({ ...slide, customImageBg: undefined })}
                className="text-[11px] font-bold text-red-400 hover:text-red-300 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Trash2 className="w-3 h-3" />
                <span>حذف تصویر</span>
              </button>
            )}
            <button
              type="button"
              onClick={async () => {
                try {
                  if (navigator.clipboard && navigator.clipboard.read) {
                    const items = await navigator.clipboard.read();
                    for (const item of items) {
                      const imageType = item.types.find((type) => type.startsWith('image/'));
                      if (imageType) {
                        const blob = await item.getType(imageType);
                        const reader = new FileReader();
                        reader.onload = () => {
                          onUpdateSlide({
                            ...slide,
                            customImageBg: reader.result as string,
                          });
                        };
                        reader.readAsDataURL(blob);
                        return;
                      }
                    }
                  }
                  alert('لطفاً ابتدا یک تصویر را در سیستم کپی کنید (Ctrl+C) و سپس کلید Ctrl+V را فشار دهید.');
                } catch (err) {
                  alert('برای الصاق تصویر، کلید ترکیبی Ctrl+V را در صفحه فشار دهید.');
                }
              }}
              className="text-[11px] font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer transition-colors bg-indigo-950/50 px-2 py-0.5 rounded-lg border border-indigo-500/20"
              title="الصاق مستقیم از حافظه کلیپ‌بورد (Ctrl+V)"
            >
              <ClipboardPaste className="w-3 h-3" />
              <span>الصاق (Ctrl+V)</span>
            </button>
          </div>
        </div>

        <div
          onDragOver={(e) => { e.preventDefault(); setIsSlideBgDragging(true); }}
          onDragLeave={() => setIsSlideBgDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsSlideBgDragging(false);
            const file = e.dataTransfer.files?.[0];
            if (file) processSlideBgFile(file);
          }}
          onClick={() => slideBgInputRef.current?.click()}
          className={`p-3 rounded-xl border border-dashed transition-all flex items-center gap-3 cursor-pointer ${
            isSlideBgDragging
              ? 'border-indigo-400 bg-indigo-950/40'
              : 'border-slate-700 bg-slate-950/40 hover:border-slate-600'
          }`}
        >
          <input
            type="file"
            ref={slideBgInputRef}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) processSlideBgFile(file);
            }}
            accept="image/*"
            className="hidden"
          />
          {slide.customImageBg ? (
            <img
              src={slide.customImageBg}
              alt="Slide background"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-lg object-cover border border-slate-700 shadow"
            />
          ) : (
            <div className="w-10 h-10 rounded-lg bg-slate-800 text-slate-400 flex items-center justify-center">
              <Upload className="w-4 h-4" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <span className="text-xs font-bold text-slate-300 block">
              {slide.customImageBg ? 'برای تغییر عکس پس‌زمینه کلیک یا فایل را رها کنید' : 'آپلود عکس از سیستم برای پس‌زمینه این اسلاید'}
            </span>
            <span className="text-[10px] text-slate-500 block mt-0.5">
              پشتیبانی از Ctrl+V و کشیدن و رها کردن (Drag & Drop)
            </span>
          </div>
        </div>

        {slide.customImageBg && (
          <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 flex items-center gap-1">
                <SlidersHorizontal className="w-3 h-3 text-indigo-400" />
                <span>شفافیت لایه روی عکس این اسلاید:</span>
              </span>
              <span className="font-mono text-indigo-400 font-bold">
                {Math.round(((slide.imageOverlayOpacity ?? 0.4) * 100))}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="0.95"
              step="0.05"
              value={slide.imageOverlayOpacity ?? 0.4}
              onChange={(e) => onUpdateSlide({ ...slide, imageOverlayOpacity: parseFloat(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>
        )}
      </div>

      {/* Slide AI Enhancer Quick Modal */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-sm text-slate-100">بازنویسی هوشمند اسلاید با هوش مصنوعی</h3>
              </div>
              <button
                onClick={() => setShowAiModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {aiError && (
              <div className="p-3 bg-red-950/60 border border-red-500/40 rounded-xl text-xs text-red-200 leading-relaxed space-y-1.5">
                <p>{aiError}</p>
                {onOpenAiSettings && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowAiModal(false);
                      onOpenAiSettings();
                    }}
                    className="text-[11px] font-bold text-indigo-300 underline hover:text-indigo-200 flex items-center gap-1 cursor-pointer"
                  >
                    <Settings2 className="w-3 h-3" />
                    <span>تنظیم کلید هوش مصنوعی و انتخاب مدل (OpenRouter / Gemini)</span>
                  </button>
                )}
              </div>
            )}

            <p className="text-xs text-slate-400 leading-relaxed">
              می‌توانید لحن متن را جذاب‌تر، خلاصه‌تر یا متقاعدکننده‌تر کنید یا دستور اختصاصی خود را بنویسید:
            </p>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleAiEnhance('عنوان و متن این اسلاید را بسیار جذاب‌تر و ویروسی‌تر بازنویسی کن تا مخاطب کنجکاو شود.')}
                disabled={isAiLoading}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 text-right border border-slate-700 transition-colors cursor-pointer"
              >
                🔥 افزایش جذابیت و کنجکاوی
              </button>
              <button
                onClick={() => handleAiEnhance('متن این اسلاید را کوتاه، ضربه‌ای و سریع‌خوان کن.')}
                disabled={isAiLoading}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 text-right border border-slate-700 transition-colors cursor-pointer"
              >
                ⚡ خلاصه‌سازی و ضربه‌ای
              </button>
              <button
                onClick={() => handleAiEnhance('لحن متن را فروشگاهی، ایجاد حس فوریت و با تخفیف بنویس.')}
                disabled={isAiLoading}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 text-right border border-slate-700 transition-colors cursor-pointer"
              >
                🛍️ لحن فروشگاهی و تخفیف
              </button>
              <button
                onClick={() => handleAiEnhance('لحن این اسلاید را بسیار حرفه‌ای، رسمی و مناسب لینکدین کن.')}
                disabled={isAiLoading}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 text-right border border-slate-700 transition-colors cursor-pointer"
              >
                💼 مناسب لینکدین و بیزنس
              </button>
            </div>

            <div className="space-y-1.5 pt-2">
              <label className="text-xs font-medium text-slate-400 block">یا دستور اختصاصی خود را وارد کنید:</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="مثال: عدد آمار را به ۹۲٪ تغییر بده و یک مزیت جدید بنویس"
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                />
                <button
                  onClick={() => aiPrompt.trim() && handleAiEnhance(aiPrompt.trim())}
                  disabled={isAiLoading || !aiPrompt.trim()}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  {isAiLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  <span>اعمال</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
