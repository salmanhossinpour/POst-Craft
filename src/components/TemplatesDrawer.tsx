import React, { useState, useRef } from 'react';
import { CarouselProject } from '../types';
import { PRESET_TEMPLATES, TEMPLATE_CATEGORIES } from '../data/templates';
import { 
  Sparkles, 
  ShoppingBag, 
  BookOpen, 
  Scale, 
  Quote, 
  TrendingUp, 
  Layers, 
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check
} from 'lucide-react';

interface TemplatesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTemplate: (template: CarouselProject) => void;
}

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  ShoppingBag,
  BookOpen,
  Scale,
  Quote,
  TrendingUp,
};

export const TemplatesDrawer: React.FC<TemplatesDrawerProps> = ({
  isOpen,
  onClose,
  onSelectTemplate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const filteredTemplates = PRESET_TEMPLATES.filter((tpl) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'ecommerce') return tpl.id.includes('ecommerce') || tpl.id.includes('sneaker');
    if (selectedCategory === 'educational') return tpl.id.includes('ai-tools') || tpl.id.includes('education');
    if (selectedCategory === 'comparison') return tpl.id.includes('comparison') || tpl.id.includes('review');
    if (selectedCategory === 'quotes') return tpl.id.includes('quote') || tpl.id.includes('mindset');
    if (selectedCategory === 'business') return tpl.id.includes('metrics') || tpl.id.includes('growth');
    return true;
  });

  const handleScrollCategories = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -180 : 180;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-t-3xl sm:rounded-3xl max-w-2xl w-full p-4 sm:p-6 space-y-4 sm:space-y-6 shadow-2xl relative my-0 sm:my-auto max-h-[92vh] sm:max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 sm:pb-4 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30 shrink-0">
              <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-sm sm:text-lg text-slate-100">قالب‌های آماده طراحی اسلاید</h2>
              <p className="text-[11px] sm:text-xs text-slate-400">طرح مناسب را انتخاب کنید و محتوای آن را سفارشی‌سازی کنید</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Category Carousel with Left/Right Nav Buttons */}
        <div className="relative shrink-0 flex items-center gap-1.5">
          {/* Scroll Right Button (in RTL moves towards right categories) */}
          <button
            type="button"
            onClick={() => handleScrollCategories('right')}
            className="p-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition-colors cursor-pointer shrink-0 z-10"
            title="مشاهده دسته‌بندی‌های بعدی"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Categories Pill Container */}
          <div
            ref={scrollContainerRef}
            className="flex items-center gap-2 overflow-x-auto py-1 px-0.5 shrink-0 scrollbar-none w-full scroll-smooth"
            style={{
              WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {TEMPLATE_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.icon] || Sparkles;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-2 sm:py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all cursor-pointer select-none whitespace-nowrap min-h-[38px] ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 ring-1 ring-indigo-400'
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700 active:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{cat.nameFa}</span>
                </button>
              );
            })}
          </div>

          {/* Scroll Left Button */}
          <button
            type="button"
            onClick={() => handleScrollCategories('left')}
            className="p-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition-colors cursor-pointer shrink-0 z-10"
            title="مشاهده دسته‌بندی‌های قبلی"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Swipe Hint on Mobile */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 px-1 shrink-0">
          <span>{filteredTemplates.length} قالب آماده در این دسته</span>
          <span className="sm:hidden text-indigo-400/80">برای دسته‌ها به راست/چپ بکشید ⟷</span>
        </div>

        {/* Templates Grid */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-0.5 pb-2">
          {filteredTemplates.map((tpl) => (
            <div
              key={tpl.id}
              className="p-3.5 sm:p-4 bg-slate-950 rounded-2xl border border-slate-800 hover:border-indigo-500/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4"
            >
              <div className="space-y-1.5 flex-1 w-full">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ background: tpl.palette.accent }}
                  />
                  <h3 className="font-bold text-xs sm:text-sm text-slate-100">{tpl.title}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-900 text-indigo-300 font-mono border border-slate-800">
                    {tpl.slides.length} اسلاید
                  </span>
                </div>
                <p className="text-xs text-slate-400 line-clamp-1">{tpl.slides[0]?.headline}</p>
                <div className="flex items-center gap-3 text-[10px] sm:text-[11px] text-slate-500 pt-0.5">
                  <span>پلتفرم: {tpl.platform}</span>
                  <span>•</span>
                  <span>پالت: {tpl.palette.nameFa}</span>
                  <span>•</span>
                  <span>نسبت: {tpl.aspectRatio}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onSelectTemplate({
                    ...tpl,
                    id: `carousel-${Date.now()}`,
                  });
                  onClose();
                }}
                className="w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-600/25 flex items-center justify-center gap-1.5 transition-all cursor-pointer shrink-0 min-h-[40px]"
              >
                <span>استفاده از این قالب</span>
                <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              </button>
            </div>
          ))}

          {filteredTemplates.length === 0 && (
            <div className="text-center py-10 space-y-2">
              <p className="text-sm font-bold text-slate-400">هیچ قالبی در این دسته‌بندی یافت نشد.</p>
              <button
                onClick={() => setSelectedCategory('all')}
                className="text-xs text-indigo-400 hover:underline"
              >
                مشاهده همه قالب‌ها
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
