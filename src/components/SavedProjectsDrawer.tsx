import React, { useState, useEffect } from 'react';
import { CarouselProject } from '../types';
import { Folder, Trash2, ArrowRight, Clock, Plus, Loader2 } from 'lucide-react';

interface SavedProjectsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: CarouselProject) => void;
  onNewProject: () => void;
}

export const SavedProjectsDrawer: React.FC<SavedProjectsDrawerProps> = ({
  isOpen,
  onClose,
  onSelectProject,
  onNewProject,
}) => {
  const [projects, setProjects] = useState<CarouselProject[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchProjects = async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/carousels');
      const data = await res.json();
      if (Array.isArray(data)) {
        setProjects(data);
      }
    } catch (err) {
      console.error('Failed to load projects from NeDB:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchProjects();
    }
  }, [isOpen]);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('آیا از حذف این پروژه مطمئن هستید؟')) return;
    try {
      await fetch(`/api/carousels/${id}`, { method: 'DELETE' });
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error('Failed to delete project:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 space-y-5 shadow-2xl relative my-auto max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
              <Folder className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base sm:text-lg text-slate-100">پروژه‌های ذخیره‌شده (دیتابیس NeDB)</h2>
              <p className="text-xs text-slate-400">تمام کاروسل‌های ساخته شده شما به صورت امن ذخیره شده‌اند</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Action Button: New Project */}
        <div className="shrink-0">
          <button
            onClick={() => {
              onNewProject();
              onClose();
            }}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 hover:text-indigo-200 text-xs font-bold border border-indigo-500/20 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>شروع طراحی کاروسل جدید و خالی</span>
          </button>
        </div>

        {/* Project List */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
          {isLoading ? (
            <div className="py-12 flex flex-col items-center justify-center text-slate-500 gap-2">
              <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
              <span className="text-xs">در حال بارگذاری پروژه‌ها از دیتابیس NeDB...</span>
            </div>
          ) : projects.length === 0 ? (
            <div className="py-12 text-center text-slate-500 space-y-2">
              <Folder className="w-8 h-8 mx-auto opacity-40" />
              <p className="text-xs">هنوز هیچ پروژه‌ای ذخیره نشده است.</p>
            </div>
          ) : (
            projects.map((proj) => (
              <div
                key={proj.id || proj._id}
                onClick={() => {
                  onSelectProject(proj);
                  onClose();
                }}
                className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 hover:border-indigo-500/40 transition-all flex items-center justify-between gap-3 cursor-pointer group"
              >
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ background: proj.palette?.accent || '#6366F1' }}
                    />
                    <h4 className="font-bold text-xs sm:text-sm text-slate-200 truncate group-hover:text-indigo-300 transition-colors">
                      {proj.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 font-mono">
                    <span>{proj.slides?.length || 0} اسلاید</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {proj.updatedAt ? new Date(proj.updatedAt).toLocaleDateString('fa-IR') : 'اخیراً'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={(e) => handleDelete(proj.id, e)}
                    title="حذف پروژه"
                    className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-950/40 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <span className="text-indigo-400 text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>باز کردن</span>
                    <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
