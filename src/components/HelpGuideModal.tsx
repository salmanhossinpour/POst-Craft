import React, { useState } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  Image as ImageIcon, 
  ClipboardPaste, 
  Download, 
  Palette, 
  Layers, 
  SlidersHorizontal, 
  Keyboard, 
  HelpCircle, 
  X, 
  CheckCircle2, 
  FileText, 
  Smartphone, 
  Share2, 
  Bot, 
  FolderDown, 
  Eye, 
  Zap, 
  ArrowRight,
  Database
} from 'lucide-react';

interface HelpGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type GuideTab = 'quickstart' | 'ai' | 'background' | 'export' | 'shortcuts' | 'brand' | 'tips';

export const HelpGuideModal: React.FC<HelpGuideModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<GuideTab>('quickstart');

  if (!isOpen) return null;

  const TABS: { id: GuideTab; label: string; icon: React.ReactNode }[] = [
    { id: 'quickstart', label: 'شروع سریع', icon: <Zap className="w-4 h-4" /> },
    { id: 'background', label: 'عکس و کلید Ctrl+V', icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'ai', label: 'تولید هوش مصنوعی', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'export', label: 'خروجی ZIP و ابعاد', icon: <Download className="w-4 h-4" /> },
    { id: 'brand', label: 'کیت برند و فونت', icon: <Palette className="w-4 h-4" /> },
    { id: 'shortcuts', label: 'کلیدهای میانبر', icon: <Keyboard className="w-4 h-4" /> },
    { id: 'tips', label: 'فرمول اسلاید وایرال', icon: <Share2 className="w-4 h-4" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn">
      <div 
        className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
                <span>راهنمای جامع کار با پست‌کرفت (PostCraft)</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/30 font-mono">
                  v2.0
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                همه آنچه برای طراحی و تولید حرفه‌ای اسلایدهای اینستاگرام و لینکدین نیاز دارید
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 p-2 bg-slate-950/40 border-b border-slate-800/80 overflow-x-auto scrollbar-thin">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 text-slate-200 text-xs sm:text-sm leading-relaxed">
          {/* TAB 1: QUICK START */}
          {activeTab === 'quickstart' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/60 via-slate-900 to-slate-950 border border-indigo-500/30 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-indigo-300 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>چگونه در ۳ مرحله یک پست اسلایدی حرفه‌ای بسازیم؟</span>
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  پست‌کرفت به شما امکان می‌دهد بدون نیاز به فتوشاپ یا نرم‌افزارهای پیچیده، اسلایدهای ورق‌زدنی خیره‌کننده با ساختار استاندارد بسازید و با کیفیت فوق‌العاده ۱۰۸۰×۱۳۵۰ پیکسل دانلود کنید.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-black flex items-center justify-center text-sm shadow">
                    ۱
                  </div>
                  <h4 className="font-bold text-slate-100 text-sm">انتخاب قالب یا تولید با هوش مصنوعی</h4>
                  <p className="text-slate-400 text-xs leading-normal">
                    روی دکمه «تولید با هوش مصنوعی» کلیک کنید و موضوع خود را بنویسید یا از کشو «قالب‌ها» یک طرح و قالب آماده انتخاب نمایید.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-black flex items-center justify-center text-sm shadow">
                    ۲
                  </div>
                  <h4 className="font-bold text-slate-100 text-sm">ویرایش محتوا، عکس و شفافیت</h4>
                  <p className="text-slate-400 text-xs leading-normal">
                    متن‌ها را ویرایش کنید، با زدن کلیدهای <kbd className="px-1 py-0.5 rounded bg-slate-800 text-indigo-300 font-mono font-bold">Ctrl+V</kbd> روی هر اسلاید عکس دلخواه بگذارید و شفافیت را تنظیم نمایید.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-black flex items-center justify-center text-sm shadow">
                    ۳
                  </div>
                  <h4 className="font-bold text-slate-100 text-sm">خروجی کامل ZIP و PDF</h4>
                  <p className="text-slate-400 text-xs leading-normal">
                    دکمه «دریافت خروجی» را بزنید و تمام اسلایدها را در قالب یک فایل ZIP به همراه کپشن و هشتگ‌های کپی‌شده دریافت کنید.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center gap-3">
                <Database className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div className="text-xs">
                  <span className="font-bold text-slate-200 block">ذخیره‌سازی هوشمند و خودکار محلی (NeDB):</span>
                  <span className="text-slate-400">تمام تغییرات، تنظیمات هوش مصنوعی و اسلایدهای شما به صورت خودکار ذخیره می‌شوند و هر زمان از کشو پروژه‌ها در دسترسند.</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: BACKGROUND & CTRL+V */}
          {activeTab === 'background' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/50 via-slate-900 to-slate-950 border border-emerald-500/30 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-emerald-300 flex items-center gap-2">
                  <ClipboardPaste className="w-5 h-5 text-emerald-400" />
                  <span>قابلیت جادویی پیست آنی عکس با Ctrl + V و تنظیم شفافیت</span>
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm">
                  در پست‌کرفت نیازی نیست هر عکسی را ابتدا در رایانه ذخیره کنید و سپس آپلود کنید! کافیست هر عکسی را کپی کرده و روی اسلاید پیست نمایید.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <h4 className="font-bold text-slate-100 text-xs sm:text-sm flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-indigo-600/30 text-indigo-400 flex items-center justify-center font-mono">1</span>
                    <span>چگونگی الصاق با Ctrl + V روی اسلاید فعال:</span>
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-400 list-disc list-inside">
                    <li>در اینترنت یا تلگرام روی هر تصویری راست‌کلیک کرده و <strong>Copy Image</strong> را بزنید (یا در فتوشاپ/اسکرین‌شات کپی کنید).</li>
                    <li>به صفحه پست‌کرفت بیایید و اسلاید مورد نظر را انتخاب کنید.</li>
                    <li>کلیدهای <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-indigo-300 font-mono font-bold">Ctrl + V</kbd> (یا Cmd+V در مک) را فشار دهید.</li>
                    <li>تصویر بلافاصله به عنوان پس‌زمینه اختصاصی همان اسلاید قرار می‌گیرد!</li>
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <h4 className="font-bold text-slate-100 text-xs sm:text-sm flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-indigo-600/30 text-indigo-400 flex items-center justify-center font-mono">2</span>
                    <span>کنترل شفافیت و خوانایی متون (Overlay Opacity):</span>
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    هنگامی که تصویری قرار می‌دهید، اسلایدر شفافیت در پنل طراحی و پنل ویرایشگر فعال می‌شود.
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-400 list-disc list-inside">
                    <li><strong>۰٪:</strong> عکس کاملاً واضح و بدون لایه تاریک.</li>
                    <li><strong>۴۰٪ (پیش‌فرض):</strong> تعادل طلایی میان جلوه بصری عکس و خوانایی متن.</li>
                    <li><strong>۸۰٪ تا ۹۵٪:</strong> لایه تیره قوی برای تصاویری با پس‌زمینه شلوغ تا متون اسلاید کاملاً بولد و خوانا باشند.</li>
                  </ul>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <h4 className="font-bold text-slate-200 text-xs">سایر روش‌های افزودن تصویر:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-400">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>کشیدن و رها کردن فایل عکس (Drag & Drop) روی کادر آپلود</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>کلیک روی دکمه انتخاب فایل و بارگذاری از حافظه کامپیوتر یا موبایل</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: AI GENERATOR */}
          {activeTab === 'ai' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-violet-950/50 via-slate-900 to-slate-950 border border-violet-500/30 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-violet-300 flex items-center gap-2">
                  <Bot className="w-5 h-5 text-violet-400" />
                  <span>تولید خودکار اسلایدهای چندصفحه‌ای با هوش مصنوعی</span>
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm">
                  هوش مصنوعی پست‌کرفت محتوای شما را تحلیل کرده و آن را به اسلایدهای ساختاریافته (هوک ورودی، نکات آموزشی، مقایسه و دعوت به اقدام پایانی) تبدیل می‌کند.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-slate-100 text-xs sm:text-sm">سبک‌های نگارش و تولید محتوا:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <strong className="text-indigo-400 block mb-1">🎓 آموزشی و کاربردی (How-To)</strong>
                    <span className="text-slate-400 text-xs">اسلایدهای گام‌به‌گام و نکات شماره‌گذاری شده مناسب ارتقای مهارت.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <strong className="text-violet-400 block mb-1">🔥 جنجالی و بازاریابی (Viral Hook)</strong>
                    <span className="text-slate-400 text-xs">هوک‌های شوکه‌کننده و چالش‌های داغ با حداکثر نرخ ذخیره و اشتراک.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <strong className="text-amber-400 block mb-1">📖 داستانی و تجربی (Storytelling)</strong>
                    <span className="text-slate-400 text-xs">روایت شکست به موفقیت و درس‌های کلیدی با لحن صمیمی.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <strong className="text-emerald-400 block mb-1">⚖️ مقایسه دوتایی و تحلیلی (Comparison)</strong>
                    <span className="text-slate-400 text-xs">تحلیل تفاوت دو روش، اشتباهات رایج در برابر راهکارهای درست.</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <h4 className="font-bold text-slate-200 text-xs">پشتیبانی از مدل‌های هوش مصنوعی (API Key):</h4>
                <p className="text-xs text-slate-400">
                  می‌توانید در بخش <strong>تنظیمات هوش مصنوعی</strong> از ارائه‌دهنده Gemini یا OpenRouter (شامل مدل‌های DeepSeek R1، Claude 3.5 Sonnet، GPT-4o و Llama 3) با کلید API شخصی خود استفاده کنید.
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: EXPORT & SIZES */}
          {activeTab === 'export' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/50 via-slate-900 to-slate-950 border border-blue-500/30 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-blue-300 flex items-center gap-2">
                  <FolderDown className="w-5 h-5 text-blue-400" />
                  <span>ابعاد استاندارد و خروجی ZIP بهینه‌شده</span>
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm">
                  تمام اسلایدها در فایل خروجی دقیقاً منطبق بر استانداردهای رسمی اینستاگرام و لینکدین تولید می‌شوند.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200 text-xs">📱 نسبت ۴:۵ (پرتره اینستاگرام)</span>
                    <span className="font-mono text-xs text-indigo-400 font-bold">1080 × 1350 px</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    محبوب‌ترین و موثرترین ابعاد برای پست‌های اسلایدی در اینستاگرام. بیشترین فضای عمودی نمایشگر گوشی را اشغال می‌کند و بالاترین تعامل را دارد.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200 text-xs">⬛ نسبت ۱:۱ (مربع استاندارد)</span>
                    <span className="font-mono text-xs text-indigo-400 font-bold">1080 × 1080 px</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    مناسب برای پست‌های همزمان در اینستاگرام، توییتر (X) و فیسبوک با تقارن عالی.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200 text-xs">🎬 نسبت ۹:۱۶ (استوری و ریلز)</span>
                    <span className="font-mono text-xs text-indigo-400 font-bold">1080 × 1920 px</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    تمام‌صفحه برای استوری‌های آموزشی اینستاگرام، وضعیت واتساپ و تیک‌تاک.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200 text-xs">🖥️ نسبت ۱۶:۹ (افقی / لینکدین)</span>
                    <span className="font-mono text-xs text-indigo-400 font-bold">1920 × 1080 px</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    مناسب برای پرزنتیشن‌ها، وبینارها، توییتر و اسلایدهای دسکتاپ.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <h4 className="font-bold text-slate-200 text-xs">محتوای درون فایل ZIP خروجی:</h4>
                <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                  <li>تصاویر PNG تمام اسلایدها با نام‌های مرتب (<code className="text-indigo-300 font-mono">slide-01.png</code>, <code className="text-indigo-300 font-mono">slide-02.png</code>, ...).</li>
                  <li>فایل متنی <code className="text-indigo-300 font-mono">caption-and-hashtags.txt</code> حاوی متن آماده کپشن و هشتگ‌های تولیدشده برای انتشار مستقیم.</li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 5: BRAND & FONTS */}
          {activeTab === 'brand' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/50 via-slate-900 to-slate-950 border border-amber-500/30 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-amber-300 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-amber-400" />
                  <span>شخصی‌سازی کیت برند، نشانگر صفحه و فونت‌های فارسی</span>
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm">
                  هویت بصری پیج خود را با یک‌بار تنظیم در کیت برند در تمام اسلایدها به صورت خودکار درج کنید.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <strong className="text-slate-100 text-xs sm:text-sm block">✨ امکانات کیت برند (Brand Kit):</strong>
                  <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                    <li>قرار دادن آیدی اینستاگرام (مانند <span className="font-mono text-indigo-300">@postcraft_app</span>)</li>
                    <li>آپلود تصویر پروفایل یا لوگوی شخصی در بالا یا پایین اسلایدها</li>
                    <li>نشانگر شمارنده صفحه (مثلاً ۳ از ۸ یا اسلاید ۳/۸)</li>
                    <li>دکمه‌های ذخیره (Save) و اشتراک در فوتر اسلاید برای افزایش تعامل</li>
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <strong className="text-slate-100 text-xs sm:text-sm block">🔤 فونت‌های زیبای فارسی:</strong>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    فونت پیش‌فرض سایت <strong>وزیرمتن (Vazirmatn)</strong> در وزن‌های لایت و بولد است. همچنین می‌توانید برای تیترها از فونت‌های محبوبی چون <strong>لاله‌زار (Lalezar)</strong>، <strong>روبیک (Rubik)</strong>، <strong>چانگا (Changa)</strong>، <strong>امیری</strong> یا <strong>مرکزی</strong> استفاده کنید.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: KEYBOARD SHORTCUTS */}
          {activeTab === 'shortcuts' && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="text-sm sm:text-base font-bold text-slate-100 flex items-center gap-2">
                <Keyboard className="w-5 h-5 text-indigo-400" />
                <span>کلیدهای میانبر سریع کیبورد (برای کارایی حداکثری)</span>
              </h3>

              <div className="rounded-2xl border border-slate-800 overflow-hidden bg-slate-950">
                <table className="w-full text-xs text-right">
                  <thead className="bg-slate-900 text-slate-300 border-b border-slate-800">
                    <tr>
                      <th className="p-3 font-bold">کلید میانبر</th>
                      <th className="p-3 font-bold">عملکرد</th>
                      <th className="p-3 font-bold hidden sm:table-cell">توضیحات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-300">
                    <tr>
                      <td className="p-3 font-mono font-bold text-indigo-400">
                        <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700">Ctrl + V</kbd>
                      </td>
                      <td className="p-3 font-bold text-slate-100">الصاق آنی تصویر پس‌زمینه</td>
                      <td className="p-3 text-slate-400 hidden sm:table-cell">عکس کپی‌شده مستقیماً به اسلاید فعال اعمال می‌شود</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono font-bold text-indigo-400">
                        <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700">کلیدهای جهت‌نما ← / →</kbd>
                      </td>
                      <td className="p-3 font-bold text-slate-100">جابه‌جایی بین اسلایدها</td>
                      <td className="p-3 text-slate-400 hidden sm:table-cell">رفتن به اسلاید بعدی یا قبلی بدون کلیک</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono font-bold text-indigo-400">
                        <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700">Ctrl + S</kbd>
                      </td>
                      <td className="p-3 font-bold text-slate-100">ذخیره پروژه در دیتابیس NeDB</td>
                      <td className="p-3 text-slate-400 hidden sm:table-cell">ذخیره سریع بدون معطلی</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono font-bold text-indigo-400">
                        <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700">Ctrl + E</kbd>
                      </td>
                      <td className="p-3 font-bold text-slate-100">پنجره دریافت خروجی (Export)</td>
                      <td className="p-3 text-slate-400 hidden sm:table-cell">دانلود سریع ZIP یا PDF</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono font-bold text-indigo-400">
                        <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700">Esc</kbd>
                      </td>
                      <td className="p-3 font-bold text-slate-100">بستن پنجره‌ها و مودال‌ها</td>
                      <td className="p-3 text-slate-400 hidden sm:table-cell">خروج فوری از پنجره‌های باز</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 7: VIRAL TIPS */}
          {activeTab === 'tips' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-pink-950/50 via-slate-900 to-slate-950 border border-pink-500/30 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-pink-300 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-pink-400" />
                  <span>فرمول طلایی ساخت اسلایدهای میلیونی و وایرال در اینستاگرام</span>
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm">
                  رعایت این ساختار استاندارد باعث افزایش نرخ ورق‌زدن (Swipe Rate) و ذخیره پست شما می‌شود:
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-pink-600/20 text-pink-400 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                    ۱
                  </div>
                  <div>
                    <strong className="text-slate-100 text-xs sm:text-sm block">اسلاید اول: قلاب کنجکاوی (The Hook)</strong>
                    <span className="text-slate-400 text-xs">تیتر بزرگ با کنتراست رنگی بالا. یک وعده بزرگ یا هشدار جدی بدهید تا کاربر متوقف شود.</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-indigo-600/20 text-indigo-400 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                    ۲
                  </div>
                  <div>
                    <strong className="text-slate-100 text-xs sm:text-sm block">اسلایدهای میانی: قطره‌چکانی و ارزشمند (One Idea Per Slide)</strong>
                    <span className="text-slate-400 text-xs">هر اسلاید فقط یک نکته کلیدی داشته باشد. از شلوغ کردن اسلاید با پاراگراف‌های طولانی پرهیز کنید.</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-emerald-600/20 text-emerald-400 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                    ۳
                  </div>
                  <div>
                    <strong className="text-slate-100 text-xs sm:text-sm block">اسلاید آخر: فراخوان به اقدام واضح (Clear CTA)</strong>
                    <span className="text-slate-400 text-xs">از مخاطب بخواهید پست را ذخیره کند (Save)، کامنت بگذارد یا پیج شما را فالو کند.</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <span className="text-xs text-slate-400 hidden sm:inline">
            پست‌کرفت (PostCraft) | استودیو هوشمند طراحی اسلاید
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-lg shadow-indigo-600/30 cursor-pointer mr-auto"
          >
            متوجه شدم، شروع طراحی
          </button>
        </div>
      </div>
    </div>
  );
};
