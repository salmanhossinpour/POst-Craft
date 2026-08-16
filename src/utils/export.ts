import { toPng, toJpeg } from 'html-to-image';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { jsPDF } from 'jspdf';
import confetti from 'canvas-confetti';
import { CarouselProject, AspectRatio } from '../types';

export function getStandardDimensions(aspectRatio: AspectRatio = '4:5'): {
  width: number;
  height: number;
  canvasWidth: number;
  canvasHeight: number;
} {
  switch (aspectRatio) {
    case '1:1':
      return { width: 1080, height: 1080, canvasWidth: 540, canvasHeight: 540 };
    case '4:5':
      return { width: 1080, height: 1350, canvasWidth: 540, canvasHeight: 675 };
    case '9:16':
      return { width: 1080, height: 1920, canvasWidth: 540, canvasHeight: 960 };
    case '16:9':
      return { width: 1920, height: 1080, canvasWidth: 960, canvasHeight: 540 };
    default:
      return { width: 1080, height: 1350, canvasWidth: 540, canvasHeight: 675 };
  }
}

// In-memory cache for font binaries converted to Base64 Data URIs
const fontDataUriCache = new Map<string, string>();
let cachedBase64FontCSS: string | null = null;

/**
 * Fetches Google Fonts CSS and inlines all font binaries (woff2/ttf) as Base64 Data URIs.
 * This guarantees SVG foreignObject in canvas can render Persian and English fonts
 * without being blocked by browser SVG cross-origin sandboxing.
 */
export async function getInlinedGoogleFontsCSS(): Promise<string> {
  if (cachedBase64FontCSS) {
    return cachedBase64FontCSS;
  }

  try {
    const fontUrl =
      'https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Changa:wght@400;600;700;800&family=Cinzel:wght@600;700;900&family=Lalezar&family=Markazi+Text:wght@400;500;600;700&family=Montserrat:ital,wght@0,400;0,600;0,700;0,800;0,900;1,400&family=Outfit:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,600;0,800;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Rubik:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400&family=Space+Grotesk:wght@400;600;700&family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap';

    const response = await fetch(fontUrl);
    if (!response.ok) return '';

    let cssText = await response.text();

    // Extract all font binary URLs (https://fonts.gstatic.com/...)
    const urlRegex = /url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g;
    const matches = Array.from(cssText.matchAll(urlRegex));
    const uniqueUrls = Array.from(new Set(matches.map((m) => m[1])));

    // Fetch and convert font files in parallel
    await Promise.all(
      uniqueUrls.map(async (url) => {
        if (fontDataUriCache.has(url)) return;
        try {
          const fontRes = await fetch(url);
          if (fontRes.ok) {
            const blob = await fontRes.blob();
            const dataUri = await new Promise<string>((resolve) => {
              const reader = new FileReader();
              reader.onloadend = () => resolve(reader.result as string);
              reader.readAsDataURL(blob);
            });
            fontDataUriCache.set(url, dataUri);
          }
        } catch (err) {
          console.warn(`Could not inline font file ${url}:`, err);
        }
      })
    );

    // Replace all font URLs with their base64 data URIs
    for (const [url, dataUri] of fontDataUriCache.entries()) {
      cssText = cssText.replaceAll(url, dataUri);
    }

    cachedBase64FontCSS = cssText;
    return cachedBase64FontCSS;
  } catch (err) {
    console.warn('Could not generate inlined font CSS:', err);
    return '';
  }
}

export async function captureSlideElement(
  element: HTMLElement,
  format: 'png' | 'jpeg' = 'png',
  scale = 2,
  aspectRatio?: AspectRatio
): Promise<string> {
  if (!element) {
    throw new Error('اسلاید برای خروجی یافت نشد');
  }

  // Ensure fonts are fully loaded in document
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }

  // Pre-load inlined base64 fonts
  const base64FontCSS = await getInlinedGoogleFontsCSS();

  // Tiny pause to ensure DOM paint is fully settled
  await new Promise((resolve) => setTimeout(resolve, 100));

  const dims = aspectRatio ? getStandardDimensions(aspectRatio) : undefined;

  // High-fidelity options with inlined Base64 fonts
  const captureOptions = {
    pixelRatio: dims ? dims.width / dims.canvasWidth : scale,
    width: dims?.canvasWidth,
    height: dims?.canvasHeight,
    quality: 0.98,
    cacheBust: false,
    skipFonts: false,
    fontEmbedCSS: base64FontCSS || undefined,
    filter: (node: HTMLElement) => {
      return !node.classList?.contains('no-export');
    },
  };

  try {
    if (format === 'jpeg') {
      return await toJpeg(element, captureOptions);
    }
    return await toPng(element, captureOptions);
  } catch (primaryErr) {
    console.warn('Primary slide capture warning, attempting fallback render mode:', primaryErr);

    const fallbackOptions = {
      pixelRatio: dims ? 2 : scale,
      quality: 0.95,
      cacheBust: false,
      skipFonts: true,
      fontEmbedCSS: base64FontCSS || undefined,
      filter: (node: HTMLElement) => {
        return !node.classList?.contains('no-export');
      },
    };

    try {
      if (format === 'jpeg') {
        return await toJpeg(element, fallbackOptions);
      }
      return await toPng(element, fallbackOptions);
    } catch (fallbackErr) {
      console.warn('Secondary fallback attempt:', fallbackErr);
      return await toPng(element, {
        pixelRatio: 1.5,
        quality: 0.9,
        cacheBust: false,
        skipFonts: true,
      });
    }
  }
}

export async function exportCarouselToZip(
  slideElements: HTMLElement[],
  project: CarouselProject,
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  const validElements = slideElements.filter((el): el is HTMLElement => Boolean(el));
  if (validElements.length === 0) {
    throw new Error('هیچ اسلایدی برای خروجی گرفتن یافت نشد');
  }

  // Pre-fetch and inline fonts once before processing all slides for speed & consistency
  await getInlinedGoogleFontsCSS();

  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }

  const zip = new JSZip();
  const folderName =
    (project.title || 'carousel')
      .replace(/[^\w\s\u0600-\u06FF-]/gi, '')
      .trim()
      .slice(0, 30) || 'carousel-post';
  const folder = zip.folder(folderName) || zip;

  const total = validElements.length;
  for (let i = 0; i < total; i++) {
    if (onProgress) onProgress(i + 1, total);
    const elem = validElements[i];

    // Capture in standard high resolution (2x pixelRatio = 1080px width)
    const dataUrl = await captureSlideElement(elem, 'png', 2, project.aspectRatio);
    const base64Data = dataUrl.replace(/^data:image\/\w+;base64,/, '');
    const slideNumber = String(i + 1).padStart(2, '0');
    folder.file(`slide-${slideNumber}.png`, base64Data, { base64: true });
  }

  // Include Caption & Hashtags text file
  const captionText = `${project.title}\n\n${project.caption || ''}\n\n${(project.hashtags || []).map((h) => (h.startsWith('#') ? h : `#${h}`)).join(' ')}`;
  folder.file('caption-and-hashtags.txt', captionText);

  // Generate and save ZIP file
  const content = await zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });
  saveAs(content, `${folderName}.zip`);

  // Trigger celebration confetti
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
  });
}

export async function exportCarouselToPdf(
  slideElements: HTMLElement[],
  project: CarouselProject,
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  const validElements = slideElements.filter((el): el is HTMLElement => Boolean(el));
  if (validElements.length === 0) return;

  // Pre-fetch and inline fonts once
  await getInlinedGoogleFontsCSS();

  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }

  const isLandscape = project.aspectRatio === '16:9';

  // Calculate dimensions based on aspect ratio
  let pdfWidth = 210; // mm
  let pdfHeight = 297; // mm
  if (project.aspectRatio === '1:1') {
    pdfWidth = 210;
    pdfHeight = 210;
  } else if (project.aspectRatio === '4:5') {
    pdfWidth = 210;
    pdfHeight = 262.5;
  } else if (project.aspectRatio === '9:16') {
    pdfWidth = 210;
    pdfHeight = 373.3;
  } else if (project.aspectRatio === '16:9') {
    pdfWidth = 297;
    pdfHeight = 167;
  }

  const pdf = new jsPDF({
    orientation: pdfWidth > pdfHeight ? 'landscape' : 'portrait',
    unit: 'mm',
    format: [pdfWidth, pdfHeight],
  });

  const total = validElements.length;
  for (let i = 0; i < total; i++) {
    if (onProgress) onProgress(i + 1, total);
    const elem = validElements[i];

    if (i > 0) {
      pdf.addPage([pdfWidth, pdfHeight], pdfWidth > pdfHeight ? 'landscape' : 'portrait');
    }

    const dataUrl = await captureSlideElement(elem, 'jpeg', 2, project.aspectRatio);
    pdf.addImage(dataUrl, 'JPEG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
  }

  const fileName = `${(project.title || 'carousel').slice(0, 30)}.pdf`;
  pdf.save(fileName);

  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
  });
}


