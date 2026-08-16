import React, { useState } from 'react';
import { CarouselProject } from '../types';
import { exportCarouselToZip, exportCarouselToPdf, captureSlideElement } from '../utils/export';
import { saveAs } from 'file-saver';
import { 
  Download, 
  FileArchive, 
  FileText, 
  Copy, 
  Check, 
  Sparkles, 
  Loader2, 
  Layers, 
  Share2,
  Instagram,
  Linkedin
} from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: CarouselProject;
  getSlideElements: () => HTMLElement[];
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  project,
  getSlideElements,
}) => {
  const [isExportingZip, setIsExportingZip] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [progress, setProgress] = useState<{ current: number; total: number } | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [copiedTags, setCopiedTags] = useState(false);

  if (!isOpen) return null;

  const handleExportZip = async () => {
    try {
      setExportError(null);
      setIsExportingZip(true);
      const elements = getSlideElements();
      if (!elements || elements.length === 0) {
        throw new Error('المان‌های اسلاید برای ذخیره‌سازی یافت نشدند');
      }
      await exportCarouselToZip(elements, project, (current, total) => {
        setProgress({ current, total });
      });
    } catch (err: unknown) {
      console.error('Error generating ZIP:', err);
      const message =
        err instanceof Error
          ? err.message
          : 'خطا در فشرده‌سازی و دانلود فایل ZIP. لطفاً مجدداً تلاش کنید.';
      setExportError(message);
    } finally {
      setIsExportingZip(false);
      setProgress(null);
    }
  };

  const handleExportPdf = async () => {
    try {
      setExportError(null);
      setIsExportingPdf(true);
      const elements = getSlideElements();
      if (!elements || elements.length === 0) {
        throw new Error('المان‌های اسلاید برای ساخت PDF یافت نشدند');
      }
      await exportCarouselToPdf(elements, project, (current, total) => {
        setProgress({ current, total });
      });
    } catch (err: unknown) {
      console.error('Error generating PDF:', err);
      const message =
        err instanceof Error
          ? err.message
          : 'خطا در ساخت فایل PDF. لطفاً مجدداً تلاش کنید.';
      setExportError(message);
    } finally {
      setIsExportingPdf(false);
      setProgress(null);
    }
  };

  const handleExportSingleSlide = async (index: number) => {
    try {
      setExportError(null);
      const elements = getSlideElements();
      const elem = elements[index];
      if (!elem) {
        throw new Error(`اسلاید شماره ${index + 1} یافت نشد`);
      }
      const dataUrl = await captureSlideElement(elem, 'png', 2, project.aspectRatio);
      saveAs(dataUrl, `slide-${String(index + 1).padStart(2, '0')}.png`);
    } catch (err: unknown) {
      console.error(`Error exporting slide ${index + 1}:`, err);
      setExportError(`خطا در دانلود اسلاید شماره ${index + 1}`);
    }
  };

  const handleCopyCaption = () => {
    const text = project.caption || project.title;
    navigator.clipboard.writeText(text);
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2000);
  };

  const handleCopyHashtags = () => {
    const text = (project.hashtags || []).map((h) => (h.startsWith('#') ? h : `#${h}`)).join(' ');
    navigator.clipboard.writeText(text);
    setCopiedTags(true);
    setTimeout(() => setCopiedTags(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 space-y-6 shadow-2xl relative my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base sm:text-lg text-slate-100">دریافت خروجی باکیفیت بالا</h2>
              <p className="text-xs text-slate-400">دانلود فایل فشرده ZIP اسلایدها و فایل سند PDF لینکدین</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Progress Alert */}
        {progress && (
          <div className="p-3 bg-indigo-950/60 border border-indigo-500/30 rounded-xl space-y-1.5">
            <div className="flex items-center justify-between text-xs text-indigo-200 font-bold">
              <span>در حال رندر و خروجی گرفتن از اسلایدها...</span>
              <span>{progress.current} از {progress.total}</span>
            </div>
            <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
              <div
                className="bg-indigo-500 h-full transition-all duration-300"
                style={{ width: `${(progress.current / progress.total) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Error Alert */}
        {exportError && (
          <div className="p-3 bg-red-950/80 border border-red-500/40 rounded-xl text-red-300 text-xs font-bold flex items-center justify-between gap-2">
            <span>⚠️ {exportError}</span>
            <button
              onClick={() => setExportError(null)}
              className="text-red-400 hover:text-red-200 text-xs underline cursor-pointer"
            >
              بستن
            </button>
          </div>
        )}

        {/* Main Export Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* 1. ZIP EXPORT */}
          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 hover:border-indigo-500/50 transition-all flex flex-col justify-between space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileArchive className="w-5 h-5 text-indigo-400" />
                  <span className="font-bold text-sm text-slate-100">فایل فشرده ZIP</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 font-bold">
                  PNG 2K
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                شامل تمام {project.slides.length} اسلاید به صورت جداگانه با بالاترین کیفیت همراه متن کپشن
              </p>
            </div>

            <button
              onClick={handleExportZip}
              disabled={isExportingZip || isExportingPdf}
              className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
            >
              {isExportingZip ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>در حال ساخت ZIP...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>دانلود فایل ZIP ({project.slides.length} اسلاید)</span>
                </>
              )}
            </button>
          </div>

          {/* 2. PDF EXPORT */}
          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-all flex flex-col justify-between space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-400" />
                  <span className="font-bold text-sm text-slate-100">سند PDF کاروسل</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-500/20 text-blue-300 font-bold">
                  LinkedIn
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                فرمت رسمی و چندصفحه‌ای مناسب آپلود مستقیم اسلایدها در لینکدین (LinkedIn Document)
              </p>
            </div>

            <button
              onClick={handleExportPdf}
              disabled={isExportingZip || isExportingPdf}
              className="w-full py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
            >
              {isExportingPdf ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>در حال ساخت PDF...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>دانلود سند PDF کاروسل</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Caption & Hashtags Box */}
        {(project.caption || (project.hashtags && project.hashtags.length > 0)) && (
          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>متن کپشن و هشتگ‌های پیشنهادی:</span>
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyCaption}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                >
                  {copiedCaption ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCaption ? 'کپی شد!' : 'کپی کپشن'}</span>
                </button>
                <button
                  onClick={handleCopyHashtags}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                >
                  {copiedTags ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedTags ? 'کپی شد!' : 'کپی هشتگ‌ها'}</span>
                </button>
              </div>
            </div>

            {project.caption && (
              <p className="text-xs text-slate-300 whitespace-pre-line bg-slate-900/70 p-3 rounded-xl border border-slate-800/80 max-h-28 overflow-y-auto leading-relaxed">
                {project.caption}
              </p>
            )}

            {project.hashtags && project.hashtags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.hashtags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-slate-900 text-indigo-300 font-mono border border-slate-800"
                  >
                    #{tag.replace(/^#/, '')}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Export Single Slide Buttons */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 block">دانلود تکی اسلایدها به فرمت PNG:</label>
          <div className="flex flex-wrap gap-2">
            {project.slides.map((_, i) => (
              <button
                key={i}
                onClick={() => handleExportSingleSlide(i)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>اسلاید {i + 1}</span>
                <Download className="w-3 h-3 text-slate-400" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
