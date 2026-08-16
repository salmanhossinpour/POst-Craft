import React, { useState, useEffect, useRef } from 'react';
import { CarouselProject, ColorPalette, FontFamily, BackgroundStyle, AspectRatio } from '../types';
import { COLOR_PALETTES } from '../data/palettes';
import { CollapsibleSection } from './CollapsibleSection';
import { 
  Palette, 
  Type, 
  Maximize2, 
  Sparkles, 
  Sliders, 
  AlignRight, 
  AlignLeft,
  Check,
  Pipette,
  RotateCcw,
  ZoomIn,
  Heading,
  FileText,
  Bookmark,
  Send,
  Image as ImageIcon,
  Upload,
  ClipboardPaste,
  Trash2,
  SlidersHorizontal,
  Layers,
  Square,
  Frame,
  Hash,
  ArrowLeftRight,
  ChevronsDown,
  ChevronsUp
} from 'lucide-react';

interface DesignSettingsPanelProps {
  project: CarouselProject;
  onChangeProject: (updated: Partial<CarouselProject>) => void;
  activeSlideIndex?: number;
}

const FONT_OPTIONS: { id: FontFamily; label: string; preview: string; className: string; category: string }[] = [
  { id: 'vazir', label: 'وزیرمتن (Vazirmatn)', preview: 'خوانایی بالا، تمیز و استاندارد فارسی', className: 'font-vazir', category: 'فارسی / مدرن' },
  { id: 'lalezar', label: 'لاله‌زار (Lalezar)', preview: 'تیترهای درشت، پرانرژی و جذاب', className: 'font-lalezar', category: 'فارسی / نمایشی' },
  { id: 'rubik', label: 'روبیک (Rubik)', preview: 'حروف هندسی، نرم و فوق‌العاده مدرن', className: 'font-rubik', category: 'فارسی / هندسی' },
  { id: 'changa', label: 'چانگا (Changa)', preview: 'تایپوگرافی زاویه‌دار تکنولوژیک و خاص', className: 'font-changa', category: 'فارسی / تکنولوژی' },
  { id: 'amiri', label: 'امیری (Amiri)', preview: 'خط اصیل نسخ، ادبی و باشکوه', className: 'font-amiri', category: 'فارسی / سنتی' },
  { id: 'markazi', label: 'مرکزی رازی (Markazi Text)', preview: 'حروف چشم‌نواز کتابی و مینیمال', className: 'font-markazi', category: 'فارسی / کلاسیک' },
  { id: 'jakarta', label: 'Plus Jakarta Sans', preview: 'Modern International Editorial Design', className: 'font-jakarta', category: 'لاتین / استارتاپ' },
  { id: 'outfit', label: 'Outfit Geometry', preview: 'Clean High-Tech Futuristic Headers', className: 'font-outfit', category: 'لاتین / تکنولوژی' },
  { id: 'playfair', label: 'Playfair Display', preview: 'Timeless Luxury & Elegant Serif', className: 'font-playfair', category: 'لاتین / لوکس' },
  { id: 'montserrat', label: 'Montserrat', preview: 'Bold Urban Graphic Impact', className: 'font-montserrat', category: 'لاتین / گرافیک' },
  { id: 'space', label: 'Space Grotesk', preview: 'Tech Brutalism & Data Science', className: 'font-space', category: 'لاتین / مدرن' },
  { id: 'cinzel', label: 'Cinzel Classic', preview: 'Cinematic Royal Roman Heritage', className: 'font-cinzel', category: 'لاتین / سلطنتی' },
];

const BG_STYLES: { id: BackgroundStyle; label: string; desc: string; category: 'pattern' | 'glow' | 'minimal' }[] = [
  // 1. Textures & Patterns
  { id: 'topography', label: 'امواج کانتور توپوگرافی (Topography)', desc: 'خطوط ارتفاعی نقشه و امواج نرم', category: 'pattern' },
  { id: 'cyber_circuit', label: 'مدار هوش مصنوعی و تراشه (Cyber AI)', desc: 'خطوط برد الکترونیکی و نودهای پردازشی', category: 'pattern' },
  { id: 'sacred_stars', label: 'هندسه اسلیمی ستاره‌ای (Sacred Stars)', desc: 'ستاره‌های منظم هندسی و اسلامی مدرن', category: 'pattern' },
  { id: 'isometric_cubes', label: 'مکعب‌های سه‌بعدی ایزومتریک (3D Cubes)', desc: 'شبکه پرسپکتیو مکعبی مدرن', category: 'pattern' },
  { id: 'geometric_diamonds', label: 'الماس‌های لوکس رمبوس (Diamonds)', desc: 'چهارضلعی‌های الماسی شیک و لوکس', category: 'pattern' },
  { id: 'carbon_fiber', label: 'فیبر کربن متالیک (Carbon Fiber)', desc: 'بافت تاروپود بافته‌شده تکنولوژیک', category: 'pattern' },
  { id: 'chevron_stripes', label: 'شورون و زیگ‌زاگ مدرن (Chevron)', desc: 'خطوط زاویه‌دار داینامیک و پرانرژی', category: 'pattern' },
  { id: 'parchment_craft', label: 'کاغذ کرافت و دست‌ساز (Parchment)', desc: 'بافت الیاف کاغذ طبیعی و ارگانیک', category: 'pattern' },
  { id: 'vintage_grain', label: 'بافت دانه‌ای گرین (Vintage Grain)', desc: 'بافت نویز آنالوگ و لوکس', category: 'pattern' },

  // 2. Glows & Gradients
  { id: 'liquid_chrome', label: 'گرادیان مایع نئونی کروم (Liquid Chrome)', desc: 'جریان رنگی متراکم با کنتراست بالا', category: 'glow' },
  { id: 'aurora', label: 'شفق قطبی نوردیک (Aurora Flow)', desc: 'طیف رنگی چندلایه و خیال‌انگیز', category: 'glow' },
  { id: 'synthwave_grid', label: 'افق سایبرپانک رترو (Synthwave Horizon)', desc: 'کف شبکه‌ای با پرتو نور افق', category: 'glow' },
  { id: 'bokeh_lights', label: 'حباب‌های نوری بوکه (Bokeh Optics)', desc: 'گوی‌های نورانی و فوکوس سینمایی', category: 'glow' },
  { id: 'gradient_mesh', label: 'هاله‌های نوری مش (Mesh Glow)', desc: 'نورهای رنگی نئونی با عمق سه‌بعدی', category: 'glow' },
  { id: 'glow_corners', label: 'نورهای گوشه‌ای دوگانه (Dual Glow)', desc: 'نور متمرکز در بالا و پایین اسلاید', category: 'glow' },
  { id: 'waves', label: 'امواج هارمونیک (Wave Bands)', desc: 'پرتوهای موج‌دار ملایم نوری', category: 'glow' },
  { id: 'conic_spotlight', label: 'نورافکن استودیو (Spotlight)', desc: 'تمرکز نوری در مرکز محتوا', category: 'glow' },
  { id: 'glassmorphism', label: 'شیشه‌ای مات کریستالی (Glassmorphism)', desc: 'ظاهر مات کریستالی با خطوط براق', category: 'glow' },

  // 3. Minimal & Blueprint
  { id: 'blueprint', label: 'بلوپرینت مهندسی (Tech Blueprint)', desc: 'شبکه فنی دقیق برای محتوای آموزشی', category: 'minimal' },
  { id: 'grid', label: 'شبکه شطرنجی مدرن (Modern Grid)', desc: 'خطوط تفکیک شده ساختاریافته', category: 'minimal' },
  { id: 'dots', label: 'ماتریس نقطه‌ای منظم (Matrix Dots)', desc: 'نقاط منظم با ظاهری مینیمال', category: 'minimal' },
  { id: 'polka_bold', label: 'پولکادوت پاپ‌آرت (Bold Polka)', desc: 'خال‌خالی درشت و شاداب مدرن', category: 'minimal' },
  { id: 'diagonal_lines', label: 'راه‌راه مورب گرافیکی (Diagonal Stripes)', desc: 'بافت خطوط مورب هندسی', category: 'minimal' },
  { id: 'gradient_linear', label: 'گرادیان خطی نرم (Linear Gradient)', desc: 'انتقال رنگی آرام و چشم‌نواز', category: 'minimal' },
  { id: 'solid', label: 'تک‌رنگ ساده خالص (Solid Flat)', desc: 'پس‌زمینه بدون بافت و مینیمال', category: 'minimal' },
];

const ASPECT_RATIOS: { id: AspectRatio; label: string; desc: string }[] = [
  { id: '4:5', label: '۴:۵ پرتره (۱۰۸۰×۱۳۵۰)', desc: 'بهترین سایز برای اسلایدهای اینستاگرام و لینکدین' },
  { id: '1:1', label: '۱:۱ مربعی (۱۰۸۰×۱۰۸۰)', desc: 'استاندارد توییتر و فید عمومی' },
  { id: '9:16', label: '۹:۱۶ استوری (۱۰۸۰×۱۹۲۰)', desc: 'مناسب استوری، ریلز و شورتز' },
  { id: '16:9', label: '۱۶:۹ افقی (۱۹۲۰×۱۰۸۰)', desc: 'مناسب اسلایدهای دسکتاپ و توییت' },
];

export const DesignSettingsPanel: React.FC<DesignSettingsPanelProps> = ({
  project,
  onChangeProject,
  activeSlideIndex = 0,
}) => {
  const [showCustomPalette, setShowCustomPalette] = useState(false);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [pasteSuccessNotice, setPasteSuccessNotice] = useState<string | null>(null);
  const [bgCategoryFilter, setBgCategoryFilter] = useState<'all' | 'pattern' | 'glow' | 'minimal'>('all');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Collapsible Accordion State
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    bg_image: true,
    aspect_ratio: false,
    palette: true,
    text_scale: false,
    typography: true,
    bg_style: true,
    border_frame: false,
    indicators: false,
  });

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const expandAll = () => {
    setOpenSections({
      bg_image: true,
      aspect_ratio: true,
      palette: true,
      text_scale: true,
      typography: true,
      bg_style: true,
      border_frame: true,
      indicators: true,
    });
  };

  const collapseAll = () => {
    setOpenSections({
      bg_image: false,
      aspect_ratio: false,
      palette: false,
      text_scale: false,
      typography: false,
      bg_style: false,
      border_frame: false,
      indicators: false,
    });
  };

  const handlePaletteSelect = (palette: ColorPalette) => {
    onChangeProject({ palette });
  };

  const handleCustomColorChange = (key: keyof ColorPalette, value: string) => {
    const updatedPalette: ColorPalette = {
      ...project.palette,
      id: 'custom',
      name: 'Custom Palette',
      nameFa: 'پالت اختصاصی شما',
      [key]: value,
    };
    onChangeProject({ palette: updatedPalette });
  };

  const handleResetScales = () => {
    onChangeProject({
      textScale: 100,
      headlineScale: 100,
      bodyScale: 100,
      badgeScale: 100,
      footerScale: 100,
    });
  };

  // Helper to process image file to Data URL
  const processImageFile = (file: File, target: 'all' | 'current' = 'all') => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (!dataUrl) return;

      if (target === 'all') {
        onChangeProject({ bgImageUrl: dataUrl });
      } else {
        const updatedSlides = [...project.slides];
        if (updatedSlides[activeSlideIndex]) {
          updatedSlides[activeSlideIndex] = {
            ...updatedSlides[activeSlideIndex],
            customImageBg: dataUrl,
          };
          onChangeProject({ slides: updatedSlides });
        }
      }

      setPasteSuccessNotice(target === 'all' ? 'تصویر پس‌زمینه برای تمام اسلایدها اعمال شد' : `تصویر پس‌زمینه برای اسلاید شماره ${activeSlideIndex + 1} تنظیم شد`);
      setTimeout(() => setPasteSuccessNotice(null), 3500);
    };
    reader.readAsDataURL(file);
  };

  // Handle Ctrl+V / Command+V paste globally and locally
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const target = e.target as HTMLElement;
      // Do not intercept if typing in an input or textarea
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
      }

      if (e.clipboardData && e.clipboardData.items) {
        for (let i = 0; i < e.clipboardData.items.length; i++) {
          const item = e.clipboardData.items[i];
          if (item.type.indexOf('image') !== -1) {
            const file = item.getAsFile();
            if (file) {
              e.preventDefault();
              processImageFile(file, 'all');
              break;
            }
          }
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [project, activeSlideIndex]);

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>, target: 'all' | 'current' = 'all') => {
    const file = e.target.files?.[0];
    if (file) {
      processImageFile(file, target);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, target: 'all' | 'current' = 'all') => {
    e.preventDefault();
    setIsDraggingOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processImageFile(file, target);
    }
  };

  const currentSlide = project.slides[activeSlideIndex];
  const hasSlideCustomBg = Boolean(currentSlide?.customImageBg);
  const hasGlobalBg = Boolean(project.bgImageUrl);

  return (
    <div className="space-y-4">
      {/* Top Header with Master Expand / Collapse Buttons */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800/80 px-1">
        <span className="text-xs font-bold text-slate-300">تنظیمات ظاهر، استایل و برند</span>
        <div className="flex items-center gap-1.5 text-[11px]">
          <button
            type="button"
            onClick={expandAll}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white transition-all cursor-pointer font-medium"
            title="باز کردن همه بخش‌ها"
          >
            <ChevronsDown className="w-3.5 h-3.5 text-indigo-400" />
            <span>باز کردن همه</span>
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white transition-all cursor-pointer font-medium"
            title="بستن همه بخش‌ها"
          >
            <ChevronsUp className="w-3.5 h-3.5 text-slate-400" />
            <span>بستن همه</span>
          </button>
        </div>
      </div>

      {/* 1. Custom Background Image & Overlay */}
      <CollapsibleSection
        id="bg_image"
        title="تصویر پس‌زمینه دلخواه (آپلود / پیست Ctrl+V)"
        subtitle="آپلود عکس از سیستم یا پیست مستقیم تصویر با اسلایدر شفافیت"
        icon={ImageIcon}
        isOpen={openSections.bg_image}
        onToggle={() => toggleSection('bg_image')}
        badge={
          hasGlobalBg || hasSlideCustomBg ? (
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.5 rounded-md font-bold">
              دارای تصویر
            </span>
          ) : undefined
        }
      >
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-300 font-medium">تصویر برای پس‌زمینه اسلایدها:</span>
            {(hasGlobalBg || hasSlideCustomBg) && (
              <button
                onClick={() => {
                  if (hasSlideCustomBg) {
                    const updatedSlides = [...project.slides];
                    if (updatedSlides[activeSlideIndex]) {
                      updatedSlides[activeSlideIndex] = {
                        ...updatedSlides[activeSlideIndex],
                        customImageBg: undefined,
                      };
                      onChangeProject({ slides: updatedSlides });
                    }
                  } else {
                    onChangeProject({ bgImageUrl: undefined });
                  }
                }}
                className="text-[11px] font-bold text-red-400 hover:text-red-300 flex items-center gap-1 cursor-pointer transition-colors"
                title="حذف تصویر پس‌زمینه"
              >
                <Trash2 className="w-3 h-3" />
                <span>حذف تصویر</span>
              </button>
            )}
          </div>

          {/* Drag & Drop / Upload / Paste Area */}
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDraggingOver(true); }}
            onDragLeave={() => setIsDraggingOver(false)}
            onDrop={(e) => handleDrop(e, 'all')}
            className={`p-4 rounded-xl border-2 border-dashed transition-all flex flex-col items-center justify-center text-center gap-2.5 cursor-pointer ${
              isDraggingOver
                ? 'border-indigo-400 bg-indigo-900/30'
                : 'border-slate-700 bg-slate-950/60 hover:border-slate-600 hover:bg-slate-900/50'
            }`}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => handleFileInputChange(e, 'all')}
              accept="image/*"
              className="hidden"
            />

            <div className="w-10 h-10 rounded-full bg-indigo-600/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30 shadow-inner">
              <Upload className="w-5 h-5" />
            </div>

            <div>
              <p className="text-xs font-bold text-slate-200">
                کلیک برای انتخاب عکس از سیستم یا کشیدن و رها کردن (Drag & Drop)
              </p>
              <div className="flex items-center justify-center gap-1.5 mt-1 text-[11px] text-slate-400 font-medium">
                <ClipboardPaste className="w-3.5 h-3.5 text-indigo-400" />
                <span>می‌توانید مستقیماً با کلیدهای <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-indigo-300 font-bold">Ctrl + V</kbd> عکس را پیست کنید!</span>
              </div>
            </div>
          </div>

          {pasteSuccessNotice && (
            <div className="p-2 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-1.5 justify-center">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>{pasteSuccessNotice}</span>
            </div>
          )}

          {/* Thumbnail Preview and Quick Options if image exists */}
          {(project.bgImageUrl || currentSlide?.customImageBg) && (
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={currentSlide?.customImageBg || project.bgImageUrl}
                  alt="Background preview"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-lg object-cover border border-slate-700 shadow-md flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-bold text-slate-200 block truncate">
                    {currentSlide?.customImageBg ? `تصویر اختصاصی اسلاید شماره ${activeSlideIndex + 1}` : 'تصویر پس‌زمینه سراسری (همه اسلایدها)'}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    می‌توانید لایه رنگی و شفافیت روی تصویر را با اسلایدر زیر کنترل کنید.
                  </span>
                </div>
              </div>

              {/* Opacity and Overlay Darkness Slider */}
              <div className="pt-2 border-t border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-400" />
                    <span>شفافیت و تیرگی لایه روی تصویر (Overlay Opacity):</span>
                  </span>
                  <span className="font-mono font-bold text-indigo-400 px-2 py-0.5 rounded bg-indigo-950/60 border border-indigo-800/50">
                    {Math.round(((currentSlide?.imageOverlayOpacity ?? project.bgOverlayOpacity ?? 0.4) * 100))}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="0.95"
                  step="0.05"
                  value={currentSlide?.imageOverlayOpacity ?? project.bgOverlayOpacity ?? 0.4}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    if (currentSlide?.customImageBg) {
                      const updatedSlides = [...project.slides];
                      if (updatedSlides[activeSlideIndex]) {
                        updatedSlides[activeSlideIndex] = {
                          ...updatedSlides[activeSlideIndex],
                          imageOverlayOpacity: val,
                        };
                        onChangeProject({ slides: updatedSlides });
                      }
                    } else {
                      onChangeProject({ bgOverlayOpacity: val });
                    }
                  }}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>شفاف کامل (۰٪)</span>
                  <span>متعادل (۴۰٪)</span>
                  <span>تاریک‌تر و پررنگ (۹۵٪)</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </CollapsibleSection>

      {/* 2. Aspect Ratio & Dimensions */}
      <CollapsibleSection
        id="aspect_ratio"
        title="ابعاد و نسبت تصویر اسلایدها"
        subtitle="سایز استاندارد ۴:۵ اینستاگرام، ۱:۱ مربعی، استوری ۹:۱۶ و ۱۶:۹ افقی"
        icon={Maximize2}
        isOpen={openSections.aspect_ratio}
        onToggle={() => toggleSection('aspect_ratio')}
        badge={
          <span className="text-[10px] font-mono bg-indigo-950/60 text-indigo-400 border border-indigo-800/40 px-2 py-0.5 rounded-md font-bold">
            {project.aspectRatio}
          </span>
        }
      >
        <div className="grid grid-cols-2 gap-2 pt-2">
          {ASPECT_RATIOS.map((ratio) => {
            const isSelected = project.aspectRatio === ratio.id;
            return (
              <button
                key={ratio.id}
                onClick={() => onChangeProject({ aspectRatio: ratio.id })}
                className={`p-2.5 rounded-xl border text-right transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-200 shadow-sm ring-1 ring-indigo-500/50'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono">{ratio.label}</span>
                  {isSelected && <span className="w-2 h-2 rounded-full bg-indigo-500" />}
                </div>
                <p className="text-[10px] text-slate-400 mt-1 line-clamp-1">{ratio.desc}</p>
              </button>
            );
          })}
        </div>
      </CollapsibleSection>

      {/* 3. Color Palettes Selection */}
      <CollapsibleSection
        id="palette"
        title="پالت‌های رنگی و تم اسلایدها"
        subtitle="پالت‌های مدرن گرادیان و امکان تنظیم دقیق کدهای رنگی"
        icon={Palette}
        isOpen={openSections.palette}
        onToggle={() => toggleSection('palette')}
        badge={
          <span className="text-[10px] bg-indigo-950/60 text-indigo-300 border border-indigo-800/40 px-2 py-0.5 rounded-md font-bold">
            {project.palette.nameFa}
          </span>
        }
        headerAction={
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowCustomPalette(!showCustomPalette);
              if (!openSections.palette) toggleSection('palette');
            }}
            className="text-[11px] font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer px-2 py-0.5 rounded-lg bg-indigo-950/40 border border-indigo-800/30"
          >
            <Pipette className="w-3 h-3" />
            <span>{showCustomPalette ? 'بستن رنگ‌ها' : 'رنگ‌های سفارشی'}</span>
          </button>
        }
      >
        <div className="space-y-3 pt-2">
          {/* Preset Palettes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-64 overflow-y-auto pr-1">
            {COLOR_PALETTES.map((p) => {
              const isSelected = project.palette.id === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => handlePaletteSelect(p)}
                  className={`p-2.5 rounded-xl border transition-all flex items-center justify-between gap-3 text-right cursor-pointer ${
                    isSelected
                      ? 'border-indigo-500 bg-indigo-950/40 ring-1 ring-indigo-500'
                      : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className="flex items-center -space-x-1.5 space-x-reverse">
                      <span className="w-4 h-4 rounded-full border border-slate-800" style={{ background: p.background }} />
                      <span className="w-4 h-4 rounded-full border border-slate-800" style={{ background: p.cardBg }} />
                      <span className="w-4 h-4 rounded-full border border-slate-800" style={{ background: p.accent }} />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-200 block">{p.nameFa}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{p.name}</span>
                    </div>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                </button>
              );
            })}
          </div>

          {/* Custom Color Pickers */}
          {showCustomPalette && (
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3 mt-2">
              <h4 className="text-xs font-bold text-slate-300">شخصی‌سازی دقیق کدهای رنگی:</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">رنگ پس‌زمینه:</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={project.palette.background}
                      onChange={(e) => handleCustomColorChange('background', e.target.value)}
                      className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                    />
                    <span className="text-xs font-mono text-slate-300">{project.palette.background}</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">رنگ کارت‌ها:</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={project.palette.cardBg}
                      onChange={(e) => handleCustomColorChange('cardBg', e.target.value)}
                      className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                    />
                    <span className="text-xs font-mono text-slate-300">{project.palette.cardBg}</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">رنگ اکسنت (تاکید):</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={project.palette.accent}
                      onChange={(e) => handleCustomColorChange('accent', e.target.value)}
                      className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                    />
                    <span className="text-xs font-mono text-slate-300">{project.palette.accent}</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">رنگ متن اصلی:</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={project.palette.textPrimary}
                      onChange={(e) => handleCustomColorChange('textPrimary', e.target.value)}
                      className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                    />
                    <span className="text-xs font-mono text-slate-300">{project.palette.textPrimary}</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">رنگ متن فرعی:</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={project.palette.textSecondary}
                      onChange={(e) => handleCustomColorChange('textSecondary', e.target.value)}
                      className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                    />
                    <span className="text-xs font-mono text-slate-300">{project.palette.textSecondary}</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">رنگ خطوط و کادر:</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={project.palette.border}
                      onChange={(e) => handleCustomColorChange('border', e.target.value)}
                      className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                    />
                    <span className="text-xs font-mono text-slate-300">{project.palette.border}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </CollapsibleSection>

      {/* 4. Text Sizing & Scaling Controls */}
      <CollapsibleSection
        id="text_scale"
        title="تنظیم دقیق سایز تمام بخش‌های متنی"
        subtitle="کنترل مقیاس کلی، تیترها، بدنه، برچسب‌ها و فوتر با اسلایدر"
        icon={Sliders}
        isOpen={openSections.text_scale}
        onToggle={() => toggleSection('text_scale')}
        badge={
          <span className="text-[10px] font-mono bg-indigo-950/60 text-indigo-400 border border-indigo-800/40 px-2 py-0.5 rounded-md font-bold">
            {project.textScale ?? 100}٪
          </span>
        }
        headerAction={
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleResetScales();
            }}
            className="text-[11px] font-bold text-slate-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer transition-colors px-2 py-0.5 rounded-lg bg-slate-800/60"
            title="ریست به ۱۰۰٪"
          >
            <RotateCcw className="w-3 h-3" />
            <span>ریست</span>
          </button>
        }
      >
        <div className="space-y-3.5 pt-2">
          {/* Overall Text Scale */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <ZoomIn className="w-3.5 h-3.5 text-indigo-400" />
                <span>مقیاس کلی تمام متن‌ها (Overall Scale):</span>
              </span>
              <span className="font-mono font-bold text-indigo-400 px-2 py-0.5 rounded bg-indigo-950/60 border border-indigo-800/50">
                {project.textScale ?? 100}٪
              </span>
            </div>
            <input
              type="range"
              min="70"
              max="150"
              step="5"
              value={project.textScale ?? 100}
              onChange={(e) => onChangeProject({ textScale: Number(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Headline Scale */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Heading className="w-3.5 h-3.5 text-indigo-400" />
                <span>سایز تیترها و عناوین اصلی (Headlines):</span>
              </span>
              <span className="font-mono font-bold text-indigo-400 px-2 py-0.5 rounded bg-indigo-950/60 border border-indigo-800/50">
                {project.headlineScale ?? 100}٪
              </span>
            </div>
            <input
              type="range"
              min="70"
              max="160"
              step="5"
              value={project.headlineScale ?? 100}
              onChange={(e) => onChangeProject({ headlineScale: Number(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Body Scale */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-indigo-400" />
                <span>سایز متن‌های بدنه، لیست‌ها و توضیحات (Body Text):</span>
              </span>
              <span className="font-mono font-bold text-indigo-400 px-2 py-0.5 rounded bg-indigo-950/60 border border-indigo-800/50">
                {project.bodyScale ?? 100}٪
              </span>
            </div>
            <input
              type="range"
              min="70"
              max="150"
              step="5"
              value={project.bodyScale ?? 100}
              onChange={(e) => onChangeProject({ bodyScale: Number(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Badge & Top Header Scale */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Bookmark className="w-3.5 h-3.5 text-indigo-400" />
                <span>سایز برچسب‌ها، شماره صفحه و هدر برند (Badges & Header):</span>
              </span>
              <span className="font-mono font-bold text-indigo-400 px-2 py-0.5 rounded bg-indigo-950/60 border border-indigo-800/50">
                {project.badgeScale ?? 100}٪
              </span>
            </div>
            <input
              type="range"
              min="70"
              max="150"
              step="5"
              value={project.badgeScale ?? 100}
              onChange={(e) => onChangeProject({ badgeScale: Number(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Footer & CTA Scale */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Send className="w-3.5 h-3.5 text-indigo-400" />
                <span>سایز فوتر و نشانگر ورق زدن (Footer & Swipe):</span>
              </span>
              <span className="font-mono font-bold text-indigo-400 px-2 py-0.5 rounded bg-indigo-950/60 border border-indigo-800/50">
                {project.footerScale ?? 100}٪
              </span>
            </div>
            <input
              type="range"
              min="70"
              max="150"
              step="5"
              value={project.footerScale ?? 100}
              onChange={(e) => onChangeProject({ footerScale: Number(e.target.value) })}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>
        </div>
      </CollapsibleSection>

      {/* 5. Typography & Fonts Selection */}
      <CollapsibleSection
        id="typography"
        title="تایپوگرافی و فونت اسلایدها"
        subtitle="۱۲ فونت استاندارد فارسی و لاتین با پیش‌نمایش زنده"
        icon={Type}
        isOpen={openSections.typography}
        onToggle={() => toggleSection('typography')}
        badge={
          <span className="text-[10px] bg-indigo-950/60 text-indigo-300 border border-indigo-800/40 px-2 py-0.5 rounded-md font-bold">
            {FONT_OPTIONS.find((f) => f.id === project.fontFamily)?.label.split(' ')[0] || 'فونت'}
          </span>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1 pt-2">
          {FONT_OPTIONS.map((font) => {
            const isSelected = project.fontFamily === font.id;
            return (
              <button
                key={font.id}
                onClick={() => onChangeProject({ fontFamily: font.id })}
                className={`p-2.5 rounded-xl border text-right flex items-center justify-between transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-200 shadow-sm ring-1 ring-indigo-500/50'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold truncate">{font.label}</span>
                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400">{font.category}</span>
                  </div>
                  <span className={`text-sm mt-1 text-slate-300 block truncate ${font.className}`}>{font.preview}</span>
                </div>
                {isSelected && <Check className="w-4 h-4 text-indigo-400 shrink-0 mr-1" />}
              </button>
            );
          })}
        </div>
      </CollapsibleSection>

      {/* 6. Background Style & Textures */}
      <CollapsibleSection
        id="bg_style"
        title={`سبک و بافت پس‌زمینه (${BG_STYLES.length} بافت و افکت)`}
        subtitle="پترن‌های هندسی، توپوگرافی، افکت‌های نوری، نئون و مینیمال"
        icon={Sparkles}
        isOpen={openSections.bg_style}
        onToggle={() => toggleSection('bg_style')}
        badge={
          <span className="text-[10px] bg-indigo-950/60 text-indigo-300 border border-indigo-800/40 px-2 py-0.5 rounded-md font-bold">
            {BG_STYLES.find((s) => s.id === project.bgStyle)?.label.split(' ')[0] || 'سبک'}
          </span>
        }
      >
        <div className="space-y-3 pt-2">
          {/* Category Tabs */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-[11px] overflow-x-auto">
            <button
              onClick={() => setBgCategoryFilter('all')}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
                bgCategoryFilter === 'all'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              همه ({BG_STYLES.length})
            </button>
            <button
              onClick={() => setBgCategoryFilter('pattern')}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
                bgCategoryFilter === 'pattern'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              بافت و پترن ({BG_STYLES.filter((s) => s.category === 'pattern').length})
            </button>
            <button
              onClick={() => setBgCategoryFilter('glow')}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
                bgCategoryFilter === 'glow'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              هاله و نوری ({BG_STYLES.filter((s) => s.category === 'glow').length})
            </button>
            <button
              onClick={() => setBgCategoryFilter('minimal')}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
                bgCategoryFilter === 'minimal'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              مینیمال و مدرن ({BG_STYLES.filter((s) => s.category === 'minimal').length})
            </button>
          </div>

          {/* Filtered Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
            {BG_STYLES.filter(
              (style) => bgCategoryFilter === 'all' || style.category === bgCategoryFilter
            ).map((style) => {
              const isSelected = project.bgStyle === style.id;
              return (
                <button
                  key={style.id}
                  onClick={() => onChangeProject({ bgStyle: style.id })}
                  className={`p-2.5 rounded-xl border text-right transition-all flex items-start justify-between gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-600/20 border-indigo-500 text-indigo-200 shadow-sm ring-1 ring-indigo-500/50'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold block truncate">{style.label}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5 line-clamp-1">{style.desc}</span>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />}
                </button>
              );
            })}
          </div>
        </div>
      </CollapsibleSection>

      {/* 7. Border & Frame Settings */}
      <CollapsibleSection
        id="border_frame"
        title="کادر و قاب دور اسلایدها (Border)"
        subtitle="کادر یکدست، خط‌چین، نئونی درخشان و تنظیم ضخامت پیکسل"
        icon={Frame}
        isOpen={openSections.border_frame}
        onToggle={() => toggleSection('border_frame')}
        badge={
          <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold ${
            (project.showBorder ?? true)
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              : 'bg-slate-800 text-slate-400 border border-slate-700'
          }`}>
            {(project.showBorder ?? true) ? 'فعال' : 'غیرفعال'}
          </span>
        }
      >
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-200">فعال بودن کادر دور اسلایدها:</span>
            <button
              type="button"
              onClick={() => onChangeProject({ showBorder: !(project.showBorder ?? true) })}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                (project.showBorder ?? true) ? 'bg-indigo-600' : 'bg-slate-700'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  (project.showBorder ?? true) ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {(project.showBorder ?? true) && (
            <div className="space-y-2.5 pt-2 border-t border-slate-800/80">
              {/* Border Style Selection */}
              <div>
                <span className="text-[11px] text-slate-400 block mb-1.5 font-medium">مدل کادر:</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'solid', label: 'یکدست (Solid)' },
                    { id: 'dashed', label: 'خط‌چین (Dashed)' },
                    { id: 'neon', label: 'نئونی درخشان (Neon)' },
                  ].map((st) => (
                    <button
                      key={st.id}
                      onClick={() => onChangeProject({ borderStyle: st.id as any })}
                      className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border transition-all cursor-pointer truncate ${
                        (project.borderStyle || 'solid') === st.id
                          ? 'bg-indigo-600/30 border-indigo-500 text-indigo-200'
                          : 'bg-slate-800/50 border-slate-700/60 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Border Width Selection */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-slate-400 font-medium">ضخامت کادر:</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4].map((width) => (
                    <button
                      key={width}
                      onClick={() => onChangeProject({ borderWidth: width })}
                      className={`w-7 h-7 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer flex items-center justify-center ${
                        (project.borderWidth ?? 1) === width
                          ? 'bg-indigo-600 border-indigo-400 text-white'
                          : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {width}px
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </CollapsibleSection>

      {/* 8. Slide Indicators & Direction */}
      <CollapsibleSection
        id="indicators"
        title="نشانگرها، ورق زدن و جهت چیدمان"
        subtitle="شماره صفحات، دکمه ورق زدن پایین اسلاید و انتخاب راست‌چین / چپ‌چین"
        icon={ArrowLeftRight}
        isOpen={openSections.indicators}
        onToggle={() => toggleSection('indicators')}
      >
        <div className="space-y-4 pt-2">
          {/* Toggle Page Numbers */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-slate-300">
              <Hash className="w-3.5 h-3.5 text-slate-400" />
              <span>نمایش شماره و تعداد صفحات (مثلاً ۱ از ۷)</span>
            </div>
            <button
              type="button"
              onClick={() => {
                const current = project.showPageNumbers ?? project.brandKit.showPageNumbers ?? true;
                const next = !current;
                onChangeProject({
                  showPageNumbers: next,
                  brandKit: { ...project.brandKit, showPageNumbers: next },
                });
              }}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                (project.showPageNumbers ?? project.brandKit.showPageNumbers ?? true)
                  ? 'bg-indigo-600'
                  : 'bg-slate-700'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  (project.showPageNumbers ?? project.brandKit.showPageNumbers ?? true)
                    ? 'translate-x-4'
                    : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Toggle Swipe Indicator */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-300">
              <ArrowLeftRight className="w-3.5 h-3.5 text-slate-400" />
              <span>دکمه «ورق بزنید» در پایین اسلایدها</span>
            </div>
            <button
              type="button"
              onClick={() => {
                const current = project.showSwipeIndicator ?? project.brandKit.showSwipeIndicator ?? true;
                const next = !current;
                onChangeProject({
                  showSwipeIndicator: next,
                  brandKit: { ...project.brandKit, showSwipeIndicator: next },
                });
              }}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                (project.showSwipeIndicator ?? project.brandKit.showSwipeIndicator ?? true)
                  ? 'bg-indigo-600'
                  : 'bg-slate-700'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  (project.showSwipeIndicator ?? project.brandKit.showSwipeIndicator ?? true)
                    ? 'translate-x-4'
                    : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Custom Swipe Text */}
          {(project.showSwipeIndicator ?? project.brandKit.showSwipeIndicator ?? true) && (
            <div className="pt-1.5">
              <label className="text-[11px] text-slate-400 block mb-1 font-medium">
                متن دلخواه ورق زدن:
              </label>
              <input
                type="text"
                value={project.swipeText ?? project.brandKit.swipeText ?? (project.direction === 'rtl' ? 'ورق بزنید' : 'Swipe')}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangeProject({
                    swipeText: val,
                    brandKit: { ...project.brandKit, swipeText: val },
                  });
                }}
                placeholder="مثلاً: ورق بزنید 👈 یا بعدی"
                className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          )}

          {/* Direction Switcher (RTL / LTR) */}
          <div className="pt-2 border-t border-slate-800/80 space-y-2">
            <label className="text-xs font-bold text-slate-200 block">جهت چیدمان متن:</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onChangeProject({ direction: 'rtl' })}
                className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  project.direction === 'rtl'
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400'
                }`}
              >
                <AlignRight className="w-4 h-4" />
                <span>راست‌چین (فارسی / RTL)</span>
              </button>
              <button
                onClick={() => onChangeProject({ direction: 'ltr' })}
                className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  project.direction === 'ltr'
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400'
                }`}
              >
                <AlignLeft className="w-4 h-4" />
                <span>چپ‌چین (انگلیسی / LTR)</span>
              </button>
            </div>
          </div>
        </div>
      </CollapsibleSection>
    </div>
  );
};
