import React, { useState } from 'react';
import { BrandKit } from '../types';
import { Shield, Image, Check, Loader2, User, Globe, AtSign, Eye, MoveVertical } from 'lucide-react';

interface BrandKitModalProps {
  isOpen: boolean;
  onClose: () => void;
  brandKit: BrandKit;
  onSave: (kit: BrandKit) => void;
}

export const BrandKitModal: React.FC<BrandKitModalProps> = ({
  isOpen,
  onClose,
  brandKit,
  onSave,
}) => {
  const [formData, setFormData] = useState<BrandKit>({ ...brandKit });
  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFormData({ ...formData, avatarUrl: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      // Persist to NeDB backend
      await fetch('/api/brand-kit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      onSave(formData);
      onClose();
    } catch (err) {
      console.error('Failed to save brand kit in NeDB:', err);
      onSave(formData);
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl relative my-auto">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base sm:text-lg text-slate-100">کیت برند و واترمارک اختصاصی</h2>
              <p className="text-xs text-slate-400">لوگو، آیدی و وبسایت شما روی تمام اسلایدها اعمال می‌شود</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          {/* Avatar / Logo */}
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-2">لوگو یا تصویر پروفایل:</label>
            <div className="flex items-center gap-4">
              {formData.avatarUrl ? (
                <img
                  src={formData.avatarUrl}
                  alt="Avatar"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-full object-cover border-2 border-indigo-500 shadow-md shrink-0"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center font-bold text-xl border border-slate-700 shrink-0">
                  {(formData.name || 'B')[0]}
                </div>
              )}
              <div className="flex-1 space-y-2">
                <input
                  type="text"
                  value={formData.avatarUrl}
                  onChange={(e) => setFormData({ ...formData, avatarUrl: e.target.value })}
                  placeholder="آدرس URL لوگو یا عکس پروفایل"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                />
                <label className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-medium text-slate-300 cursor-pointer">
                  <Image className="w-3.5 h-3.5" />
                  <span>آپلود تصویر جدید</span>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </div>
            </div>
          </div>

          {/* Brand Name & Handle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">نام نمایشی یا برند:</label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="مثال: آکادمی دیجیتال"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                />
                <User className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">آیدی / هندل (@username):</label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.handle}
                  onChange={(e) => setFormData({ ...formData, handle: e.target.value })}
                  placeholder="مثال: @digital_academy"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
                />
                <AtSign className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
              </div>
            </div>
          </div>

          {/* Website */}
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1">آدرس وبسایت (اختیاری):</label>
            <div className="relative">
              <input
                type="text"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                placeholder="مثال: academy.ir"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
              />
              <Globe className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
            </div>
          </div>

          {/* Toggle Switches */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <label className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800 cursor-pointer">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold text-slate-200">نمایش لوگو و نام در اسلایدها</span>
              </div>
              <input
                type="checkbox"
                checked={formData.showOnSlides}
                onChange={(e) => setFormData({ ...formData, showOnSlides: e.target.checked })}
                className="w-4 h-4 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            <div className="grid grid-cols-2 gap-2">
              <label className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800 cursor-pointer">
                <span className="text-xs font-medium text-slate-300">موقعیت:</span>
                <select
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value as any })}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-indigo-300 focus:outline-none"
                >
                  <option value="bottom">پایین اسلاید</option>
                  <option value="top">بالای اسلاید</option>
                </select>
              </label>

              <label className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800 cursor-pointer">
                <span className="text-xs font-medium text-slate-300">نمایش شماره اسلاید</span>
                <input
                  type="checkbox"
                  checked={formData.showPageNumbers}
                  onChange={(e) => setFormData({ ...formData, showPageNumbers: e.target.checked })}
                  className="w-4 h-4 accent-indigo-500 rounded cursor-pointer"
                />
              </label>
            </div>

            <label className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800 cursor-pointer">
              <div className="flex items-center gap-2">
                <MoveVertical className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold text-slate-200">نمایش نشانگر «ورق بزنید 👈»</span>
              </div>
              <input
                type="checkbox"
                checked={formData.showSwipeIndicator}
                onChange={(e) => setFormData({ ...formData, showSwipeIndicator: e.target.checked })}
                className="w-4 h-4 accent-indigo-500 rounded cursor-pointer"
              />
            </label>

            {formData.showSwipeIndicator && (
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <label className="text-[11px] font-medium text-slate-300 block">
                  متن نشانگر ورق زدن:
                </label>
                <input
                  type="text"
                  value={formData.swipeText || 'ورق بزنید'}
                  onChange={(e) => setFormData({ ...formData, swipeText: e.target.value })}
                  placeholder="مثلاً: ورق بزنید 👈"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            )}
          </div>
        </div>

        <div className="pt-2 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors cursor-pointer"
          >
            انصراف
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 cursor-pointer"
          >
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
            <span>ذخیره کیت برند</span>
          </button>
        </div>
      </div>
    </div>
  );
};
