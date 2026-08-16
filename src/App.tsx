import React, { useState, useEffect, useRef } from 'react';
import { CarouselProject, SlideContent, BrandKit, ColorPalette, AISettings } from './types';
import { PRESET_TEMPLATES } from './data/templates';
import { COLOR_PALETTES } from './data/palettes';
import { SlideCanvas } from './components/SlideCanvas';
import { SlideEditor } from './components/SlideEditor';
import { DesignSettingsPanel } from './components/DesignSettingsPanel';
import { AIGeneratorModal } from './components/AIGeneratorModal';
import { AISettingsModal } from './components/AISettingsModal';
import { ExportModal } from './components/ExportModal';
import { TemplatesDrawer } from './components/TemplatesDrawer';
import { BrandKitModal } from './components/BrandKitModal';
import { SavedProjectsDrawer } from './components/SavedProjectsDrawer';
import { HelpGuideModal } from './components/HelpGuideModal';
import { MobileBottomNav, MobileTab } from './components/MobileBottomNav';
import { MobileQuickMenu } from './components/MobileQuickMenu';
import { PostCraftLogo } from './components/PostCraftLogo';
import { getStandardDimensions } from './utils/export';
import { 
  Sparkles, 
  Download, 
  Layers, 
  Folder, 
  Plus, 
  ChevronLeft, 
  ChevronRight, 
  Save, 
  Shield, 
  Copy, 
  Check, 
  Eye, 
  Grid, 
  Trash2, 
  Edit3, 
  Palette, 
  Share2, 
  MessageSquare,
  ArrowRight,
  ArrowLeft,
  Smartphone,
  CheckCircle2,
  Loader2,
  Bot,
  Settings2,
  Globe,
  Zap,
  BookOpen,
  Menu
} from 'lucide-react';

export default function App() {
  // Main Carousel Project State
  const [project, setProject] = useState<CarouselProject>(PRESET_TEMPLATES[0]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'single' | 'grid'>('single');
  const [sidebarTab, setSidebarTab] = useState<'editor' | 'design' | 'caption'>('editor');
  
  // AI Settings State
  const [aiSettings, setAiSettings] = useState<AISettings>({
    provider: 'gemini',
    geminiModel: 'gemini-3.7-flash',
    openrouterModel: 'deepseek/deepseek-chat',
  });

  // Modals & Drawers
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isAiSettingsOpen, setIsAiSettingsOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isTemplatesOpen, setIsTemplatesOpen] = useState(false);
  const [isBrandKitOpen, setIsBrandKitOpen] = useState(false);
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [isHelpGuideOpen, setIsHelpGuideOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Mobile active screen tab (preview vs editor vs design vs caption)
  const [mobileScreenTab, setMobileScreenTab] = useState<'preview' | 'editor' | 'design' | 'caption'>('editor');

  // Persistence status
  const [isSaving, setIsSaving] = useState(false);
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Refs for slide elements capture
  const exportContainerRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Load saved default brand kit & AI settings from NeDB on mount
  useEffect(() => {
    fetch('/api/brand-kit')
      .then((res) => res.json())
      .then((kit) => {
        if (kit) {
          setProject((prev) => ({
            ...prev,
            brandKit: { ...prev.brandKit, ...kit },
          }));
        }
      })
      .catch((err) => console.log('Brand kit initial load:', err));

    fetch('/api/ai-settings')
      .then((res) => res.json())
      .then((settings) => {
        if (settings && typeof settings === 'object') {
          setAiSettings((prev) => ({
            ...prev,
            ...settings,
            provider: settings.provider || prev.provider || 'gemini',
          }));
        }
      })
      .catch((err) => console.log('AI settings initial load:', err));
  }, []);

  // Global Keyboard Shortcuts & Paste (Ctrl+V / Cmd+V) Handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement as HTMLElement | null;
      const isInput =
        activeEl &&
        (activeEl.tagName === 'INPUT' ||
          activeEl.tagName === 'TEXTAREA' ||
          activeEl.isContentEditable);

      if (isInput) return;

      if (e.key === 'ArrowLeft') {
        if (currentSlideIndex < project.slides.length - 1) {
          setCurrentSlideIndex((prev) => prev + 1);
        }
      } else if (e.key === 'ArrowRight') {
        if (currentSlideIndex > 0) {
          setCurrentSlideIndex((prev) => prev - 1);
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSaveToDatabase();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        setIsExportModalOpen(true);
      } else if (e.key === 'F1' || (e.shiftKey && e.key === '?')) {
        e.preventDefault();
        setIsHelpGuideOpen(true);
      }
    };

    const handleGlobalPaste = (e: ClipboardEvent) => {
      const activeEl = document.activeElement as HTMLElement | null;
      const isInput =
        activeEl &&
        (activeEl.tagName === 'INPUT' ||
          activeEl.tagName === 'TEXTAREA' ||
          activeEl.isContentEditable);

      if (isInput) return;

      if (e.clipboardData && e.clipboardData.items) {
        for (let i = 0; i < e.clipboardData.items.length; i++) {
          const item = e.clipboardData.items[i];
          if (item.type.startsWith('image/')) {
            const file = item.getAsFile();
            if (file) {
              e.preventDefault();
              const reader = new FileReader();
              reader.onload = () => {
                const dataUrl = reader.result as string;
                if (dataUrl) {
                  setProject((prev) => {
                    const nextSlides = [...prev.slides];
                    if (nextSlides[currentSlideIndex]) {
                      nextSlides[currentSlideIndex] = {
                        ...nextSlides[currentSlideIndex],
                        customImageBg: dataUrl,
                      };
                    }
                    return { ...prev, slides: nextSlides };
                  });

                  setSaveToast(
                    `📸 تصویر پس‌زمینه اسلاید شماره ${currentSlideIndex + 1} با موفقیت الصاق (Ctrl+V) شد!`
                  );
                  setTimeout(() => setSaveToast(null), 4000);
                }
              };
              reader.readAsDataURL(file);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('paste', handleGlobalPaste);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('paste', handleGlobalPaste);
    };
  }, [currentSlideIndex, project.slides.length]);

  // Save current project to NeDB database
  const handleSaveToDatabase = async () => {
    try {
      setIsSaving(true);
      const res = await fetch('/api/carousels', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(project),
      });
      if (res.ok) {
        setSaveToast('پروژه با موفقیت در دیتابیس NeDB ذخیره شد!');
        setTimeout(() => setSaveToast(null), 3000);
      }
    } catch (err) {
      console.error('Save failed:', err);
      setSaveToast('خطا در ذخیره‌سازی پروژه');
      setTimeout(() => setSaveToast(null), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  // Slide CRUD Operations
  const handleUpdateSlide = (updated: SlideContent) => {
    const updatedSlides = [...project.slides];
    updatedSlides[currentSlideIndex] = updated;
    setProject({ ...project, slides: updatedSlides });
  };

  const handleAddNewSlide = () => {
    const newSlide: SlideContent = {
      id: `slide-${Date.now()}`,
      layout: 'listicle_steps',
      badgeText: `نکته ${project.slides.length + 1}`,
      headline: 'عنوان اصلی اسلاید جدید',
      subheadline: 'توضیحات یا زیرعنوان این اسلاید را اینجا وارد کنید',
      listItems: [
        { id: `i1`, title: 'مورد اول', description: 'توضیح کوتاه مورد اول', highlight: 'ویژه' },
        { id: `i2`, title: 'مورد دوم', description: 'توضیح کوتاه مورد دوم' },
      ],
    };
    const updatedSlides = [...project.slides, newSlide];
    setProject({ ...project, slides: updatedSlides });
    setCurrentSlideIndex(updatedSlides.length - 1);
  };

  const handleDuplicateSlide = () => {
    const current = project.slides[currentSlideIndex];
    if (!current) return;
    const duplicated: SlideContent = {
      ...JSON.parse(JSON.stringify(current)),
      id: `slide-${Date.now()}`,
      headline: `${current.headline} (کپی)`,
    };
    const updatedSlides = [...project.slides];
    updatedSlides.splice(currentSlideIndex + 1, 0, duplicated);
    setProject({ ...project, slides: updatedSlides });
    setCurrentSlideIndex(currentSlideIndex + 1);
  };

  const handleDeleteSlide = (indexToDelete?: number) => {
    const targetIdx = indexToDelete ?? currentSlideIndex;
    if (project.slides.length <= 1) return;
    const updatedSlides = project.slides.filter((_, idx) => idx !== targetIdx);
    setProject({ ...project, slides: updatedSlides });
    if (currentSlideIndex >= updatedSlides.length) {
      setCurrentSlideIndex(updatedSlides.length - 1);
    }
  };

  const handleMoveSlide = (direction: 'left' | 'right', e: React.MouseEvent) => {
    e.stopPropagation();
    const newIndex = direction === 'left' ? currentSlideIndex - 1 : currentSlideIndex + 1;
    if (newIndex < 0 || newIndex >= project.slides.length) return;
    const updatedSlides = [...project.slides];
    const temp = updatedSlides[currentSlideIndex];
    updatedSlides[currentSlideIndex] = updatedSlides[newIndex];
    updatedSlides[newIndex] = temp;
    setProject({ ...project, slides: updatedSlides });
    setCurrentSlideIndex(newIndex);
  };

  // Helper to extract DOM elements for export
  const getSlideElements = (): HTMLElement[] => {
    const refs = slideRefs.current.filter((el): el is HTMLDivElement => Boolean(el));
    if (refs.length === project.slides.length) {
      return refs;
    }
    if (exportContainerRef.current) {
      const directSlideCanvases = exportContainerRef.current.querySelectorAll('.slide-export-target > div');
      if (directSlideCanvases.length > 0) {
        return Array.from(directSlideCanvases) as HTMLElement[];
      }
      const targets = exportContainerRef.current.querySelectorAll('.slide-export-target');
      if (targets.length > 0) {
        return Array.from(targets) as HTMLElement[];
      }
    }
    return refs;
  };

  const currentSlide = project.slides[currentSlideIndex] || project.slides[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white pb-20 lg:pb-0">
      {/* TOP NAVBAR */}
      <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-3 sm:px-4 py-2.5 sm:py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* Logo & Project Title */}
          <div className="flex items-center gap-2 sm:gap-3">
            <PostCraftLogo size="md" showText={true} />
            <div className="h-6 w-px bg-slate-800 hidden md:block" />
            <div className="hidden sm:flex items-center gap-2">
              <input
                type="text"
                value={project.title}
                onChange={(e) => setProject({ ...project, title: e.target.value })}
                placeholder="عنوان پروژه..."
                className="bg-slate-900/60 border border-slate-800 hover:border-slate-700 rounded-lg px-2.5 py-1 text-xs sm:text-sm font-bold text-slate-200 focus:outline-none focus:border-indigo-500 max-w-[140px] sm:max-w-[200px]"
                title="تغییر عنوان پروژه"
              />
            </div>
          </div>

          {/* Action Tools: Desktop Full Bar */}
          <div className="hidden lg:flex items-center gap-2">
            {/* AI Generator Button */}
            <button
              onClick={() => setIsAiModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>تولید با هوش مصنوعی</span>
            </button>

            {/* AI Provider & API Settings Button */}
            <button
              onClick={() => setIsAiSettingsOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold border border-slate-800 hover:border-indigo-500/40 transition-colors cursor-pointer"
              title="تنظیمات هوش مصنوعی (OpenRouter / Gemini)"
            >
              <Bot className="w-4 h-4 text-violet-400" />
              <span className="hidden xl:inline">
                {aiSettings.provider === 'openrouter' ? 'مدل OpenRouter' : 'مدل Gemini'}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </button>

            {/* Templates Drawer */}
            <button
              onClick={() => setIsTemplatesOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold border border-slate-800 transition-colors cursor-pointer"
            >
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>قالب‌های آماده</span>
            </button>

            {/* Saved Projects (NeDB) */}
            <button
              onClick={() => setIsProjectsOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold border border-slate-800 transition-colors cursor-pointer"
            >
              <Folder className="w-4 h-4 text-amber-400" />
              <span>پروژه‌ها</span>
            </button>

            {/* Brand Kit */}
            <button
              onClick={() => setIsBrandKitOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold border border-slate-800 transition-colors cursor-pointer"
            >
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>کیت برند</span>
            </button>

            {/* Comprehensive Help & Guide */}
            <button
              onClick={() => setIsHelpGuideOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 text-xs font-bold border border-slate-800 hover:border-amber-500/40 transition-colors cursor-pointer"
              title="راهنمای جامع کار با پست‌کرفت (F1 یا ?)"
            >
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>راهنما</span>
            </button>

            {/* Quick Save to NeDB */}
            <button
              onClick={handleSaveToDatabase}
              disabled={isSaving}
              title="ذخیره در دیتابیس NeDB"
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors cursor-pointer"
            >
              {isSaving ? <Loader2 className="w-4 h-4 animate-spin text-indigo-400" /> : <Save className="w-4 h-4" />}
            </button>

            {/* Export Modal Button */}
            <button
              onClick={() => setIsExportModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/25 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>خروجی زیپ و PDF</span>
            </button>
          </div>

          {/* Action Tools: Mobile Compact Bar */}
          <div className="lg:hidden flex items-center gap-1.5">
            {/* Quick AI Button */}
            <button
              onClick={() => setIsAiModalOpen(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-bold shadow-md shadow-indigo-600/20 active:scale-95 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-[11px]">هوش مصنوعی</span>
            </button>

            {/* Quick Save to NeDB */}
            <button
              onClick={handleSaveToDatabase}
              disabled={isSaving}
              title="ذخیره در دیتابیس"
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 active:scale-95 transition-all cursor-pointer"
            >
              {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-400" /> : <Save className="w-3.5 h-3.5" />}
            </button>

            {/* Quick Export Button */}
            <button
              onClick={() => setIsExportModalOpen(true)}
              title="خروجی و دانلود"
              className="p-2 rounded-xl bg-emerald-600 text-white shadow-md shadow-emerald-600/20 active:scale-95 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
            </button>

            {/* More Menu Drawer Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              title="سایر ابزارها و تنظیمات"
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 active:scale-95 transition-all cursor-pointer"
            >
              <Menu className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Save Notification Toast */}
      {saveToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-2xl flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{saveToast}</span>
        </div>
      )}

      {/* MOBILE SEGMENTED VIEW SWITCHER (lg:hidden) */}
      <div className="lg:hidden max-w-7xl mx-auto w-full px-3 pt-3">
        <div className="grid grid-cols-4 gap-1 p-1 bg-slate-900/90 rounded-2xl border border-slate-800 shadow-lg">
          <button
            onClick={() => {
              setMobileScreenTab('preview');
            }}
            className={`py-2 px-1 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${
              mobileScreenTab === 'preview'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Eye className="w-3.5 h-3.5 shrink-0" />
            <span>پیش‌نمایش</span>
          </button>

          <button
            onClick={() => {
              setMobileScreenTab('editor');
              setSidebarTab('editor');
            }}
            className={`py-2 px-1 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${
              mobileScreenTab === 'editor'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5 shrink-0" />
            <span>محتوا</span>
          </button>

          <button
            onClick={() => {
              setMobileScreenTab('design');
              setSidebarTab('design');
            }}
            className={`py-2 px-1 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${
              mobileScreenTab === 'design'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Palette className="w-3.5 h-3.5 shrink-0" />
            <span>طراحی</span>
          </button>

          <button
            onClick={() => {
              setMobileScreenTab('caption');
              setSidebarTab('caption');
            }}
            className={`py-2 px-1 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${
              mobileScreenTab === 'caption'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 shrink-0" />
            <span>کپشن</span>
          </button>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <main className="max-w-7xl mx-auto w-full flex-1 p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: PREVIEW CANVAS & SLIDE STRIP (Desktop always visible, Mobile visible when mobileScreenTab === 'preview') */}
        <div className={`lg:col-span-7 xl:col-span-8 flex flex-col gap-4 ${mobileScreenTab !== 'preview' ? 'hidden lg:flex' : 'flex'}`}>
          {/* Top Bar above Canvas: View Mode & Quick Controls */}
          <div className="flex items-center justify-between bg-slate-900/60 p-2.5 rounded-2xl border border-slate-800/80">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('single')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'single'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>نمای تکی</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>نمای همزمان همه اسلایدها</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span>نسبت: {project.aspectRatio}</span>
              <span>•</span>
              <span>{project.slides.length} اسلاید</span>
            </div>
          </div>

          {/* CANVAS PREVIEW AREA */}
          {viewMode === 'single' ? (
            <div className="relative flex flex-col items-center justify-center p-3 sm:p-6 bg-slate-900/40 rounded-3xl border border-slate-800/80 shadow-2xl min-h-[380px] sm:min-h-[420px]">
              {/* Previous / Next Slide Nav Buttons */}
              <button
                onClick={() => setCurrentSlideIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentSlideIndex === 0}
                className="absolute left-2 sm:left-4 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-900/90 hover:bg-slate-800 text-slate-200 flex items-center justify-center border border-slate-700 shadow-xl disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
                title="اسلاید قبلی"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={() => setCurrentSlideIndex((prev) => Math.min(project.slides.length - 1, prev + 1))}
                disabled={currentSlideIndex === project.slides.length - 1}
                className="absolute right-2 sm:right-4 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-900/90 hover:bg-slate-800 text-slate-200 flex items-center justify-center border border-slate-700 shadow-xl disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
                title="اسلاید بعدی"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* The Active Slide Canvas Card */}
              <div className="w-full max-w-[420px] rounded-3xl overflow-hidden shadow-2xl border border-slate-800 ring-1 ring-white/10">
                <SlideCanvas
                  slide={currentSlide}
                  index={currentSlideIndex}
                  totalSlides={project.slides.length}
                  palette={project.palette}
                  brandKit={project.brandKit}
                  aspectRatio={project.aspectRatio}
                  bgStyle={project.bgStyle}
                  fontFamily={project.fontFamily}
                  direction={project.direction}
                  customBgImage={project.bgImageUrl}
                  overlayOpacity={project.bgOverlayOpacity}
                  textScale={project.textScale}
                  headlineScale={project.headlineScale}
                  bodyScale={project.bodyScale}
                  badgeScale={project.badgeScale}
                  footerScale={project.footerScale}
                  showBorder={project.showBorder ?? true}
                  borderWidth={project.borderWidth ?? 1}
                  borderColor={project.borderColor}
                  borderStyle={project.borderStyle ?? 'solid'}
                  showPageNumbers={project.showPageNumbers ?? project.brandKit.showPageNumbers ?? true}
                  showSwipeIndicator={project.showSwipeIndicator ?? project.brandKit.showSwipeIndicator ?? true}
                  swipeText={project.swipeText ?? project.brandKit.swipeText}
                />
              </div>
            </div>
          ) : (
            /* ALL SLIDES GRID STREAM VIEW */
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 bg-slate-900/40 p-4 rounded-3xl border border-slate-800/80 max-h-[700px] overflow-y-auto">
              {project.slides.map((s, idx) => (
                <div
                  key={s.id || idx}
                  onClick={() => {
                    setCurrentSlideIndex(idx);
                    setViewMode('single');
                  }}
                  className={`rounded-2xl overflow-hidden border transition-all cursor-pointer relative group ${
                    currentSlideIndex === idx ? 'ring-2 ring-indigo-500 border-indigo-500' : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <SlideCanvas
                    slide={s}
                    index={idx}
                    totalSlides={project.slides.length}
                    palette={project.palette}
                    brandKit={project.brandKit}
                    aspectRatio={project.aspectRatio}
                    bgStyle={project.bgStyle}
                    fontFamily={project.fontFamily}
                    direction={project.direction}
                    customBgImage={project.bgImageUrl}
                    overlayOpacity={project.bgOverlayOpacity}
                    textScale={project.textScale}
                    headlineScale={project.headlineScale}
                    bodyScale={project.bodyScale}
                    badgeScale={project.badgeScale}
                    footerScale={project.footerScale}
                    showBorder={project.showBorder ?? true}
                    borderWidth={project.borderWidth ?? 1}
                    borderColor={project.borderColor}
                    borderStyle={project.borderStyle ?? 'solid'}
                    showPageNumbers={project.showPageNumbers ?? project.brandKit.showPageNumbers ?? true}
                    showSwipeIndicator={project.showSwipeIndicator ?? project.brandKit.showSwipeIndicator ?? true}
                    swipeText={project.swipeText ?? project.brandKit.swipeText}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <span className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-lg">
                      ویرایش این اسلاید
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* BOTTOM SLIDE THUMBNAIL STRIP */}
          <div className="bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                <span>مدیریت و ترتیب اسلایدها:</span>
              </span>
              <button
                onClick={handleAddNewSlide}
                className="flex items-center gap-1 px-3 py-1 bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 rounded-lg text-xs font-bold border border-indigo-500/30 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>افزودن اسلاید جدید</span>
              </button>
            </div>

            {/* Horizontal Thumbnails Carousel */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2 pt-1">
              {project.slides.map((s, idx) => {
                const isSelected = currentSlideIndex === idx;
                return (
                  <div
                    key={s.id || idx}
                    onClick={() => setCurrentSlideIndex(idx)}
                    className={`relative flex-shrink-0 w-24 sm:w-28 rounded-xl overflow-hidden border-2 transition-all cursor-pointer group ${
                      isSelected
                        ? 'border-indigo-500 ring-2 ring-indigo-500/50 scale-105 shadow-lg'
                        : 'border-slate-800 hover:border-slate-700 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="pointer-events-none scale-75 origin-top-left w-[133.3%] h-[133.3%]">
                      <SlideCanvas
                        slide={s}
                        index={idx}
                        totalSlides={project.slides.length}
                        palette={project.palette}
                        brandKit={{ ...project.brandKit, showOnSlides: false }}
                        aspectRatio={project.aspectRatio}
                        bgStyle={project.bgStyle}
                        fontFamily={project.fontFamily}
                        direction={project.direction}
                        customBgImage={project.bgImageUrl}
                        overlayOpacity={project.bgOverlayOpacity}
                        textScale={project.textScale}
                        headlineScale={project.headlineScale}
                        bodyScale={project.bodyScale}
                        badgeScale={project.badgeScale}
                        footerScale={project.footerScale}
                      />
                    </div>

                    <div className="absolute top-1 right-1 px-1.5 py-0.5 rounded bg-black/80 backdrop-blur-md text-[10px] font-bold font-mono text-white">
                      {idx + 1}
                    </div>

                    {/* Quick Move / Delete controls on thumbnail hover */}
                    {isSelected && (
                      <div className="absolute bottom-0 inset-x-0 bg-slate-950/90 backdrop-blur-md py-1 px-1 flex items-center justify-around border-t border-slate-800">
                        <button
                          onClick={(e) => handleMoveSlide('left', e)}
                          disabled={idx === 0}
                          title="جابجایی به چپ"
                          className="text-slate-400 hover:text-white disabled:opacity-20 cursor-pointer"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteSlide(idx);
                          }}
                          disabled={project.slides.length <= 1}
                          title="حذف اسلاید"
                          className="text-slate-400 hover:text-red-400 disabled:opacity-20 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={(e) => handleMoveSlide('right', e)}
                          disabled={idx === project.slides.length - 1}
                          title="جابجایی به راست"
                          className="text-slate-400 hover:text-white disabled:opacity-20 cursor-pointer"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Quick Add Slide Button */}
              <button
                onClick={handleAddNewSlide}
                className="flex-shrink-0 w-24 sm:w-28 aspect-[4/5] rounded-xl border-2 border-dashed border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900/40 text-slate-500 hover:text-indigo-400 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <Plus className="w-6 h-6" />
                <span className="text-[11px] font-bold">اسلاید جدید</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: TABS & EDITORS (Desktop always visible, Mobile visible when not in 'preview') */}
        <div className={`lg:col-span-5 xl:col-span-4 bg-slate-900/60 p-3.5 sm:p-5 rounded-3xl border border-slate-800/80 shadow-2xl ${mobileScreenTab === 'preview' ? 'hidden lg:block' : 'block'}`}>
          {/* Active Slide Switcher Banner on Mobile (helps user switch slides while editing) */}
          <div className="lg:hidden flex items-center justify-between bg-slate-950 p-2.5 rounded-2xl border border-slate-800 mb-4">
            <button
              onClick={() => setCurrentSlideIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentSlideIndex === 0}
              className="p-1.5 rounded-xl bg-slate-900 text-slate-300 disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="text-center">
              <span className="text-xs font-bold text-slate-200">اسلاید {currentSlideIndex + 1} از {project.slides.length}</span>
              <span className="text-[10px] text-slate-500 block">برای مشاهده طرح روی «پیش‌نمایش» بزنید</span>
            </div>
            <button
              onClick={() => setCurrentSlideIndex((prev) => Math.min(project.slides.length - 1, prev + 1))}
              disabled={currentSlideIndex === project.slides.length - 1}
              className="p-1.5 rounded-xl bg-slate-900 text-slate-300 disabled:opacity-30 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Desktop Sidebar Tabs */}
          <div className="hidden lg:flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => {
                  setSidebarTab('editor');
                  setMobileScreenTab('editor');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  sidebarTab === 'editor'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>محتوا و متن</span>
              </button>

              <button
                onClick={() => {
                  setSidebarTab('design');
                  setMobileScreenTab('design');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  sidebarTab === 'design'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Palette className="w-3.5 h-3.5" />
                <span>طراحی و رنگ</span>
              </button>

              <button
                onClick={() => {
                  setSidebarTab('caption');
                  setMobileScreenTab('caption');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  sidebarTab === 'caption'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>کپشن پست</span>
              </button>
            </div>
          </div>

          {/* TAB 1: SLIDE CONTENT EDITOR */}
          {sidebarTab === 'editor' && (
            <SlideEditor
              slide={currentSlide}
              index={currentSlideIndex}
              totalSlides={project.slides.length}
              onUpdateSlide={handleUpdateSlide}
              onDeleteSlide={() => handleDeleteSlide(currentSlideIndex)}
              onDuplicateSlide={handleDuplicateSlide}
              aiSettings={aiSettings}
              onOpenAiSettings={() => setIsAiSettingsOpen(true)}
            />
          )}

          {/* TAB 2: DESIGN & PALETTES */}
          {sidebarTab === 'design' && (
            <DesignSettingsPanel
              project={project}
              activeSlideIndex={currentSlideIndex}
              onChangeProject={(updated) => setProject((prev) => ({ ...prev, ...updated }))}
            />
          )}

          {/* TAB 3: CAPTION & HASHTAGS */}
          {sidebarTab === 'caption' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                    <span>متن کپشن اینستاگرام و لینکدین</span>
                  </h4>
                  <span className="text-[10px] text-slate-400">کپشن اختصاصی و آماده انتشار پست</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      // Auto summarize slides into caption
                      const slideSummary = project.slides
                        .map((s, idx) => `📌 اسلاید ${idx + 1}: ${s.headline}\n${s.subheadline || ''}`)
                        .join('\n\n');
                      const autoCaption = `${project.title}\n\n${slideSummary}\n\n👇 نظر شما چیه؟ در کامنت‌ها بنویسید!\n\n${(project.hashtags || ['تولید_محتوا', 'آموزش', 'پست_اسلایدی']).map((h) => `#${h}`).join(' ')}`;
                      setProject({ ...project, caption: autoCaption });
                      setSaveToast('متن کپشن از روی محتوای اسلایدها ساخته شد!');
                      setTimeout(() => setSaveToast(null), 2500);
                    }}
                    className="px-2.5 py-1 bg-indigo-950/60 hover:bg-indigo-900 border border-indigo-700/50 text-indigo-300 text-xs font-semibold rounded-lg flex items-center gap-1 cursor-pointer transition-all"
                    title="تولید خودکار کپشن از اسلایدها"
                  >
                    <Sparkles className="w-3 h-3 text-indigo-400" />
                    <span>تولید از اسلایدها</span>
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(project.caption || '');
                      setSaveToast('کپشن با موفقیت کپی شد! ✅');
                      setTimeout(() => setSaveToast(null), 2000);
                    }}
                    className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg flex items-center gap-1 cursor-pointer transition-all"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>کپی</span>
                  </button>
                </div>
              </div>

              <div className="relative">
                <textarea
                  rows={9}
                  value={project.caption || ''}
                  onChange={(e) => setProject({ ...project, caption: e.target.value })}
                  placeholder="متن کامل کپشن پست را اینجا بنویسید..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-3.5 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 leading-relaxed font-medium"
                />
                <div className="flex items-center justify-between text-[10px] text-slate-500 px-1 pt-1 font-mono">
                  <span>{(project.caption || '').length} کاراکتر</span>
                  <span>{(project.caption || '').trim().split(/\s+/).filter(Boolean).length} کلمه</span>
                </div>
              </div>

              <div className="space-y-1.5 p-3 bg-slate-950 rounded-2xl border border-slate-800">
                <label className="text-xs font-bold text-slate-200 block mb-1">
                  هشتگ‌های پیشنهادی (با کاما یا فاصله جدا کنید):
                </label>
                <input
                  type="text"
                  value={(project.hashtags || []).join(' ')}
                  onChange={(e) => {
                    const tags = e.target.value
                      .split(/[\s,]+/)
                      .map((t) => t.replace(/^#/, '').trim())
                      .filter((t) => t.length > 0);
                    setProject({ ...project, hashtags: tags });
                  }}
                  placeholder="آموزش هوش_مصنوعی تولید_محتوا فروش"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-indigo-300 focus:outline-none focus:border-indigo-500 font-mono"
                />

                {/* Popular Instagram Hashtags Quick Add */}
                <div className="flex flex-wrap gap-1 pt-1.5">
                  {['تولید_محتوا', 'آموزش', 'هوش_مصنوعی', 'اینستاگرام', 'دیجیتال_مارکتینگ', 'کسب_و_کار', 'طراحی', 'پست_اسلایدی'].map((tag) => {
                    const currentTags = project.hashtags || [];
                    const isAdded = currentTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        onClick={() => {
                          if (isAdded) {
                            setProject({
                              ...project,
                              hashtags: currentTags.filter((t) => t !== tag),
                            });
                          } else {
                            setProject({
                              ...project,
                              hashtags: [...currentTags, tag],
                            });
                          }
                        }}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-md border transition-all cursor-pointer ${
                          isAdded
                            ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        #{tag} {isAdded ? '✓' : '+'}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* OFFSCREEN HIGH-RESOLUTION EXPORT RENDER CONTAINER (Positioned in standard viewport coordinates with opacity 0 for exact layout matching) */}
      <div
        ref={exportContainerRef}
        aria-hidden="true"
        className="pointer-events-none"
        style={{
          position: 'fixed',
          top: '0px',
          left: '0px',
          zIndex: -9999,
          opacity: 0,
          pointerEvents: 'none',
          visibility: 'visible',
        }}
      >
        {project.slides.map((s, i) => {
          const dims = getStandardDimensions(project.aspectRatio);
          return (
            <div
              key={`export-${s.id || i}`}
              className="slide-export-target"
              style={{
                width: `${dims.canvasWidth}px`,
                height: `${dims.canvasHeight}px`,
                position: 'relative',
                marginBottom: '20px',
              }}
            >
              <SlideCanvas
                ref={(el) => {
                  slideRefs.current[i] = el;
                }}
                slide={s}
                index={i}
                totalSlides={project.slides.length}
                palette={project.palette}
                brandKit={project.brandKit}
                aspectRatio={project.aspectRatio}
                bgStyle={project.bgStyle}
                fontFamily={project.fontFamily}
                direction={project.direction}
                customBgImage={project.bgImageUrl}
                overlayOpacity={project.bgOverlayOpacity}
                textScale={project.textScale}
                headlineScale={project.headlineScale}
                bodyScale={project.bodyScale}
                badgeScale={project.badgeScale}
                footerScale={project.footerScale}
                showBorder={project.showBorder ?? true}
                borderWidth={project.borderWidth ?? 1}
                borderColor={project.borderColor}
                borderStyle={project.borderStyle ?? 'solid'}
                showPageNumbers={project.showPageNumbers ?? project.brandKit.showPageNumbers ?? true}
                showSwipeIndicator={project.showSwipeIndicator ?? project.brandKit.showSwipeIndicator ?? true}
                swipeText={project.swipeText ?? project.brandKit.swipeText}
                className="w-full h-full"
              />
            </div>
          );
        })}
      </div>

      {/* MODALS & DRAWERS */}
      <HelpGuideModal
        isOpen={isHelpGuideOpen}
        onClose={() => setIsHelpGuideOpen(false)}
      />

      <AIGeneratorModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        aiSettings={aiSettings}
        onOpenAiSettings={() => setIsAiSettingsOpen(true)}
        onGenerated={(newProj) => {
          setProject(newProj);
          setCurrentSlideIndex(0);
          handleSaveToDatabase();
        }}
      />

      <AISettingsModal
        isOpen={isAiSettingsOpen}
        onClose={() => setIsAiSettingsOpen(false)}
        currentSettings={aiSettings}
        initialSettings={aiSettings}
        onSaveSettings={(saved) => {
          setAiSettings(saved);
          setSaveToast('تنظیمات هوش مصنوعی در NeDB ذخیره شد!');
          setTimeout(() => setSaveToast(null), 3000);
        }}
      />

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        project={project}
        getSlideElements={getSlideElements}
      />

      <TemplatesDrawer
        isOpen={isTemplatesOpen}
        onClose={() => setIsTemplatesOpen(false)}
        onSelectTemplate={(tpl) => {
          setProject(tpl);
          setCurrentSlideIndex(0);
        }}
      />

      <BrandKitModal
        isOpen={isBrandKitOpen}
        onClose={() => setIsBrandKitOpen(false)}
        brandKit={project.brandKit}
        onSave={(kit) => setProject((prev) => ({ ...prev, brandKit: kit }))}
      />

      <SavedProjectsDrawer
        isOpen={isProjectsOpen}
        onClose={() => setIsProjectsOpen(false)}
        onSelectProject={(proj) => {
          setProject(proj);
          setCurrentSlideIndex(0);
        }}
        onNewProject={() => {
          const freshProj: CarouselProject = {
            id: `carousel-${Date.now()}`,
            title: 'پروژه اسلاید جدید',
            platform: 'instagram',
            aspectRatio: '4:5',
            fontFamily: 'vazir',
            palette: COLOR_PALETTES[0],
            bgStyle: 'gradient_mesh',
            direction: 'rtl',
            brandKit: project.brandKit,
            slides: [
              {
                id: `s-${Date.now()}-1`,
                layout: 'intro_hook',
                badgeText: '🔥 عنوان جذاب',
                headline: 'عنوان اصلی اسلاید اول خود را وارد کنید',
                subheadline: 'زیرعنوان یا توضیح مقدمه برای جذب توجه مخاطب',
              },
            ],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          setProject(freshProj);
          setCurrentSlideIndex(0);
        }}
      />

      {/* MOBILE QUICK ACTION MENU (lg:hidden) */}
      <MobileQuickMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenTemplates={() => {
          setIsMobileMenuOpen(false);
          setIsTemplatesOpen(true);
        }}
        onOpenProjects={() => {
          setIsMobileMenuOpen(false);
          setIsProjectsOpen(true);
        }}
        onOpenBrandKit={() => {
          setIsMobileMenuOpen(false);
          setIsBrandKitOpen(true);
        }}
        onOpenAiSettings={() => {
          setIsMobileMenuOpen(false);
          setIsAiSettingsOpen(true);
        }}
        onOpenHelpGuide={() => {
          setIsMobileMenuOpen(false);
          setIsHelpGuideOpen(true);
        }}
        onSaveProject={() => {
          handleSaveToDatabase();
          setIsMobileMenuOpen(false);
        }}
        onOpenExport={() => {
          setIsMobileMenuOpen(false);
          setIsExportModalOpen(true);
        }}
        onOpenAiGenerator={() => {
          setIsMobileMenuOpen(false);
          setIsAiModalOpen(true);
        }}
        isSaving={isSaving}
        aiSettings={aiSettings}
      />

      {/* MANDATORY PERSISTENT MOBILE BOTTOM NAVIGATION BAR */}
      <MobileBottomNav
        activeTab={mobileScreenTab}
        onSelectTab={(tab) => {
          setMobileScreenTab(tab);
          if (tab === 'editor') setSidebarTab('editor');
          else if (tab === 'design') setSidebarTab('design');
          else if (tab === 'caption') setSidebarTab('caption');
        }}
        onOpenAiModal={() => setIsAiModalOpen(true)}
        onOpenTemplates={() => setIsTemplatesOpen(true)}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        onOpenMoreMenu={() => setIsMobileMenuOpen(true)}
      />
    </div>
  );
}
