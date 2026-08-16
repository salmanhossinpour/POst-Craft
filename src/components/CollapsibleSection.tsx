import React, { useState } from 'react';
import { ChevronDown, LucideIcon } from 'lucide-react';

interface CollapsibleSectionProps {
  id: string;
  title: string;
  subtitle?: string;
  badge?: React.ReactNode;
  icon?: LucideIcon;
  iconColor?: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  headerAction?: React.ReactNode;
  className?: string;
}

export const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({
  id,
  title,
  subtitle,
  badge,
  icon: Icon,
  iconColor = 'text-indigo-400',
  isOpen,
  onToggle,
  children,
  headerAction,
  className = '',
}) => {
  return (
    <div
      id={`section-${id}`}
      className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
        isOpen
          ? 'bg-slate-900/80 border-slate-700/80 shadow-md'
          : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700/60 hover:bg-slate-900/60'
      } ${className}`}
    >
      {/* Header Button */}
      <div
        onClick={onToggle}
        className="w-full flex items-center justify-between p-3.5 sm:p-4 text-right cursor-pointer select-none gap-3 group"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle();
          }
        }}
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          {Icon && (
            <div
              className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                isOpen ? 'bg-indigo-600/25 border border-indigo-500/30' : 'bg-slate-800/60 border border-slate-700/40'
              }`}
            >
              <Icon className={`w-4 h-4 ${iconColor}`} />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs sm:text-sm font-bold text-slate-100 group-hover:text-white transition-colors">
                {title}
              </span>
              {badge && <div className="shrink-0">{badge}</div>}
            </div>
            {subtitle && (
              <p className="text-[10px] sm:text-[11px] text-slate-400 truncate mt-0.5">{subtitle}</p>
            )}
          </div>
        </div>

        {/* Right side: Optional Action + Chevron */}
        <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
          {headerAction}
          <button
            type="button"
            onClick={onToggle}
            className={`w-6 h-6 rounded-lg flex items-center justify-center text-slate-400 group-hover:text-slate-200 transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-indigo-400 bg-indigo-950/60' : 'rotate-0 bg-slate-800/50'
            }`}
            aria-label={isOpen ? 'بستن بخش' : 'باز کردن بخش'}
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Collapsible Content */}
      {isOpen && (
        <div className="px-3.5 pb-4 sm:px-4 sm:pb-5 pt-1 border-t border-slate-800/60 animate-in fade-in-50 duration-200">
          {children}
        </div>
      )}
    </div>
  );
};
