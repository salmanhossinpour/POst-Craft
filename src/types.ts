export type Platform = 'instagram' | 'linkedin' | 'twitter';

export type AspectRatio = '1:1' | '4:5' | '9:16' | '16:9';

export type SlideLayoutType =
  | 'intro_hook'
  | 'listicle_steps'
  | 'quote_thought'
  | 'before_after_comparison'
  | 'product_showcase'
  | 'stat_data'
  | 'testimonial_review'
  | 'final_cta';

export type FontFamily = 
  | 'vazir' 
  | 'lalezar' 
  | 'rubik' 
  | 'changa' 
  | 'amiri' 
  | 'markazi' 
  | 'outfit' 
  | 'jakarta' 
  | 'playfair' 
  | 'montserrat' 
  | 'space' 
  | 'cinzel';

export type BackgroundStyle = 
  | 'solid' 
  | 'gradient_linear' 
  | 'gradient_mesh' 
  | 'liquid_chrome'
  | 'aurora' 
  | 'glow_corners' 
  | 'conic_spotlight' 
  | 'bokeh_lights'
  | 'synthwave_grid'
  | 'topography'
  | 'cyber_circuit'
  | 'sacred_stars'
  | 'isometric_cubes'
  | 'geometric_diamonds'
  | 'carbon_fiber'
  | 'chevron_stripes'
  | 'blueprint' 
  | 'grid' 
  | 'dots' 
  | 'polka_bold'
  | 'diagonal_lines' 
  | 'waves' 
  | 'vintage_grain' 
  | 'parchment_craft'
  | 'glassmorphism' 
  | 'image';

export interface ColorPalette {
  id: string;
  name: string;
  nameFa: string;
  background: string;
  cardBg: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  accentSecondary?: string;
  border: string;
  isDark: boolean;
}

export interface BrandKit {
  name: string;
  handle: string;
  website: string;
  avatarUrl: string;
  showOnSlides: boolean;
  position: 'top' | 'bottom';
  showPageNumbers: boolean;
  showSwipeIndicator: boolean;
  swipeText?: string;
}

export interface ListItem {
  id: string;
  title: string;
  description?: string;
  icon?: string;
  highlight?: string;
}

export interface ComparisonSide {
  title: string;
  items: string[];
  badge?: string;
  type: 'positive' | 'negative' | 'neutral';
}

export interface SlideContent {
  id: string;
  layout: SlideLayoutType;
  badgeText?: string;
  headline: string;
  subheadline?: string;
  bodyText?: string;
  
  // Specific layout data
  listItems?: ListItem[];
  quoteAuthor?: string;
  quoteAuthorRole?: string;
  
  comparisonLeft?: ComparisonSide;
  comparisonRight?: ComparisonSide;
  
  productPrice?: string;
  productOldPrice?: string;
  productBadge?: string;
  productImageUrl?: string;
  productFeatures?: string[];
  productCtaText?: string;
  
  statNumber?: string;
  statLabel?: string;
  statDescription?: string;
  statPercent?: number;
  
  testimonialRating?: number;
  testimonialClient?: string;
  testimonialRole?: string;
  testimonialAvatar?: string;
  
  ctaButtons?: { label: string; action: string; icon?: string }[];
  ctaNotes?: string;
  
  // Custom text sizing overrides for this specific slide (optional scale percentage e.g. 100)
  headlineSize?: number;
  subheadlineSize?: number;
  bodySize?: number;
  badgeSize?: number;
  itemsSize?: number;
  statNumberSize?: number;

  // Custom override for this specific slide (optional)
  customBg?: string;
  customImageBg?: string;
  imageOverlayOpacity?: number;
}

export interface CarouselProject {
  _id?: string;
  id: string;
  title: string;
  topic?: string;
  platform: Platform;
  aspectRatio: AspectRatio;
  fontFamily: FontFamily;
  palette: ColorPalette;
  bgStyle: BackgroundStyle;
  bgImageUrl?: string;
  bgOverlayOpacity?: number;
  direction: 'rtl' | 'ltr';
  brandKit: BrandKit;
  slides: SlideContent[];
  caption?: string;
  hashtags?: string[];
  
  // Global text scaling percentages (e.g. 100 = 100%)
  textScale?: number;
  headlineScale?: number;
  bodyScale?: number;
  badgeScale?: number;
  footerScale?: number;

  // Slide Outer Border / Frame options
  showBorder?: boolean;
  borderWidth?: number;
  borderColor?: string;
  borderStyle?: 'solid' | 'dashed' | 'neon' | 'glow' | 'none';

  // Global Indicator Options
  showPageNumbers?: boolean;
  showSwipeIndicator?: boolean;
  swipeText?: string;
  pageNumberStyle?: 'badge' | 'minimal' | 'dots';

  createdAt?: string;
  updatedAt?: string;
}

export type AIProvider = 'gemini' | 'openrouter';

export interface AISettings {
  provider: AIProvider;
  openrouterApiKey?: string;
  openrouterModel?: string;
  geminiApiKey?: string;
  geminiModel?: string;
  temperature?: number;
}

export type ContentArchetype = 
  | 'auto' 
  | 'educational' 
  | 'product' 
  | 'comparison' 
  | 'quote' 
  | 'stats' 
  | 'testimonial' 
  | 'storytelling' 
  | 'custom';

export interface AIGenerateRequest {
  topic: string;
  archetype?: ContentArchetype;
  tone: 'professional' | 'educational' | 'engaging' | 'sales' | 'storytelling' | 'minimal' | 'casual' | 'humorous' | 'custom' | string;
  customTone?: string;
  customInstructions?: string;
  targetAudience?: string;
  slideCount: number;
  platform: Platform;
  language: 'fa' | 'en';
  preferredLayouts?: SlideLayoutType[];
  allowedLayouts?: SlideLayoutType[];
  brandName?: string;
  aiSettings?: AISettings;
}
