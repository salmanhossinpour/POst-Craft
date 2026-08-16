import React from 'react';
import { 
  Layers, 
  Folder, 
  Shield, 
  Settings2, 
  BookOpen, 
  Sparkles, 
  Download, 
  Save, 
  Bot, 
  X,
  Keyboard,
  CheckCircle2
} from 'lucide-react';
import { AISettings } from '../types';

interface MobileQuickMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTemplates: () => void;
  onOpenProjects: () => void;
  onOpenBrandKit: () => void;
  onOpenAiSettings: () => void;
  onOpenHelpGuide: () => void;
  onSaveProject: () => void;
  onOpenExport: () => void;
  onOpenAiGenerator: () => void;
  isSaving: boolean;
  aiSettings: AISettings;
}

export const MobileQuickMenu: React.FC<MobileQuickMenuProps> = ({
  isOpen,
  onClose,
  onOpenTemplates,
  onOpenProjects,
  onOpenBrandKit,
  onOpenAiSettings,
  onOpenHelpGuide,
  onSaveProject,
  onOpenExport,
  onOpenAiGenerator,
  isSaving,
  aiSettings,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end justify-center lg:hidden">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative bg-slate-900 border-t border-slate-800 rounded-t-3xl w-full max-h-[85vh] p-5 pb-8 space-y-4 shadow-2xl overflow-y-auto animate-in slide-in-from-bottom duration-200">
        {/* Drag Handle & Header */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-1.5 rounded-full bg-slate-700/60" />
          <div className="w-full flex items-center justify-between pt-1">
            <h3 className="font-extrabold text-sm text-slate-200">ابزارها و منوی سریع</h3>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-slate-800 text-slate-400 hover:text-slate-200 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Action Grid */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          {/* AI Generator */}
          <button
            onClick={() => {
              onClose();
              onOpenAiGenerator();
            }}
            className="flex items-center gap-2.5 p-3 rounded-2xl bg-gradient-to-r from-indigo-600/30 to-violet-600/30 border border-indigo-500/40 text-indigo-300 hover:text-white transition-all text-right cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-xs">تولید اسلاید هوشمند</div>
              <div className="text-[10px] text-indigo-400/80">با پرامپت اختصاصی</div>
            </div>
          </button>

          {/* Export ZIP */}
          <button
            onClick={() => {
              onClose();
              onOpenExport();
            }}
            className="flex items-center gap-2.5 p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 hover:text-white transition-all text-right cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-xs">خروجی زیپ و PDF</div>
              <div className="text-[10px] text-emerald-400/80">کیفیت ۱۰۸۰p اصلی</div>
            </div>
          </button>

          {/* Templates */}
          <button
            onClick={() => {
              onClose();
              onOpenTemplates();
            }}
            className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all text-right cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-xs">قالب‌های آماده</div>
              <div className="text-[10px] text-slate-500">فروشگاهی، آموزشی، نقل‌قول</div>
            </div>
          </button>

          {/* Saved Projects in NeDB */}
          <button
            onClick={() => {
              onClose();
              onOpenProjects();
            }}
            className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all text-right cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-amber-600/20 text-amber-400 border border-amber-500/30 flex items-center justify-center shrink-0">
              <Folder className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-xs">پروژه‌های ذخیره‌شده</div>
              <div className="text-[10px] text-slate-500">دیتابیس ابری NeDB</div>
            </div>
          </button>

          {/* Brand Kit */}
          <button
            onClick={() => {
              onClose();
              onOpenBrandKit();
            }}
            className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all text-right cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-xs">کیت برند و لوگو</div>
              <div className="text-[10px] text-slate-500">آیدی، پیج و رنگ سازمانی</div>
            </div>
          </button>

          {/* AI Settings */}
          <button
            onClick={() => {
              onClose();
              onOpenAiSettings();
            }}
            className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all text-right cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-violet-600/20 text-violet-400 border border-violet-500/30 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-xs">تنظیمات هوش مصنوعی</div>
              <div className="text-[10px] text-slate-500">
                {aiSettings.provider === 'openrouter' ? 'OpenRouter' : 'Gemini'}
              </div>
            </div>
          </button>
        </div>

        {/* Action Row: Quick Save + Help */}
        <div className="pt-2 border-t border-slate-800 flex items-center gap-2">
          <button
            onClick={() => {
              onSaveProject();
              onClose();
            }}
            disabled={isSaving}
            className="flex-1 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'در حال ذخیره...' : 'ذخیره فوری در دیتابیس NeDB'}</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenHelpGuide();
            }}
            className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-700 transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>راهنما</span>
          </button>
        </div>
      </div>
    </div>
  );
};
