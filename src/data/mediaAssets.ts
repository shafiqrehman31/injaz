const bundledSrcImages = import.meta.glob('../assets/images/*.jpg', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const resolveBundledOrPublic = (filename: string): string => {
  return bundledSrcImages[`../assets/images/${filename}`] || `/images/showcase/${filename}`;
};

const heroSaudiInfraImg = resolveBundledOrPublic('hero_saudi_infrastructure_1796898633684.jpg');
const steelStructureImg = resolveBundledOrPublic('steel_structure_erection_1796898631267.jpg');
const mepIndustrialPipingImg = resolveBundledOrPublic('mep_industrial_piping_1796898631817.jpg');
const securityPtzSurveillanceImg = resolveBundledOrPublic('security_ptz_surveillance_1796898632719.jpg');
const heavyEarthworkFleetImg = resolveBundledOrPublic('heavy_earthwork_fleet_1796898633025.jpg');
const industrialLogisticsComplexImg = resolveBundledOrPublic('industrial_logistics_complex_1796898634339.jpg');

export const MEDIA_ASSETS = {
  heroSaudiInfra: heroSaudiInfraImg,
  steelStructure: steelStructureImg,
  mepPiping: mepIndustrialPipingImg,
  securityPtz: securityPtzSurveillanceImg,
  heavyFleet: heavyEarthworkFleetImg,
  industrialComplex: industrialLogisticsComplexImg,
};

export const BUNDLED_SRC_ASSET_MAP: Record<string, string> = {
  '/src/assets/images/hero_saudi_infrastructure_1796898633684.jpg': heroSaudiInfraImg,
  '/src/assets/images/steel_structure_erection_1796898631267.jpg': steelStructureImg,
  '/src/assets/images/mep_industrial_piping_1796898631817.jpg': mepIndustrialPipingImg,
  '/src/assets/images/security_ptz_surveillance_1796898632719.jpg': securityPtzSurveillanceImg,
  '/src/assets/images/heavy_earthwork_fleet_1796898633025.jpg': heavyEarthworkFleetImg,
  '/src/assets/images/industrial_logistics_complex_1796898634339.jpg': industrialLogisticsComplexImg,
};

export const LEGACY_IMAGE_REPLACEMENTS: Record<string, string> = {
  '/images/pdf_extracted/flate_507_480x640.png': securityPtzSurveillanceImg,
  '/images/pdf_extracted/flate_503_611x719.png': '/images/pdf_extracted/img_505_547x610.jpg',
  '/images/pdf_extracted/flate_504_499x714.png': securityPtzSurveillanceImg,
  '/images/pdf_extracted/flate_506_480x640.png': '/images/pdf_extracted/img_493_768x576.jpg',
  '/images/pdf_extracted/flate_397_1024x683.png': steelStructureImg,
  '/images/pdf_extracted/flate_394_723x457.png': mepIndustrialPipingImg,
  '/images/pdf_extracted/flate_395_677x506.png': steelStructureImg,
  '/images/pdf_extracted/flate_396_840x630.png': industrialLogisticsComplexImg,
  '/images/pdf_extracted/flate_405_1440x735.png': mepIndustrialPipingImg,
  '/images/pdf_extracted/flate_407_665x800.png': mepIndustrialPipingImg,
  '/images/pdf_extracted/flate_416_1078x704.png': heavyEarthworkFleetImg,
  '/images/pdf_extracted/img_406_1000x563.jpg': industrialLogisticsComplexImg,
};

export const LEGACY_CLIENT_LOGO_REPLACEMENTS: Record<string, string> = {
  '/images/clients/aramco.png': '/images/clients/aramco.svg',
  '/images/clients/sabic.png': '/images/clients/sabic.svg',
  '/images/clients/pif.png': '/images/clients/pif.svg',
  '/images/clients/neom.png': '/images/clients/neom.svg',
  '/images/clients/maaden.png': '/images/clients/maaden.svg',
  '/images/clients/kaust_text.png': '/images/clients/kaust_text.svg',
  '/images/clients/kaust.png': '/images/clients/kaust_text.svg',
  '/images/clients/hadeed.png': '/images/clients/hadeed.svg',
  '/images/clients/kafd.png': '/images/clients/kafd.svg',
  '/images/clients/amaala.png': '/images/clients/amaala.svg',
  '/images/clients/matarat.png': '/images/clients/matarat.svg',
  '/images/clients/roshn.png': '/images/clients/roshn.svg',
  '/images/clients/seven.png': '/images/clients/seven.jpg',
  '/images/clients/qiddiya.png': '/images/clients/qiddiya.svg',
  '/images/clients/chevron.png': '/images/clients/chevron.svg',
  '/images/clients/sinopec.png': '/images/clients/sinopec.svg',
  '/images/clients/albayroni.png': '/images/clients/albayroni.jpg',
  '/images/clients/aldrees.png': '/images/clients/aldrees.jpg',
  '/images/clients/extra.png': '/images/clients/extra.svg',
};

const PDF_SHOWCASE_FALLBACKS: Array<[string, string]> = [
  ['hero_saudi_infrastructure', '/images/pdf_extracted/img_158_3000x1688.jpg'],
  ['steel_structure_erection', '/images/pdf_extracted/img_702_2074x1556.jpg'],
  ['mep_industrial_piping', '/images/pdf_extracted/img_421_840x630.jpg'],
  ['security_ptz_surveillance', '/images/pdf_extracted/img_493_768x576.jpg'],
  ['heavy_earthwork_fleet', '/images/pdf_extracted/img_433_747x497.jpg'],
  ['industrial_logistics_complex', '/images/pdf_extracted/img_729_2818x1879.jpg'],
];

export function resolveMediaUrl(url: string | undefined, fallback = heroSaudiInfraImg): string {
  if (!url) return fallback;
  const trimmed = url.trim();
  return (
    BUNDLED_SRC_ASSET_MAP[trimmed] ||
    LEGACY_IMAGE_REPLACEMENTS[trimmed] ||
    LEGACY_CLIENT_LOGO_REPLACEMENTS[trimmed] ||
    trimmed
  );
}

export function getFallbackMediaUrl(url: string): string | null {
  if (!url || url.includes('/images/clients/')) return null;
  for (const [key, fallbackPath] of PDF_SHOWCASE_FALLBACKS) {
    if (url.includes(key)) {
      return fallbackPath;
    }
  }
  if (!url.includes('/images/pdf_extracted/')) {
    return '/images/pdf_extracted/img_158_3000x1688.jpg';
  }
  return null;
}
