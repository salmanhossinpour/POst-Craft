import React from 'react';
import { Sparkles, Edit3, Palette, Layers, Download, Menu } from 'lucide-react';

export type MobileTab = 'editor' | 'design' | 'caption' | 'preview';

interface MobileBottomNavProps {
  activeTab: MobileTab;
  onSelectTab: (tab: MobileTab) => void;
  onOpenAiModal: () => void;
  onOpenTemplates: () => void;
  onOpenExportModal: () => void;
  onOpenMoreMenu: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
  onOpenAiModal,
  onOpenTemplates,
  onOpenExportModal,
  onOpenMoreMenu,
}) => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800/80 px-2 py-1.5 shadow-2xl safe-area-pb">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {/* 1. AI Generator Magic */}
        <button
          onClick={onOpenAiModal}
          className="flex flex-col items-center gap-0.5 text-xs font-bold text-indigo-400 p-1 rounded-xl hover:bg-indigo-950/40 transition-all cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/30">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <span className="text-[9px] text-indigo-300">هوش مصنوعی</span>
        </button>

        {/* 2. Slide Content Editor */}
        <button
          onClick={() => onSelectTab('editor')}
          className={`flex flex-col items-center gap-0.5 text-xs font-bold p-1 rounded-xl transition-all cursor-pointer ${
            activeTab === 'editor'
              ? 'text-indigo-400'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <div
            className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
              activeTab === 'editor' ? 'bg-indigo-600/20 border border-indigo-500/40 text-indigo-400' : 'bg-slate-900 text-slate-400'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
          </div>
          <span className="text-[9px]">محتوا</span>
        </button>

        {/* 3. Design & Colors */}
        <button
          onClick={() => onSelectTab('design')}
          className={`flex flex-col items-center gap-0.5 text-xs font-bold p-1 rounded-xl transition-all cursor-pointer ${
            activeTab === 'design'
              ? 'text-indigo-400'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <div
            className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
              activeTab === 'design' ? 'bg-indigo-600/20 border border-indigo-500/40 text-indigo-400' : 'bg-slate-900 text-slate-400'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
          </div>
          <span className="text-[9px]">طراحی</span>
        </button>

        {/* 4. Templates */}
        <button
          onClick={onOpenTemplates}
          className="flex flex-col items-center gap-0.5 text-xs font-bold text-slate-400 hover:text-slate-200 p-1 rounded-xl transition-all cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-slate-900 text-slate-400 flex items-center justify-center">
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <span className="text-[9px]">قالب‌ها</span>
        </button>

        {/* 5. Export ZIP */}
        <button
          onClick={onOpenExportModal}
          className="flex flex-col items-center gap-0.5 text-xs font-bold text-emerald-400 p-1 rounded-xl hover:bg-emerald-950/40 transition-all cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center">
            <Download className="w-3.5 h-3.5" />
          </div>
          <span className="text-[9px] text-emerald-300">خروجی</span>
        </button>

        {/* 6. More Menu */}
        <button
          onClick={onOpenMoreMenu}
          className="flex flex-col items-center gap-0.5 text-xs font-bold text-slate-400 hover:text-slate-200 p-1 rounded-xl transition-all cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-slate-900 text-slate-400 flex items-center justify-center">
            <Menu className="w-3.5 h-3.5" />
          </div>
          <span className="text-[9px]">بیشتر</span>
        </button>
      </div>
    </div>
  );
};
