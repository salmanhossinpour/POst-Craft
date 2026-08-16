import React from 'react';
import { SlideContent, ColorPalette, BrandKit, AspectRatio, BackgroundStyle, FontFamily } from '../types';
import { 
  Quote, 
  CheckCircle2, 
  XCircle, 
  Star, 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  ShoppingBag, 
  Check, 
  TrendingUp, 
  Bookmark, 
  Share2, 
  Heart, 
  MessageCircle,
  ExternalLink
} from 'lucide-react';

interface SlideCanvasProps {
  slide: SlideContent;
  index: number;
  totalSlides: number;
  palette: ColorPalette;
  brandKit: BrandKit;
  aspectRatio: AspectRatio;
  bgStyle: BackgroundStyle;
  fontFamily: FontFamily;
  direction?: 'rtl' | 'ltr';
  customBgImage?: string;
  overlayOpacity?: number;
  previewScale?: number;
  textScale?: number;
  headlineScale?: number;
  bodyScale?: number;
  badgeScale?: number;
  footerScale?: number;
  showBorder?: boolean;
  borderWidth?: number;
  borderColor?: string;
  borderStyle?: 'solid' | 'dashed' | 'neon' | 'glow' | 'none';
  showPageNumbers?: boolean;
  showSwipeIndicator?: boolean;
  swipeText?: string;
  className?: string;
  id?: string;
}

export const SlideCanvas = React.forwardRef<HTMLDivElement, SlideCanvasProps>(
  (
    {
      slide,
      index,
      totalSlides,
      palette,
      brandKit,
      aspectRatio,
      bgStyle,
      fontFamily,
      direction = 'rtl',
      customBgImage,
      overlayOpacity = 0.4,
      textScale = 100,
      headlineScale = 100,
      bodyScale = 100,
      badgeScale = 100,
      footerScale = 100,
      showBorder = true,
      borderWidth = 1,
      borderColor,
      borderStyle = 'solid',
      showPageNumbers,
      showSwipeIndicator,
      swipeText,
      className = '',
      id,
    },
    ref
  ) => {
    const isRtl = direction === 'rtl';

    // Calculate dynamic scaling multipliers
    const globalMultiplier = (textScale ?? 100) / 100;
    const headlineMultiplier = ((headlineScale ?? 100) / 100) * ((slide.headlineSize ?? 100) / 100) * globalMultiplier;
    const subheadlineMultiplier = ((bodyScale ?? 100) / 100) * ((slide.subheadlineSize ?? 100) / 100) * globalMultiplier;
    const bodyMultiplier = ((bodyScale ?? 100) / 100) * ((slide.bodySize ?? 100) / 100) * globalMultiplier;
    const badgeMultiplier = ((badgeScale ?? 100) / 100) * ((slide.badgeSize ?? 100) / 100) * globalMultiplier;
    const itemsMultiplier = ((bodyScale ?? 100) / 100) * ((slide.itemsSize ?? 100) / 100) * globalMultiplier;
    const statMultiplier = ((headlineScale ?? 100) / 100) * ((slide.statNumberSize ?? 100) / 100) * globalMultiplier;
    const footerMultiplier = ((footerScale ?? 100) / 100) * globalMultiplier;

    // Resolved Indicators
    const isShowPageNumbers = showPageNumbers !== undefined ? showPageNumbers : (brandKit.showPageNumbers ?? true);
    const isShowSwipeIndicator = showSwipeIndicator !== undefined ? showSwipeIndicator : (brandKit.showSwipeIndicator ?? true);
    const resolvedSwipeText = swipeText || brandKit.swipeText || (isRtl ? 'ورق بزنید' : 'Swipe');

    // Get Aspect Ratio CSS classes
    const getAspectRatioClass = () => {
      switch (aspectRatio) {
        case '1:1':
          return 'aspect-square';
        case '4:5':
          return 'aspect-[4/5]';
        case '9:16':
          return 'aspect-[9/16]';
        case '16:9':
          return 'aspect-[16/9]';
        default:
          return 'aspect-[4/5]';
      }
    };

    // Get Font class
    const getFontClass = () => {
      switch (fontFamily) {
        case 'vazir':
          return 'font-vazir';
        case 'lalezar':
          return 'font-lalezar';
        case 'rubik':
          return 'font-rubik';
        case 'changa':
          return 'font-changa';
        case 'amiri':
          return 'font-amiri';
        case 'markazi':
          return 'font-markazi';
        case 'outfit':
          return 'font-outfit';
        case 'jakarta':
          return 'font-jakarta';
        case 'playfair':
          return 'font-playfair';
        case 'montserrat':
          return 'font-montserrat';
        case 'space':
          return 'font-space';
        case 'cinzel':
          return 'font-cinzel';
        default:
          return 'font-vazir';
      }
    };

    // Background Style Inline Styles
    const getBgStyle = (): React.CSSProperties => {
      if (slide.customBg) {
        return { background: slide.customBg };
      }

      const strokeColor = encodeURIComponent(palette.border);
      const accentStroke = encodeURIComponent(palette.accent);

      switch (bgStyle) {
        // 1. Topography Contour Lines
        case 'topography': {
          const topoUri = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><path d="M0,20 Q40,55 80,20 T160,20 M0,50 Q40,85 80,50 T160,50 M0,80 Q40,115 80,80 T160,80 M0,110 Q40,145 80,110 T160,110 M0,140 Q40,175 80,140 T160,140" fill="none" stroke="${strokeColor}" stroke-width="1.2" stroke-opacity="0.38"/><circle cx="80" cy="50" r="2" fill="${accentStroke}" fill-opacity="0.6"/><circle cx="40" cy="110" r="1.5" fill="${accentStroke}" fill-opacity="0.5"/></svg>`;
          return {
            backgroundColor: palette.background,
            backgroundImage: `url('${topoUri}')`,
            backgroundSize: '160px 160px',
          };
        }

        // 2. Cyber AI & Microchip Circuit
        case 'cyber_circuit': {
          const circuitUri = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="90" height="90" viewBox="0 0 90 90"><path d="M10,15 h25 v30 h25 v30 h20 M50,15 v20 h-20 M15,55 v20 h25" fill="none" stroke="${strokeColor}" stroke-width="1.3" stroke-opacity="0.38"/><circle cx="10" cy="15" r="3" fill="${accentStroke}" fill-opacity="0.7"/><circle cx="60" cy="45" r="3" fill="${accentStroke}" fill-opacity="0.7"/><circle cx="80" cy="75" r="3" fill="${accentStroke}" fill-opacity="0.7"/><circle cx="40" cy="75" r="3" fill="${accentStroke}" fill-opacity="0.7"/></svg>`;
          return {
            backgroundColor: palette.background,
            backgroundImage: `url('${circuitUri}')`,
            backgroundSize: '90px 90px',
          };
        }

        // 3. Sacred Stars & Arabesque Geometry
        case 'sacred_stars': {
          const starUri = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"><path d="M30 2 L38 22 L58 30 L38 38 L30 58 L22 38 L2 30 L22 22 Z" fill="none" stroke="${strokeColor}" stroke-width="1.1" stroke-opacity="0.35"/><rect x="16" y="16" width="28" height="28" fill="none" stroke="${accentStroke}" stroke-width="0.9" stroke-opacity="0.3"/><circle cx="30" cy="30" r="2" fill="${accentStroke}" fill-opacity="0.6"/></svg>`;
          return {
            backgroundColor: palette.background,
            backgroundImage: `url('${starUri}')`,
            backgroundSize: '60px 60px',
          };
        }

        // 4. 3D Isometric Wireframe Cubes
        case 'isometric_cubes': {
          const cubeUri = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="56" height="96" viewBox="0 0 56 96"><path d="M28 0 L56 16 L56 48 L28 32 Z" fill="none" stroke="${strokeColor}" stroke-width="1" stroke-opacity="0.3"/><path d="M28 0 L0 16 L0 48 L28 32 Z" fill="none" stroke="${strokeColor}" stroke-width="1" stroke-opacity="0.3"/><path d="M28 64 L56 48 L56 80 L28 96 Z" fill="none" stroke="${strokeColor}" stroke-width="1" stroke-opacity="0.3"/><path d="M28 64 L0 48 L0 80 L28 96 Z" fill="none" stroke="${strokeColor}" stroke-width="1" stroke-opacity="0.3"/></svg>`;
          return {
            backgroundColor: palette.background,
            backgroundImage: `url('${cubeUri}')`,
            backgroundSize: '56px 96px',
          };
        }

        // 5. Luxury Rhombus & Diamonds
        case 'geometric_diamonds': {
          const diamondUri = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44"><polygon points="22,0 44,22 22,44 0,22" fill="none" stroke="${strokeColor}" stroke-width="1.1" stroke-opacity="0.35"/><polygon points="22,8 36,22 22,36 8,22" fill="none" stroke="${accentStroke}" stroke-width="0.9" stroke-opacity="0.25"/><circle cx="22" cy="22" r="1.5" fill="${accentStroke}" fill-opacity="0.6"/></svg>`;
          return {
            backgroundColor: palette.background,
            backgroundImage: `url('${diamondUri}')`,
            backgroundSize: '44px 44px',
          };
        }

        // 6. Chevron & Herringbone Zigzag
        case 'chevron_stripes': {
          const chevronUri = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="24" viewBox="0 0 40 24"><path d="M0 4 L20 16 L40 4 M0 12 L20 24 L40 12" fill="none" stroke="${strokeColor}" stroke-width="1.3" stroke-opacity="0.35"/></svg>`;
          return {
            backgroundColor: palette.background,
            backgroundImage: `url('${chevronUri}')`,
            backgroundSize: '40px 24px',
          };
        }

        // 7. Carbon Fiber Texture
        case 'carbon_fiber':
          return {
            backgroundColor: palette.background,
            backgroundImage: `radial-gradient(${palette.border}80 15%, transparent 16%), radial-gradient(${palette.border}80 15%, transparent 16%), linear-gradient(45deg, transparent 46%, ${palette.border}40 48%, ${palette.border}40 52%, transparent 54%), linear-gradient(-45deg, transparent 46%, ${palette.border}40 48%, ${palette.border}40 52%, transparent 54%)`,
            backgroundSize: '14px 14px, 14px 14px, 14px 14px, 14px 14px',
            backgroundPosition: '0 0, 7px 7px, 0 0, 0 0',
          };

        // 8. Vivid Liquid Chrome & Flow Mesh
        case 'liquid_chrome':
          return {
            background: `radial-gradient(circle at 10% 20%, ${palette.accent}65 0%, transparent 45%), radial-gradient(circle at 90% 80%, ${palette.accentSecondary || palette.accent}60 0%, transparent 50%), radial-gradient(circle at 85% 15%, ${palette.cardBg} 0%, transparent 40%), radial-gradient(circle at 15% 85%, ${palette.cardBg} 0%, transparent 45%), linear-gradient(135deg, ${palette.background} 0%, ${palette.cardBg} 100%)`,
          };

        // 9. Bokeh Optical Lens Lights
        case 'bokeh_lights':
          return {
            background: `radial-gradient(circle at 25% 25%, ${palette.accent}45 0%, transparent 35%), radial-gradient(circle at 75% 20%, ${palette.accentSecondary || palette.accent}40 0%, transparent 30%), radial-gradient(circle at 80% 75%, ${palette.accent}38 0%, transparent 40%), radial-gradient(circle at 20% 80%, ${palette.accentSecondary || palette.accent}35 0%, transparent 35%), radial-gradient(circle at 50% 50%, ${palette.cardBg}80 0%, transparent 60%), ${palette.background}`,
          };

        // 10. Synthwave Retro Cyberpunk Horizon
        case 'synthwave_grid':
          return {
            background: `linear-gradient(180deg, ${palette.background} 0%, ${palette.cardBg} 45%, ${palette.accent}35 50%, ${palette.background} 100%), linear-gradient(90deg, ${palette.accent}30 1px, transparent 1px), linear-gradient(0deg, ${palette.accent}30 1px, transparent 1px)`,
            backgroundSize: '100% 100%, 32px 32px, 32px 32px',
          };

        // 11. Bold Pop-Art Polka Dots
        case 'polka_bold':
          return {
            backgroundColor: palette.background,
            backgroundImage: `radial-gradient(circle, ${palette.border} 2.5px, transparent 3px)`,
            backgroundSize: '24px 24px',
          };

        // 12. Parchment & Fibrous Craft Paper
        case 'parchment_craft':
          return {
            backgroundColor: palette.background,
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 3px, ${palette.border}20 3px, ${palette.border}20 4px), repeating-linear-gradient(90deg, transparent, transparent 4px, ${palette.accent}16 4px, ${palette.accent}16 5px)`,
            backgroundSize: '100% 100%',
          };

        // 13. Gradient Linear
        case 'gradient_linear':
          return {
            background: `linear-gradient(145deg, ${palette.background} 0%, ${palette.cardBg} 100%)`,
          };

        // 14. Gradient Mesh
        case 'gradient_mesh':
          return {
            background: `radial-gradient(at 10% 10%, ${palette.accent}35 0px, transparent 50%), radial-gradient(at 90% 90%, ${palette.accentSecondary || palette.accent}30 0px, transparent 50%), ${palette.background}`,
          };

        // 15. Glow Corners
        case 'glow_corners':
          return {
            background: `radial-gradient(circle at 100% 0%, ${palette.accent}45 0%, transparent 45%), radial-gradient(circle at 0% 100%, ${palette.accentSecondary || palette.accent}40 0%, transparent 50%), ${palette.background}`,
          };

        // 16. Diagonal Stripes
        case 'diagonal_lines':
          return {
            backgroundColor: palette.background,
            backgroundImage: `repeating-linear-gradient(45deg, ${palette.border}35, ${palette.border}35 2px, transparent 2px, transparent 12px)`,
          };

        // 17. Wave Bands
        case 'waves':
          return {
            background: `radial-gradient(ellipse at 50% 0%, ${palette.accent}40 0%, transparent 65%), radial-gradient(ellipse at 50% 100%, ${palette.accentSecondary || palette.accent}35 0%, transparent 65%), ${palette.background}`,
          };

        // 18. Aurora Flow
        case 'aurora':
          return {
            background: `linear-gradient(135deg, ${palette.background} 0%, ${palette.cardBg} 35%, ${palette.accent}30 70%, ${palette.accentSecondary || palette.accent}35 100%)`,
          };

        // 19. Glassmorphism
        case 'glassmorphism':
          return {
            background: `linear-gradient(140deg, ${palette.cardBg}F5 0%, ${palette.background}FA 100%)`,
          };

        // 20. Conic Spotlight
        case 'conic_spotlight':
          return {
            background: `radial-gradient(circle at 50% 35%, ${palette.accent}3E 0%, ${palette.cardBg} 60%, ${palette.background} 100%)`,
          };

        // 21. Engineering Blueprint
        case 'blueprint':
          return {
            backgroundColor: palette.background,
            backgroundImage: `linear-gradient(${palette.accent}40 1.2px, transparent 1.2px), linear-gradient(90deg, ${palette.accent}40 1.2px, transparent 1.2px), linear-gradient(${palette.border}25 1px, transparent 1px), linear-gradient(90deg, ${palette.border}25 1px, transparent 1px)`,
            backgroundSize: '40px 40px, 40px 40px, 8px 8px, 8px 8px',
          };

        // 22. Vintage Grain / Noise
        case 'vintage_grain':
          return {
            backgroundColor: palette.background,
            backgroundImage: `radial-gradient(${palette.border} 1px, transparent 1px), radial-gradient(${palette.accent}25 1px, transparent 1px)`,
            backgroundSize: '14px 14px, 28px 28px',
          };

        // 23. Modern Grid
        case 'grid':
          return {
            backgroundColor: palette.background,
            backgroundImage: `linear-gradient(${palette.border} 1.2px, transparent 1.2px), linear-gradient(90deg, ${palette.border} 1.2px, transparent 1.2px)`,
            backgroundSize: '32px 32px',
          };

        // 24. Matrix Dots
        case 'dots':
          return {
            backgroundColor: palette.background,
            backgroundImage: `radial-gradient(${palette.border} 1.5px, transparent 1.5px)`,
            backgroundSize: '20px 20px',
          };

        // Default Solid
        default:
          return { background: palette.background };
      }
    };

    // Calculate Outer Border style
    const getOuterBorderStyle = (): React.CSSProperties => {
      if (!showBorder || borderStyle === 'none') {
        return { border: 'none', boxShadow: 'none' };
      }
      const bWidth = borderWidth ?? 1;
      const bColor = borderColor || palette.border;

      if (borderStyle === 'dashed') {
        return { border: `${bWidth}px dashed ${bColor}` };
      }
      if (borderStyle === 'neon') {
        return {
          border: `${bWidth}px solid ${palette.accent}`,
          boxShadow: `0 0 14px ${palette.accent}40`,
        };
      }
      if (borderStyle === 'glow') {
        return {
          border: `${bWidth}px solid ${bColor}`,
          boxShadow: `0 0 20px ${palette.accent}20`,
        };
      }
      return { border: `${bWidth}px solid ${bColor}` };
    };

    return (
      <div
        ref={ref}
        id={id || `slide-canvas-${index}`}
        className={`relative overflow-hidden flex flex-col justify-between select-none transition-all duration-200 slide-canvas-content box-border ${getAspectRatioClass()} ${getFontClass()} ${className}`}
        style={{
          ...getBgStyle(),
          ...getOuterBorderStyle(),
          color: palette.textPrimary,
          direction: isRtl ? 'rtl' : 'ltr',
        }}
      >
        {/* Background Image with Overlay if present */}
        {(customBgImage || slide.customImageBg) && (
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <img
              src={slide.customImageBg || customBgImage}
              alt="slide background"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: palette.background,
                opacity: slide.imageOverlayOpacity ?? overlayOpacity,
              }}
            />
          </div>
        )}

        {/* Ambient Decorative Vector Accents (using smooth radial-gradients instead of filters to avoid export blurring/clipping) */}
        <div
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full pointer-events-none opacity-30"
          style={{
            background: `radial-gradient(circle, ${palette.accent} 0%, ${palette.accent}15 50%, transparent 70%)`,
          }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full pointer-events-none opacity-25"
          style={{
            background: `radial-gradient(circle, ${palette.accentSecondary || palette.accent} 0%, ${palette.accentSecondary || palette.accent}15 50%, transparent 70%)`,
          }}
        />

        {/* HEADER: Brand Kit or Page Indicator */}
        <div className="relative z-10 px-6 pt-6 sm:px-7 sm:pt-7 shrink-0 flex items-center justify-between gap-3">
          {brandKit.showOnSlides && brandKit.position === 'top' ? (
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              {brandKit.avatarUrl ? (
                <img
                  src={brandKit.avatarUrl}
                  alt={brandKit.name}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border-2 shadow-sm shrink-0"
                  style={{ borderColor: palette.accent }}
                />
              ) : (
                <div
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-sm shrink-0"
                  style={{ background: palette.accent, color: palette.isDark ? '#000' : '#FFF' }}
                >
                  {(brandKit.name || 'C')[0]}
                </div>
              )}
              <div className="flex flex-col text-right min-w-0">
                <span
                  className="font-bold leading-tight truncate"
                  style={{ color: palette.textPrimary, fontSize: `${14 * badgeMultiplier}px` }}
                >
                  {brandKit.name}
                </span>
                <span
                  className="opacity-75 font-mono tracking-tight text-[11px] truncate"
                  style={{ color: palette.textSecondary, fontSize: `${12 * badgeMultiplier}px` }}
                >
                  {brandKit.handle}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full inline-block animate-pulse shrink-0"
                style={{ background: palette.accent }}
              />
              <span
                className="font-semibold uppercase tracking-wider opacity-75 truncate"
                style={{ fontSize: `${12 * badgeMultiplier}px` }}
              >
                {slide.badgeText || (index === 0 ? 'معرفی' : `اسلاید ${index + 1}`)}
              </span>
            </div>
          )}

          {/* Page Number indicator / Counter */}
          {isShowPageNumbers && (
            <div
              className="px-2.5 sm:px-3 py-1 rounded-full font-mono font-bold tracking-wider shadow-sm border shrink-0 flex items-center gap-1"
              style={{
                background: `${palette.cardBg}F0`,
                borderColor: palette.border,
                color: palette.accent,
                fontSize: `${12 * badgeMultiplier}px`,
              }}
            >
              {isRtl ? (
                <span>{index + 1} از {totalSlides}</span>
              ) : (
                <span>{String(index + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}</span>
              )}
            </div>
          )}
        </div>

        {/* MAIN SLIDE CONTENT AREA */}
        <div className="relative z-10 px-6 py-3 sm:px-8 sm:py-5 flex-1 flex flex-col justify-center min-h-0 overflow-hidden">
          {/* Badge if provided and not in header */}
          {slide.badgeText && (!brandKit.showOnSlides || brandKit.position !== 'top') && (
            <div className="mb-3 sm:mb-4 shrink-0">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-lg font-bold tracking-wide shadow-sm"
                style={{
                  background: `${palette.accent}20`,
                  color: palette.accent,
                  border: `1px solid ${palette.accent}40`,
                  fontSize: `${12 * badgeMultiplier}px`,
                }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {slide.badgeText}
              </span>
            </div>
          )}

          {/* DYNAMIC LAYOUT RENDERING */}
          {/* 1. INTRO / HOOK */}
          {slide.layout === 'intro_hook' && (
            <div className="space-y-3.5 sm:space-y-4 my-auto w-full">
              <h1
                className="font-extrabold leading-[1.3] tracking-tight break-words [overflow-wrap:anywhere]"
                style={{
                  color: palette.textPrimary,
                  fontSize: `calc(1.75rem * ${headlineMultiplier})`,
                  lineHeight: '1.3',
                }}
              >
                {slide.headline}
              </h1>
              {slide.subheadline && (
                <p
                  className="leading-relaxed font-medium break-words [overflow-wrap:anywhere]"
                  style={{
                    color: palette.textSecondary,
                    fontSize: `calc(1rem * ${subheadlineMultiplier})`,
                    lineHeight: '1.5',
                  }}
                >
                  {slide.subheadline}
                </p>
              )}
              {slide.bodyText && (
                <div
                  className="p-3.5 sm:p-4 rounded-xl border leading-relaxed break-words [overflow-wrap:anywhere] shadow-sm"
                  style={{
                    background: `${palette.cardBg}F0`,
                    borderColor: palette.border,
                    color: palette.textPrimary,
                    fontSize: `calc(0.875rem * ${bodyMultiplier})`,
                  }}
                >
                  {slide.bodyText}
                </div>
              )}
            </div>
          )}

          {/* 2. LISTICLE / STEPS */}
          {slide.layout === 'listicle_steps' && (
            <div className="space-y-3 my-auto w-full">
              <h2
                className="font-bold leading-snug break-words [overflow-wrap:anywhere]"
                style={{
                  color: palette.textPrimary,
                  fontSize: `calc(1.35rem * ${headlineMultiplier})`,
                }}
              >
                {slide.headline}
              </h2>
              {slide.subheadline && (
                <p
                  className="font-medium break-words [overflow-wrap:anywhere]"
                  style={{
                    color: palette.textSecondary,
                    fontSize: `calc(0.85rem * ${subheadlineMultiplier})`,
                  }}
                >
                  {slide.subheadline}
                </p>
              )}

              <div className="space-y-2 sm:space-y-2.5 mt-2 sm:mt-3">
                {(slide.listItems || []).map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="p-3 sm:p-3.5 rounded-xl border transition-all flex items-start gap-2.5 sm:gap-3 shadow-sm"
                    style={{
                      background: `${palette.cardBg}F2`,
                      borderColor: palette.border,
                    }}
                  >
                    <div
                      className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 rounded-lg flex items-center justify-center font-bold text-xs shadow-sm mt-0.5"
                      style={{
                        background: `${palette.accent}25`,
                        color: palette.accent,
                        border: `1px solid ${palette.accent}50`,
                      }}
                    >
                      {idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-bold leading-snug break-words [overflow-wrap:anywhere]"
                          style={{
                            color: palette.textPrimary,
                            fontSize: `calc(0.85rem * ${itemsMultiplier})`,
                          }}
                        >
                          {item.title}
                        </span>
                        {item.highlight && (
                          <span
                            className="px-1.5 sm:px-2 py-0.5 rounded-md font-semibold shrink-0"
                            style={{
                              background: `${palette.accent}20`,
                              color: palette.accent,
                              fontSize: `calc(0.6875rem * ${itemsMultiplier})`,
                            }}
                          >
                            {item.highlight}
                          </span>
                        )}
                      </div>
                      {item.description && (
                        <p
                          className="leading-relaxed mt-1 break-words [overflow-wrap:anywhere] opacity-90"
                          style={{
                            color: palette.textSecondary,
                            fontSize: `calc(0.76rem * ${itemsMultiplier})`,
                          }}
                        >
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. QUOTE / THOUGHT */}
          {slide.layout === 'quote_thought' && (
            <div className="space-y-4 my-auto text-center px-2 w-full">
              <div className="flex justify-center">
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shadow-lg"
                  style={{
                    background: `${palette.accent}20`,
                    color: palette.accent,
                    border: `1px solid ${palette.accent}40`,
                  }}
                >
                  <Quote className="w-6 h-6 sm:w-8 sm:h-8 rotate-180" />
                </div>
              </div>

              <blockquote
                className="font-bold leading-relaxed italic break-words [overflow-wrap:anywhere]"
                style={{
                  color: palette.textPrimary,
                  fontSize: `calc(1.25rem * ${headlineMultiplier})`,
                  lineHeight: '1.6',
                }}
              >
                «{slide.bodyText || slide.headline}»
              </blockquote>

              <div className="pt-1 sm:pt-2">
                <p
                  className="font-bold break-words"
                  style={{
                    color: palette.accent,
                    fontSize: `calc(0.95rem * ${subheadlineMultiplier})`,
                  }}
                >
                  {slide.quoteAuthor || slide.headline}
                </p>
                {slide.quoteAuthorRole && (
                  <p
                    className="font-medium mt-0.5 break-words opacity-80"
                    style={{
                      color: palette.textSecondary,
                      fontSize: `calc(0.76rem * ${bodyMultiplier})`,
                    }}
                  >
                    {slide.quoteAuthorRole}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* 4. BEFORE / AFTER COMPARISON */}
          {slide.layout === 'before_after_comparison' && (
            <div className="space-y-3 my-auto w-full">
              <h2
                className="font-bold leading-tight text-center break-words [overflow-wrap:anywhere]"
                style={{
                  color: palette.textPrimary,
                  fontSize: `calc(1.3rem * ${headlineMultiplier})`,
                }}
              >
                {slide.headline}
              </h2>
              {slide.subheadline && (
                <p
                  className="text-center font-medium break-words [overflow-wrap:anywhere]"
                  style={{
                    color: palette.textSecondary,
                    fontSize: `calc(0.82rem * ${subheadlineMultiplier})`,
                  }}
                >
                  {slide.subheadline}
                </p>
              )}

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mt-2 sm:mt-3">
                {/* Left Side */}
                <div
                  className="p-3 sm:p-3.5 rounded-xl border flex flex-col justify-between shadow-sm"
                  style={{
                    background: `${palette.cardBg}F0`,
                    borderColor: slide.comparisonLeft?.type === 'negative' ? '#EF444440' : palette.border,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2 gap-1">
                      <span
                        className="font-bold truncate"
                        style={{
                          color: palette.textPrimary,
                          fontSize: `calc(0.75rem * ${itemsMultiplier})`,
                        }}
                      >
                        {slide.comparisonLeft?.title || 'روش قدیم'}
                      </span>
                      <span className="text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded font-bold bg-red-500/20 text-red-400 border border-red-500/30 shrink-0">
                        {slide.comparisonLeft?.badge || 'نادرست ❌'}
                      </span>
                    </div>
                    <ul className="space-y-1.5 sm:space-y-2">
                      {(slide.comparisonLeft?.items || []).map((item, i) => (
                        <li
                          key={i}
                          className="leading-snug flex items-start gap-1.5 opacity-90 break-words [overflow-wrap:anywhere]"
                          style={{
                            color: palette.textSecondary,
                            fontSize: `calc(0.72rem * ${itemsMultiplier})`,
                          }}
                        >
                          <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                          <span className="flex-1 min-w-0">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Side */}
                <div
                  className="p-3 sm:p-3.5 rounded-xl border-2 flex flex-col justify-between shadow-md"
                  style={{
                    background: `${palette.cardBg}FA`,
                    borderColor: palette.accent,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2 gap-1">
                      <span
                        className="font-bold truncate"
                        style={{
                          color: palette.textPrimary,
                          fontSize: `calc(0.75rem * ${itemsMultiplier})`,
                        }}
                      >
                        {slide.comparisonRight?.title || 'روش جدید و هوشمند'}
                      </span>
                      <span
                        className="text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0"
                        style={{
                          background: `${palette.accent}25`,
                          color: palette.accent,
                          border: `1px solid ${palette.accent}40`,
                        }}
                      >
                        {slide.comparisonRight?.badge || 'درست ✅'}
                      </span>
                    </div>
                    <ul className="space-y-1.5 sm:space-y-2">
                      {(slide.comparisonRight?.items || []).map((item, i) => (
                        <li
                          key={i}
                          className="leading-snug flex items-start gap-1.5 font-medium break-words [overflow-wrap:anywhere]"
                          style={{
                            color: palette.textPrimary,
                            fontSize: `calc(0.72rem * ${itemsMultiplier})`,
                          }}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: palette.accent }} />
                          <span className="flex-1 min-w-0">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 5. PRODUCT SHOWCASE (E-Commerce) */}
          {slide.layout === 'product_showcase' && (
            <div className="space-y-2.5 sm:space-y-3 my-auto w-full">
              <div className="flex items-start justify-between gap-2.5">
                <div className="min-w-0 flex-1">
                  <h2
                    className="font-bold leading-tight break-words [overflow-wrap:anywhere]"
                    style={{
                      color: palette.textPrimary,
                      fontSize: `calc(1.25rem * ${headlineMultiplier})`,
                    }}
                  >
                    {slide.headline}
                  </h2>
                  {slide.subheadline && (
                    <p
                      className="font-medium mt-0.5 break-words [overflow-wrap:anywhere]"
                      style={{
                        color: palette.textSecondary,
                        fontSize: `calc(0.78rem * ${subheadlineMultiplier})`,
                      }}
                    >
                      {slide.subheadline}
                    </p>
                  )}
                </div>
                {slide.productBadge && (
                  <span
                    className="px-2.5 py-1 rounded-lg font-extrabold shadow-sm shrink-0"
                    style={{
                      background: palette.accent,
                      color: palette.isDark ? '#000000' : '#FFFFFF',
                      fontSize: `calc(0.75rem * ${badgeMultiplier})`,
                    }}
                  >
                    {slide.productBadge}
                  </span>
                )}
              </div>

              {/* Product Card Box */}
              <div
                className="p-3 sm:p-3.5 rounded-2xl border flex flex-col gap-2.5 shadow-lg"
                style={{
                  background: `${palette.cardBg}F5`,
                  borderColor: palette.border,
                }}
              >
                {/* Product Image */}
                {slide.productImageUrl && (
                  <div className="relative w-full h-28 sm:h-34 rounded-xl overflow-hidden bg-black/20 border border-white/10">
                    <img
                      src={slide.productImageUrl}
                      alt={slide.headline}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-[10px] sm:text-[11px] font-bold text-white flex items-center gap-1">
                      <ShoppingBag className="w-3 h-3 text-amber-400" />
                      تضمین اصالت
                    </div>
                  </div>
                )}

                {/* Features List */}
                {slide.productFeatures && slide.productFeatures.length > 0 && (
                  <div className="grid grid-cols-2 gap-1.5">
                    {slide.productFeatures.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-1.5 font-medium min-w-0"
                        style={{
                          color: palette.textPrimary,
                          fontSize: `calc(0.72rem * ${itemsMultiplier})`,
                        }}
                      >
                        <Check className="w-3.5 h-3.5 shrink-0" style={{ color: palette.accent }} />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Price & CTA Row */}
                <div
                  className="pt-2 border-t flex items-center justify-between gap-2.5"
                  style={{ borderColor: palette.border }}
                >
                  <div className="flex flex-col">
                    {slide.productOldPrice && (
                      <span
                        className="line-through opacity-60 font-mono text-[11px]"
                        style={{
                          color: palette.textSecondary,
                          fontSize: `calc(0.65rem * ${bodyMultiplier})`,
                        }}
                      >
                        {slide.productOldPrice}
                      </span>
                    )}
                    <span
                      className="font-extrabold font-mono tracking-tight"
                      style={{
                        color: palette.accent,
                        fontSize: `calc(1.05rem * ${headlineMultiplier})`,
                      }}
                    >
                      {slide.productPrice || 'قیمت تماس'}
                    </span>
                  </div>

                  <div
                    className="px-3 sm:px-3.5 py-1.5 rounded-xl font-bold flex items-center gap-1.5 shadow-md shrink-0"
                    style={{
                      background: palette.accent,
                      color: palette.isDark ? '#000000' : '#FFFFFF',
                      fontSize: `calc(0.78rem * ${bodyMultiplier})`,
                    }}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{slide.productCtaText || 'سفارش آنلاین'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 6. STAT / DATA INFOGRAPHIC */}
          {slide.layout === 'stat_data' && (
            <div className="space-y-3.5 my-auto text-center px-2 sm:px-3 w-full">
              <h2
                className="font-bold leading-tight break-words [overflow-wrap:anywhere]"
                style={{
                  color: palette.textPrimary,
                  fontSize: `calc(1.3rem * ${headlineMultiplier})`,
                }}
              >
                {slide.headline}
              </h2>

              <div
                className="py-4 sm:py-5 px-3 sm:px-4 rounded-2xl border space-y-2.5 shadow-xl"
                style={{
                  background: `${palette.cardBg}F5`,
                  borderColor: palette.accent,
                }}
              >
                <div className="flex items-center justify-center gap-2">
                  <TrendingUp className="w-6 h-6 sm:w-7 sm:h-7" style={{ color: palette.accent }} />
                  <span
                    className="font-black font-mono tracking-tight"
                    style={{
                      color: palette.accent,
                      fontSize: `calc(2.75rem * ${statMultiplier})`,
                      lineHeight: '1',
                    }}
                  >
                    {slide.statNumber || '۸۵٪'}
                  </span>
                </div>

                <p
                  className="font-bold break-words"
                  style={{
                    color: palette.textPrimary,
                    fontSize: `calc(0.92rem * ${headlineMultiplier})`,
                  }}
                >
                  {slide.statLabel || 'نرخ افزایش تعامل و فروش'}
                </p>

                {slide.statPercent !== undefined && (
                  <div className="w-full bg-black/30 h-2.5 rounded-full overflow-hidden p-0.5 border border-white/10">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${Math.min(100, Math.max(0, slide.statPercent))}%`,
                        background: `linear-gradient(90deg, ${palette.accent}, ${palette.accentSecondary || palette.accent})`,
                      }}
                    />
                  </div>
                )}

                {slide.statDescription && (
                  <p
                    className="leading-relaxed font-medium pt-1 break-words [overflow-wrap:anywhere] opacity-90"
                    style={{
                      color: palette.textSecondary,
                      fontSize: `calc(0.76rem * ${bodyMultiplier})`,
                    }}
                  >
                    {slide.statDescription}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* 7. TESTIMONIAL / REVIEW */}
          {slide.layout === 'testimonial_review' && (
            <div className="space-y-3.5 my-auto w-full">
              <h2
                className="font-bold leading-tight text-center break-words [overflow-wrap:anywhere]"
                style={{
                  color: palette.textPrimary,
                  fontSize: `calc(1.3rem * ${headlineMultiplier})`,
                }}
              >
                {slide.headline}
              </h2>

              <div
                className="p-4 sm:p-5 rounded-2xl border space-y-3.5 shadow-xl relative"
                style={{
                  background: `${palette.cardBg}FA`,
                  borderColor: palette.border,
                }}
              >
                {/* 5-star rating */}
                <div className="flex items-center justify-center gap-1">
                  {[...Array(slide.testimonialRating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p
                  className="leading-relaxed text-center font-medium italic break-words [overflow-wrap:anywhere]"
                  style={{
                    color: palette.textPrimary,
                    fontSize: `calc(0.9rem * ${bodyMultiplier})`,
                    lineHeight: '1.6',
                  }}
                >
                  {slide.bodyText || '«کیفیت کار فوق‌العاده بالا بود و تاثیر فوری در رشد پیج و افزایش سفارش‌های ما داشت. پیشنهاد می‌کنم حتما امتحان کنید.»'}
                </p>

                <div className="flex items-center justify-center gap-3 pt-2 border-t" style={{ borderColor: palette.border }}>
                  {slide.testimonialAvatar ? (
                    <img
                      src={slide.testimonialAvatar}
                      alt={slide.testimonialClient || 'Client'}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border-2 shadow-sm shrink-0"
                      style={{ borderColor: palette.accent }}
                    />
                  ) : (
                    <div
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs shrink-0"
                      style={{ background: palette.accent, color: palette.isDark ? '#000' : '#FFF' }}
                    >
                      {(slide.testimonialClient || 'M')[0]}
                    </div>
                  )}
                  <div className="text-right min-w-0">
                    <p
                      className="font-bold leading-tight truncate"
                      style={{
                        color: palette.textPrimary,
                        fontSize: `calc(0.85rem * ${subheadlineMultiplier})`,
                      }}
                    >
                      {slide.testimonialClient || 'رضا احمدی'}
                    </p>
                    <p
                      className="font-medium opacity-80 truncate text-[11px]"
                      style={{
                        color: palette.textSecondary,
                        fontSize: `calc(0.72rem * ${bodyMultiplier})`,
                      }}
                    >
                      {slide.testimonialRole || 'مدیر بازاریابی دیجیتال'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 8. FINAL CTA */}
          {slide.layout === 'final_cta' && (
            <div className="space-y-3.5 my-auto text-center px-2 w-full">
              <h2
                className="font-extrabold leading-snug break-words [overflow-wrap:anywhere]"
                style={{
                  color: palette.textPrimary,
                  fontSize: `calc(1.55rem * ${headlineMultiplier})`,
                }}
              >
                {slide.headline}
              </h2>
              {slide.subheadline && (
                <p
                  className="font-medium leading-relaxed break-words [overflow-wrap:anywhere]"
                  style={{
                    color: palette.textSecondary,
                    fontSize: `calc(0.85rem * ${subheadlineMultiplier})`,
                  }}
                >
                  {slide.subheadline}
                </p>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 pt-1 max-w-xs mx-auto w-full">
                {(slide.ctaButtons && slide.ctaButtons.length > 0 ? slide.ctaButtons : [
                  { label: 'سیو کن برای بعد 💾', action: 'save' },
                  { label: 'ارسال برای دوستان 🚀', action: 'share' },
                ]).map((btn, bIdx) => (
                  <div
                    key={bIdx}
                    className="py-2 sm:py-2.5 px-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition-transform"
                    style={{
                      background: bIdx === 0 ? palette.accent : `${palette.cardBg}F0`,
                      color: bIdx === 0 ? (palette.isDark ? '#000000' : '#FFFFFF') : palette.textPrimary,
                      border: bIdx === 0 ? 'none' : `1px solid ${palette.border}`,
                      fontSize: `calc(0.82rem * ${bodyMultiplier})`,
                    }}
                  >
                    <span>{btn.label}</span>
                  </div>
                ))}
              </div>

              {/* Action icons bar */}
              <div className="flex items-center justify-center gap-5 sm:gap-6 pt-2 opacity-90">
                <div className="flex flex-col items-center gap-1 text-[10px]" style={{ color: palette.textSecondary }}>
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-500/20" />
                  <span style={{ fontSize: `${10 * footerMultiplier}px` }}>لایک</span>
                </div>
                <div className="flex flex-col items-center gap-1 text-[10px]" style={{ color: palette.textSecondary }}>
                  <MessageCircle className="w-4 h-4 text-sky-400" />
                  <span style={{ fontSize: `${10 * footerMultiplier}px` }}>کامنت</span>
                </div>
                <div className="flex flex-col items-center gap-1 text-[10px]" style={{ color: palette.textSecondary }}>
                  <Share2 className="w-4 h-4 text-emerald-400" />
                  <span style={{ fontSize: `${10 * footerMultiplier}px` }}>اشتراک</span>
                </div>
                <div className="flex flex-col items-center gap-1 text-[10px]" style={{ color: palette.textSecondary }}>
                  <Bookmark className="w-4 h-4 text-amber-400 fill-amber-400/20" />
                  <span style={{ fontSize: `${10 * footerMultiplier}px` }}>ذخیره</span>
                </div>
              </div>

              {slide.ctaNotes && (
                <p
                  className="font-semibold pt-1 break-words"
                  style={{
                    color: palette.accent,
                    fontSize: `calc(0.75rem * ${bodyMultiplier})`,
                  }}
                >
                  {slide.ctaNotes}
                </p>
              )}
            </div>
          )}
        </div>

        {/* FOOTER: Swipe Indicator / Brand Handle */}
        <div
          className="relative z-10 px-6 pb-6 pt-2 sm:px-7 sm:pb-7 shrink-0 flex items-center justify-between gap-3"
          style={{ fontSize: `${12 * footerMultiplier}px` }}
        >
          {/* Brand handle if position is bottom */}
          {brandKit.showOnSlides && brandKit.position === 'bottom' ? (
            <div className="flex items-center gap-2 min-w-0">
              {brandKit.avatarUrl ? (
                <img
                  src={brandKit.avatarUrl}
                  alt={brandKit.name}
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover border shadow-sm shrink-0"
                  style={{ borderColor: palette.accent }}
                />
              ) : null}
              <div className="flex items-center gap-1.5 font-bold min-w-0" style={{ color: palette.textPrimary }}>
                <span className="truncate">{brandKit.name}</span>
                <span className="opacity-60 font-mono text-[10px] sm:text-[11px] truncate" style={{ color: palette.textSecondary }}>
                  {brandKit.handle}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-1 font-mono text-[11px] opacity-70 min-w-0" style={{ color: palette.textSecondary }}>
              {brandKit.website && (
                <span className="flex items-center gap-1 truncate">
                  <ExternalLink className="w-3 h-3 shrink-0" />
                  <span className="truncate">{brandKit.website}</span>
                </span>
              )}
            </div>
          )}

          {/* Swipe Indicator (only if not final slide) */}
          {isShowSwipeIndicator && index < totalSlides - 1 && (
            <div
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full font-bold shadow-sm shrink-0"
              style={{
                background: `${palette.cardBg}F0`,
                color: palette.accent,
                border: `1px solid ${palette.border}`,
                fontSize: `${12 * footerMultiplier}px`,
              }}
            >
              <span>{resolvedSwipeText}</span>
              {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
            </div>
          )}
        </div>
      </div>
    );
  }
);

SlideCanvas.displayName = 'SlideCanvas';
