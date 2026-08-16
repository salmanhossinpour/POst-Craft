import React from 'react';

interface PostCraftLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const PostCraftLogo: React.FC<PostCraftLogoProps> = ({
  size = 'md',
  showText = true,
}) => {
  const iconSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';

  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Minecraft Isometric Voxel Block + Post Envelope / Carousel Icon */}
      <div className={`relative ${iconSize} flex-shrink-0 group cursor-pointer`}>
        {/* Glowing Aura */}
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/30 via-indigo-500/30 to-amber-500/30 rounded-xl blur-sm group-hover:blur-md transition-all opacity-80" />
        
        {/* 3D Pixel Voxel Block SVG */}
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full relative z-10 drop-shadow-md transition-transform duration-200 group-hover:scale-105"
        >
          {/* Isometric Cube - Top Face (Minecraft Grass / Craft Surface with Pixel Grid) */}
          <path
            d="M24 3L44 14.5L24 26L4 14.5L24 3Z"
            fill="#5FA737"
          />
          {/* Top Face Pixel Grid Highlights */}
          <path
            d="M24 3L34 8.75L24 14.5L14 8.75L24 3Z"
            fill="#72C442"
          />
          <path
            d="M24 14.5L34 20.25L24 26L14 20.25L24 14.5Z"
            fill="#4D8B2C"
          />
          <polygon points="24,6 28,8.3 24,10.6 20,8.3" fill="#8CE055" />

          {/* Isometric Cube - Left Face (Minecraft Dirt / Block side) */}
          <path
            d="M4 14.5L24 26V45L4 33.5V14.5Z"
            fill="#7B5034"
          />
          {/* Left Face Grass Drips (Minecraft grass overhanging dirt) */}
          <path
            d="M4 14.5L24 26V29L20 27V29L16 27V30L12 28V30L8 27V29L4 27V14.5Z"
            fill="#4D8B2C"
          />
          {/* Dirt Pixels on Left Face */}
          <rect x="8" y="32" width="3" height="3" fill="#583720" transform="skewY(30)" />
          <rect x="14" y="27" width="3" height="3" fill="#936443" transform="skewY(30)" />
          <rect x="12" y="34" width="3" height="3" fill="#583720" transform="skewY(30)" />

          {/* Isometric Cube - Right Face (Minecraft Dark Dirt / Block Side) */}
          <path
            d="M24 26L44 14.5V33.5L24 45V26Z"
            fill="#5E3B24"
          />
          {/* Right Face Grass Drips */}
          <path
            d="M24 26L44 14.5V27L40 29V27L36 30V27L32 29V27L28 30V28L24 29V26Z"
            fill="#3F7323"
          />
          {/* Dirt Pixels on Right Face */}
          <rect x="32" y="18" width="3" height="3" fill="#432816" transform="skewY(-30)" />
          <rect x="28" y="24" width="3" height="3" fill="#7B5034" transform="skewY(-30)" />
          <rect x="36" y="22" width="3" height="3" fill="#432816" transform="skewY(-30)" />

          {/* Centerpiece: The "POST / CAROUSEL" Pixel Badge (Glowing Mail & Slide Stamp in Diamond Blue) */}
          <g transform="translate(14, 15)">
            {/* Background for badge */}
            <rect x="2" y="2" width="16" height="12" rx="2" fill="#0F172A" fillOpacity="0.85" stroke="#38BDF8" strokeWidth="1.5" />
            {/* Envelope / Post Crease */}
            <path d="M4 4L10 9L16 4" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            {/* Carousel Slide Indicators */}
            <circle cx="6" cy="11" r="1" fill="#38BDF8" />
            <circle cx="10" cy="11" r="1" fill="#F43F5E" />
            <circle cx="14" cy="11" r="1" fill="#38BDF8" />
          </g>

          {/* Minecraft Pixel Outline / Grid Corner Accents */}
          <path
            d="M24 3L44 14.5V33.5L24 45L4 33.5V14.5L24 3Z"
            stroke="#1E293B"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col text-right">
          <div className="flex items-center gap-1.5">
            <span className="font-black text-sm sm:text-base tracking-tight bg-gradient-to-l from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent drop-shadow-sm">
              پست‌کرفت
            </span>
            <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 font-extrabold tracking-wider">
              PostCraft
            </span>
          </div>
          <span className="text-[10px] text-slate-400 hidden sm:block font-medium">
            استودیو کرفت و ساخت اسلاید شبکه‌های اجتماعی
          </span>
        </div>
      )}
    </div>
  );
};
