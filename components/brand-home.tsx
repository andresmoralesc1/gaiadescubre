'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Eye,
  Instagram,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Recycle,
  Ruler,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Brusha } from '@/components/ui/brusha-illustration-studio-hero';
import { GIRL_HOVER_SRC, GIRL_SRC } from '@/components/ui/brusha-assets';
import { cn, formatCOP } from '@/lib/utils';
import {
  TenantShell,
  whatsappLinkFor,
  type NavItem,
  type TenantMeta,
} from './tenant-layout';
import { type ProductItem } from './client-interactions';

interface GaiaDescubreBespokeHomeProps {
  meta: TenantMeta;
  products?: ProductItem[];
}

interface HomeSpace {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  item: string;
  vibe: string;
  tip: string;
  recommendedColor: string;
  suggestedDimensions: string;
  defaultDims: { w: string; d: string; h: string };
  image: string;
  imageAlt: string;
}

const HOME_SPACES: HomeSpace[] = [
  {
    id: 'spa',
    code: '01',
    title: 'Baño & Spa Personal',
    shortTitle: 'Baño & Spa',
    item: 'Canastillas Organizadoras en Trapillo',
    vibe: 'Ideal para toallas faciales enrolladas, frascos de sérum y cosmética sólida.',
    tip: 'La base de madera tratada aísla la humedad de la encimera.',
    recommendedColor: 'Crudo',
    suggestedDimensions: '22 × 16 × 12 cm',
    defaultDims: { w: '22', d: '16', h: '12' },
    image: '/media/vendors/gaia/espacio-bano-spa.jpg',
    imageAlt: 'Canastillas tejidas en trapillo crudo con base de madera para baño y spa',
  },
  {
    id: 'sala',
    code: '02',
    title: 'Sala & Rincón de Lectura',
    shortTitle: 'Sala & Lectura',
    item: 'Cestos XL con Asas de Cuero',
    vibe: 'Perfecto para organizar mantas ligeras, revistas de diseño o el tejido en curso.',
    tip: 'Punto tupido que mantiene la forma sin deformarse.',
    recommendedColor: 'Verde Salvia',
    suggestedDimensions: '36 × 36 × 32 cm',
    defaultDims: { w: '36', d: '36', h: '32' },
    image: '/media/vendors/gaia/espacio-sala-lectura.jpg',
    imageAlt: 'Cesto XL tejido en trapillo verde salvia con asas de cuero junto a un sillón de lectura',
  },
  {
    id: 'noche',
    code: '03',
    title: 'Mesa de Noche & Entrada',
    shortTitle: 'Mesa de Noche',
    item: 'Bandejas Nido & Vaciabolsillos',
    vibe: 'Tu refugio para llaves, anillos y gafas al llegar a casa.',
    tip: 'Tacto suave que protege las pantallas y las joyas de arañazos.',
    recommendedColor: 'Terracota',
    suggestedDimensions: '18 × 18 × 7 cm',
    defaultDims: { w: '18', d: '18', h: '7' },
    image: '/media/vendors/gaia/espacio-mesa-noche.jpg',
    imageAlt: 'Bandeja nido tejida en trapillo terracota con base de madera para mesa de noche y entrada',
  },
];

const CUSTOM_SPACE_OPTIONS = [
  ...HOME_SPACES.map((s) => ({ id: s.id, label: s.shortTitle, fullTitle: s.title })),
  { id: 'otro', label: 'Otro espacio / Bolso', fullTitle: 'Otro espacio o bolso a medida' },
] as const;

const STUDIO_SWATCHES = [
  { id: 'crudo', name: 'Crudo', hex: '#EFE8DA' },
  { id: 'terracota', name: 'Terracota', hex: '#C95B44' },
  { id: 'salvia', name: 'Verde Salvia', hex: '#4D7C5E' },
  { id: 'mostaza', name: 'Mostaza', hex: '#D49A3A' },
  { id: 'carbon', name: 'Gris Carbón', hex: '#3B3A38' },
] as const;

const PAGE_NAV_ITEMS: NavItem[] = [
  { label: 'Creaciones', href: '#catalogo' },
  { label: 'Espacios', href: '#espacios' },
  { label: 'El Taller', href: '#taller' },
  { label: 'A Medida', href: '#medidas' },
];

const FOOTER_NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '#top' },
  ...PAGE_NAV_ITEMS,
];

const CRAFT_PILLARS = [
  {
    icon: Recycle,
    title: 'Trapillo textil recuperado',
    description:
      'Rescatamos fibras de algodón de la industria textil colombiana para tejer estructuras firmes, lavables y cálidas al tacto.',
  },
  {
    icon: Sparkles,
    title: 'Herrajes dorados & Miyuki',
    description:
      'Combinamos herrajes metálicos de larga duración en nuestros bolsos con mostacilla japonesa Delica Miyuki tejida cuenta a cuenta.',
  },
  {
    icon: Layers,
    title: 'Bases en madera y acabados limpios',
    description:
      'Cada canastilla nace con punto tupido de alta resistencia y base de madera tratada para conservar su silueta por años.',
  },
];

function formatProductPriceCOP(priceCents: number): string {
  const pesos = priceCents >= 100000 ? Math.round(priceCents / 100) : priceCents;
  return formatCOP(pesos);
}

function isMiyukiProduct(prod: ProductItem): boolean {
  const text = `${prod.title} ${prod.description ?? ''}`.toLowerCase();
  return text.includes('miyuki') || text.includes('collar') || text.includes('aretes');
}

function getProductSubtitle(prod: ProductItem): string {
  const raw = prod.description || '';
  const cleaned = raw.replace(/\s*[—–-]\s*\$[\d.,]+\s*COP/i, '').trim();
  if (cleaned && cleaned.toLowerCase() !== prod.title.toLowerCase()) {
    return cleaned;
  }
  const titleLower = prod.title.toLowerCase();
  if (titleLower.includes('miyuki') || titleLower.includes('collar')) {
    return 'Tejido artesanal cuenta a cuenta en mostacilla Delica Miyuki japonesa con acabados dorados.';
  }
  if (titleLower.includes('bolso')) {
    return 'Tejido a mano en trapillo de algodón de alta resistencia con herrajes dorados de larga vida.';
  }
  return 'Canastilla en punto tupido con algodón textil recuperado y base de madera tratada.';
}

function getProductMaterialLabel(prod: ProductItem): string {
  const titleLower = prod.title.toLowerCase();
  if (titleLower.includes('miyuki') || titleLower.includes('collar')) {
    return 'Mostacilla Delica Miyuki · Bisutería';
  }
  if (titleLower.includes('bolso')) {
    return 'Trapillo de Alta Resistencia · Herrajes Dorados';
  }
  return 'Trapillo Reciclado · Base de Madera';
}

function getProductCareNotes(prod: ProductItem): string[] {
  if (isMiyukiProduct(prod)) {
    return [
      'Tejido a mano cuenta a cuenta con mostacilla japonesa calibrada.',
      'Evita contacto directo con perfumes o agua para preservar el brillo de los herrajes dorados.',
      'Incluye empaque protector ideal para regalo.',
    ];
  }
  if (prod.title.toLowerCase().includes('bolso')) {
    return [
      'Algodón recuperado de alta densidad con estructura firme que no pierde forma.',
      'Herrajes metálicos dorados de larga duración y cierre seguro.',
      'Limpieza puntual con paño húmedo y jabón neutro; secar a la sombra.',
    ];
  }
  return [
    'Tejido en punto tupido con trapillo recuperado de la industria textil colombiana.',
    'Base de madera tratada que aísla la humedad en baños, mesas o repisas.',
    'Disponible en tu paleta de color favorita bajo pedido en Cali.',
  ];
}

export function GaiaDescubreBespokeHome({ meta, products = [] }: GaiaDescubreBespokeHomeProps) {
  const [selectedSpace, setSelectedSpace] = useState<HomeSpace>(HOME_SPACES[0]);
  const [customSpaceId, setCustomSpaceId] = useState<string>(HOME_SPACES[0].id);
  const [selectedColor, setSelectedColor] = useState<string>(HOME_SPACES[0].recommendedColor);
  const [customWidth, setCustomWidth] = useState<string>(HOME_SPACES[0].defaultDims.w);
  const [customDepth, setCustomDepth] = useState<string>(HOME_SPACES[0].defaultDims.d);
  const [customHeight, setCustomHeight] = useState<string>(HOME_SPACES[0].defaultDims.h);
  const [unknownDimensions, setUnknownDimensions] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'todos' | 'trapillo' | 'miyuki'>('todos');

  // Quick-View modal state
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);
  const [quickViewZoomed, setQuickViewZoomed] = useState(false);
  const [quickViewTone, setQuickViewTone] = useState<string>(STUDIO_SWATCHES[0].name);

  // Sticky scroll navigation state
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('catalogo');

  const basePath = meta.customDomain ? '' : `/${meta.subdomain}`;
  const instagramHandle =
    (typeof meta.briefAnswers?.instagram === 'string' && meta.briefAnswers.instagram) ||
    (typeof meta.briefAnswers?.redes?.instagram === 'string' && meta.briefAnswers.redes.instagram) ||
    '@gaiadescubre';
  const instagramClean = instagramHandle.replace(/^@/, '');
  const locationLabel = meta.ciudad || 'San Antonio & Mirador, Cali';

  // Reveal compact sticky bar after scrolling past the hero
  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(460, window.innerHeight * 0.72);
      setShowStickyNav(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section in viewport for sticky bar highlighting
  useEffect(() => {
    const ids = ['catalogo', 'espacios', 'taller', 'medidas'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close Quick-View modal on Escape and prevent background scroll
  useEffect(() => {
    if (!quickViewProduct) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuickViewProduct(null);
        setQuickViewZoomed(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [quickViewProduct]);

  const activeCustomSpaceLabel = useMemo(() => {
    return (
      CUSTOM_SPACE_OPTIONS.find((opt) => opt.id === customSpaceId)?.fullTitle ??
      selectedSpace.title
    );
  }, [customSpaceId, selectedSpace.title]);

  // Dimension validation
  const dimensionError = useMemo(() => {
    if (unknownDimensions) return null;
    const values = [
      { label: 'Ancho', val: customWidth },
      { label: 'Fondo', val: customDepth },
      { label: 'Alto', val: customHeight },
    ];
    const empty = values.find((item) => item.val.trim() === '');
    if (empty) {
      return `Ingresa el ${empty.label.toLowerCase()} en cm o marca "Aún no tengo las medidas".`;
    }
    const outOfRange = values.find((item) => {
      const n = Number(item.val);
      return Number.isNaN(n) || n < 5 || n > 100;
    });
    if (outOfRange) {
      return `${outOfRange.label} debe estar entre 5 y 100 cm.`;
    }
    return null;
  }, [unknownDimensions, customWidth, customDepth, customHeight]);

  const heroWaUrl =
    whatsappLinkFor(meta, {
      customMessage:
        '¡Hola Gaia Descubre! Vengo de tu página web y me gustaría conocer las piezas disponibles en trapillo y Miyuki.',
    }) || '#medidas';

  const spaceWaUrl =
    whatsappLinkFor(meta, {
      customMessage: `¡Hola Gaia Descubre! Me encantaron tus tejidos en trapillo. Quisiera consultar sobre piezas para ${selectedSpace.title} (${selectedSpace.item}, sugerido ${selectedSpace.suggestedDimensions}).`,
    }) || '#medidas';

  const customOrderWaUrl = useMemo(() => {
    const dimsText = unknownDimensions
      ? 'medidas por definir con asesoría'
      : `${customWidth.trim() || '—'} × ${customDepth.trim() || '—'} × ${customHeight.trim() || '—'} cm`;
    return (
      whatsappLinkFor(meta, {
        customMessage: `¡Hola Gaia Descubre! Quiero cotizar una pieza tejida a medida para ${activeCustomSpaceLabel} en tono ${selectedColor} (${dimsText}).`,
      }) || '#'
    );
  }, [
    meta,
    activeCustomSpaceLabel,
    selectedColor,
    unknownDimensions,
    customWidth,
    customDepth,
    customHeight,
  ]);

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'todos') return products;
    return products.filter((prod) => {
      if (activeFilter === 'miyuki') return isMiyukiProduct(prod);
      return !isMiyukiProduct(prod);
    });
  }, [products, activeFilter]);

  const handleSelectSpace = (space: HomeSpace) => {
    setSelectedSpace(space);
    setCustomSpaceId(space.id);
    setSelectedColor(space.recommendedColor);
    setCustomWidth(space.defaultDims.w);
    setCustomDepth(space.defaultDims.d);
    setCustomHeight(space.defaultDims.h);
    setUnknownDimensions(false);
  };

  const handleSelectCustomSpace = (spaceId: string) => {
    setCustomSpaceId(spaceId);
    const matched = HOME_SPACES.find((s) => s.id === spaceId);
    if (matched) {
      setSelectedSpace(matched);
      setSelectedColor(matched.recommendedColor);
      setCustomWidth(matched.defaultDims.w);
      setCustomDepth(matched.defaultDims.d);
      setCustomHeight(matched.defaultDims.h);
    }
  };

  const openQuickView = (prod: ProductItem) => {
    setQuickViewProduct(prod);
    setQuickViewZoomed(false);
    setQuickViewTone(isMiyukiProduct(prod) ? 'Diseño original' : selectedColor);
  };

  const brandMark = (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 group">
      {meta.avatarUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={meta.avatarUrl}
          alt=""
          className="h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-[#121212]/15 transition-transform duration-300 group-hover:scale-105 md:h-9 md:w-9"
        />
      )}
      <span className="flex flex-col leading-none">
        <span
          className="text-[15px] font-extrabold tracking-[-0.03em] text-[#d24b3e] min-[390px]:text-[17px] md:text-[max(18px,calc(1.35*var(--u)))]"
          style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
        >
          gaia descubre
        </span>
        <span className="mt-0.5 hidden text-[10px] font-medium tracking-[0.14em] uppercase text-[#4a4a48] min-[390px]:block">
          tus sentidos
        </span>
      </span>
    </span>
  );

  return (
    <TenantShell
      meta={meta}
      currentPath={basePath || '/'}
      footerNav={FOOTER_NAV_ITEMS}
      hideHeader
      hideFloatingWhatsApp
    >
      <div
        className="bg-[#f8f6f1] text-[#121212]"
        style={{ fontFamily: "var(--font-figtree), 'Figtree', var(--font-sans), sans-serif" }}
      >
        {/* STICKY COMPACT NAVIGATION BAR — APPEARS SMOOTHLY AFTER SCROLLING PAST HERO */}
        <div
          aria-hidden={!showStickyNav}
          className={cn(
            'fixed inset-x-0 top-0 z-40 border-b border-[#121212]/10 bg-[#f8f6f1]/92 backdrop-blur-md transition-all duration-300',
            showStickyNav
              ? 'translate-y-0 opacity-100 pointer-events-auto shadow-[0_8px_24px_-16px_rgba(18,18,18,0.2)]'
              : '-translate-y-full opacity-0 pointer-events-none'
          )}
        >
          <div className="container flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
            <a
              href="#top"
              tabIndex={showStickyNav ? 0 : -1}
              className="inline-flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d24b3e]"
              aria-label="Volver arriba — Gaia Descubre Tus Sentidos"
            >
              {meta.avatarUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={meta.avatarUrl}
                  alt=""
                  className="h-7 w-7 rounded-full object-cover ring-1 ring-[#121212]/15"
                />
              )}
              <span
                className="text-sm font-extrabold tracking-[-0.03em] text-[#d24b3e] sm:text-base"
                style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
              >
                gaia descubre
              </span>
            </a>

            <nav aria-label="Navegación rápida" className="hidden items-center gap-6 md:flex">
              {PAGE_NAV_ITEMS.map((item) => {
                const sectionId = item.href.replace('#', '');
                const isCurrent = activeSection === sectionId;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    tabIndex={showStickyNav ? 0 : -1}
                    className={cn(
                      'relative py-1 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d24b3e] rounded',
                      isCurrent ? 'text-[#d24b3e] font-semibold' : 'text-[#4a4a48] hover:text-[#121212]'
                    )}
                  >
                    {item.label}
                    {isCurrent && (
                      <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#d24b3e]" />
                    )}
                  </a>
                );
              })}
            </nav>

            <a
              href={heroWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={showStickyNav ? 0 : -1}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#d24b3e] px-3.5 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#b93f33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121212] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f6f1] sm:px-4 sm:text-[13px]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* 1. BRUSHA-INSPIRED ILLUSTRATED STUDIO HERO — LOCALIZED FOR GAIA DESCUBRE */}
        <Brusha
          brand={meta.title}
          brandMark={brandMark}
          girl={{
            src: GIRL_SRC,
            hoverSrc: GIRL_HOVER_SRC,
            alt: '',
            width: 640,
            height: 721,
          }}
          navLinks={PAGE_NAV_ITEMS}
          copy={{
            eyebrow: `${locationLabel} · Trapillo Reciclado & Miyuki Japonés`,
            headline: ['DESCUBRE', 'TUS SENTIDOS'],
            description: [
              'Tejemos a mano canastillas, bolsos con herrajes dorados y bisutería Miyuki',
              'con trapillo recuperado en Cali para dar textura, calidez y alma a tus espacios.',
            ],
            navCta: { label: 'WhatsApp', href: heroWaUrl },
            primaryCta: { label: 'Ver creaciones', href: '#catalogo' },
            secondaryCta: { label: 'Guía de espacios', href: '#espacios' },
          }}
          ariaLabels={{
            home: `${meta.title} — Inicio`,
            nav: 'Navegación principal',
            openMenu: 'Abrir menú',
            closeMenu: 'Cerrar menú',
          }}
        />

        {/* 2. CREACIONES DISPONIBLES — CATALOGO EDITORIAL CON VISTA RAPIDA */}
        <section
          id="catalogo"
          className="relative border-t border-[#121212]/10 bg-[#f8f6f1] py-20 sm:py-28"
        >
          <div className="container max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#28633c]">
                  Creaciones disponibles · {locationLabel}
                </p>
                <h2
                  className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#121212] uppercase sm:text-4xl lg:text-[44px] lg:leading-[0.98]"
                  style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
                >
                  Canastillas, bolsos &amp; bisutería Miyuki
                </h2>
                <p className="mt-3.5 text-sm leading-relaxed text-[#4a4a48] sm:text-base">
                  {meta.description}. Toca cualquier pieza para inspeccionar el tejido de cerca, revisar cuidados o personalizar tu tono.
                </p>
              </div>

              {/* Clean unboxed underline filter tabs */}
              <div
                role="tablist"
                aria-label="Filtrar creaciones por técnica"
                className="flex items-center gap-6 border-b border-[#121212]/12 pb-2"
              >
                {[
                  { id: 'todos', label: 'Todas', count: products.length },
                  {
                    id: 'trapillo',
                    label: 'Trapillo',
                    count: products.filter((p) => !isMiyukiProduct(p)).length,
                  },
                  {
                    id: 'miyuki',
                    label: 'Miyuki',
                    count: products.filter((p) => isMiyukiProduct(p)).length,
                  },
                ].map((tab) => {
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(tab.id as 'todos' | 'trapillo' | 'miyuki')}
                      className={cn(
                        'relative rounded pb-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d24b3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f6f1]',
                        isActive ? 'text-[#d24b3e]' : 'text-[#4a4a48] hover:text-[#121212]'
                      )}
                    >
                      <span>{tab.label}</span>
                      <span className="ml-1.5 text-xs tabular-nums opacity-75">({tab.count})</span>
                      {isActive && (
                        <span className="absolute inset-x-0 -bottom-[9px] h-[2px] bg-[#d24b3e]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Adaptive layout: Spotlight horizontal card for 1 item, 2-col for 2 items, 3-col for 3+ */}
            {filteredProducts.length === 1 ? (
              <div className="mt-12">
                {filteredProducts.map((prod) => {
                  const photo =
                    prod.photos?.[0]?.url ||
                    meta.avatarUrl ||
                    '/media/vendors/gaia/bisuteria-miyuki.webp';
                  const priceText = formatProductPriceCOP(prod.priceCents);
                  const prodWaUrl = whatsappLinkFor(meta, {
                    customMessage: `¡Hola Gaia Descubre! Me gustaría encargar la pieza "${prod.title}" (${priceText} COP).`,
                  });
                  const careNotes = getProductCareNotes(prod);

                  return (
                    <article
                      key={prod.id}
                      className="grid overflow-hidden rounded-[28px] border border-[#121212]/10 bg-white shadow-[0_24px_50px_-32px_rgba(18,18,18,0.18)] lg:grid-cols-12"
                    >
                      <button
                        type="button"
                        onClick={() => openQuickView(prod)}
                        className="group relative aspect-square overflow-hidden bg-[#efeae0] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d24b3e] lg:col-span-5 lg:aspect-auto"
                        aria-label={`Ver detalle ampliado de ${prod.title}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photo}
                          alt={prod.title}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#121212]/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors group-hover:bg-[#d24b3e]">
                          <ZoomIn className="h-3.5 w-3.5" />
                          <span>Ver textura de cerca</span>
                        </span>
                      </button>

                      <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                        <div>
                          <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#28633c]">
                            {getProductMaterialLabel(prod)} · Pieza destacada
                          </p>
                          <h3
                            className="mt-3 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#121212] sm:text-3xl"
                            style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
                          >
                            {prod.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[#4a4a48] sm:text-base">
                            {getProductSubtitle(prod)}
                          </p>

                          <ul className="mt-6 space-y-2.5 border-t border-[#121212]/10 pt-5 text-sm text-[#4a4a48]">
                            {careNotes.map((note) => (
                              <li key={note} className="flex items-start gap-2.5">
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#28633c]" />
                                <span>{note}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#121212]/10 pt-6">
                          <div>
                            <span className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#4a4a48]">
                              Precio taller
                            </span>
                            <span className="text-2xl font-extrabold tabular-nums text-[#121212]">
                              {priceText}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => openQuickView(prod)}
                              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#121212]/18 px-5 text-sm font-semibold text-[#121212] transition-colors hover:border-[#121212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d24b3e]"
                            >
                              <Eye className="h-4 w-4" />
                              <span>Ver detalle</span>
                            </button>
                            <a
                              href={prodWaUrl || '#'}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#d24b3e] px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#b93f33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121212] focus-visible:ring-offset-2"
                            >
                              <MessageCircle className="h-4 w-4 shrink-0" />
                              <span>Pedir por WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div
                className={cn(
                  'mt-12 grid gap-7',
                  filteredProducts.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
                )}
              >
                {filteredProducts.map((prod) => {
                  const photo =
                    prod.photos?.[0]?.url ||
                    meta.avatarUrl ||
                    '/media/vendors/gaia/canastilla-trapillo.webp';
                  const priceText = formatProductPriceCOP(prod.priceCents);
                  const prodWaUrl = whatsappLinkFor(meta, {
                    customMessage: `¡Hola Gaia Descubre! Me gustaría encargar la pieza "${prod.title}" (${priceText} COP).`,
                  });

                  return (
                    <article
                      key={prod.id}
                      className="group flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#121212]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#28633c]/40 hover:shadow-[0_24px_50px_-28px_rgba(18,18,18,0.22)]"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => openQuickView(prod)}
                          className="relative block aspect-[4/4] w-full overflow-hidden bg-[#efeae0] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d24b3e]"
                          aria-label={`Ver detalle y acercamiento de ${prod.title}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={photo}
                            alt={prod.title}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            loading="lazy"
                          />
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#121212]/78 px-3 py-1.5 text-[11px] font-medium text-white opacity-95 backdrop-blur-sm transition-all group-hover:bg-[#d24b3e]">
                            <ZoomIn className="h-3.5 w-3.5" />
                            <span>Ver detalle</span>
                          </span>
                        </button>

                        <div className="px-6 pt-5">
                          <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#28633c]">
                            {getProductMaterialLabel(prod)}
                          </p>
                          <div className="mt-2 flex items-start justify-between gap-3">
                            <h3
                              className="text-lg font-bold leading-snug tracking-[-0.015em] text-[#121212]"
                              style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
                            >
                              <button
                                type="button"
                                onClick={() => openQuickView(prod)}
                                className="text-left hover:text-[#d24b3e] transition-colors focus-visible:outline-none focus-visible:underline"
                              >
                                {prod.title}
                              </button>
                            </h3>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#4a4a48]">
                            {getProductSubtitle(prod)}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#121212]/8 px-6 py-4">
                        <div>
                          <span className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#4a4a48]">
                            Precio taller
                          </span>
                          <span className="text-lg font-bold tabular-nums text-[#121212]">
                            {priceText}
                          </span>
                        </div>

                        <a
                          href={prodWaUrl || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#d24b3e] px-4 text-xs font-semibold whitespace-nowrap text-white transition-all duration-200 hover:bg-[#b93f33] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121212] focus-visible:ring-offset-2"
                        >
                          <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>Pedir por WhatsApp</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 3. GUIA DE AMBIENTES — INTERACTIVE HOME SPACES GUIDE */}
        <section
          id="espacios"
          className="border-t border-[#121212]/10 bg-[#f2ede3] py-20 sm:py-28"
        >
          <div className="container max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#d24b3e]">
                  Guía de Ambientes · Orden Táctil
                </p>
                <h2
                  className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#121212] uppercase sm:text-4xl lg:text-[44px] lg:leading-[0.98]"
                  style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
                >
                  ¿Dónde colocar tus piezas tejidas?
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[#4a4a48] sm:text-base lg:col-span-5">
                El trapillo no solo decora: amortigua sonidos, aporta textura suave al tacto y resuelve el desorden visual en cada rincón del hogar.
              </p>
            </div>

            <div className="mt-12 grid gap-7 md:grid-cols-3">
              {HOME_SPACES.map((space) => {
                const isSelected = selectedSpace.id === space.id;
                return (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => handleSelectSpace(space)}
                    aria-pressed={isSelected}
                    className={cn(
                      'group flex flex-col justify-between overflow-hidden rounded-[26px] border text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28633c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2ede3]',
                      isSelected
                        ? 'border-[#28633c] bg-white shadow-[0_22px_45px_-28px_rgba(40,99,60,0.45)] ring-1 ring-[#28633c]/25'
                        : 'border-[#121212]/10 bg-[#f8f6f1] hover:border-[#28633c]/45 hover:bg-white'
                    )}
                  >
                    <div className="w-full">
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e8e1d5]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={space.image}
                          alt={space.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          loading="lazy"
                        />
                      </div>

                      <div className="p-6 pb-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#28633c]">
                            {space.code} · {space.title}
                          </span>
                          <span
                            className={cn(
                              'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors',
                              isSelected
                                ? 'border-[#28633c] bg-[#28633c] text-white'
                                : 'border-[#121212]/15 text-transparent group-hover:border-[#28633c]/40'
                            )}
                            aria-hidden
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        </div>

                        <h3
                          className="mt-3 text-xl font-bold leading-snug text-[#121212]"
                          style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
                        >
                          {space.item}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[#4a4a48]">
                          {space.vibe}
                        </p>
                      </div>
                    </div>

                    <div className="mx-6 mb-6 mt-5 border-t border-[#121212]/10 pt-4">
                      <p className="text-xs leading-relaxed text-[#4a4a48]">
                        <span className="font-semibold text-[#121212]">Nota del taller: </span>
                        {space.tip}
                      </p>
                      <p className="mt-2 text-[11px] font-medium tabular-nums text-[#28633c]">
                        Sugerido: {space.suggestedDimensions} · Tono {space.recommendedColor}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Space Live Recommendation Strip */}
            <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[24px] border border-[#121212]/10 bg-white px-6 py-5 sm:flex-row sm:items-center sm:px-7">
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedSpace.image}
                  alt=""
                  className="hidden h-14 w-16 shrink-0 rounded-xl object-cover ring-1 ring-[#121212]/10 sm:block"
                />
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#28633c]">
                    Ambiente seleccionado · {selectedSpace.title}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#121212] sm:text-base">
                    Te recomendamos <span className="font-bold">{selectedSpace.item}</span> en tono{' '}
                    <span className="font-bold text-[#d24b3e]">{selectedSpace.recommendedColor}</span>{' '}
                    ({selectedSpace.suggestedDimensions}).
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="#medidas"
                  className="inline-flex h-11 items-center rounded-full border border-[#121212]/15 px-4 text-xs font-semibold whitespace-nowrap text-[#121212] transition-colors hover:border-[#121212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28633c]"
                >
                  Ajustar medidas
                </a>
                <a
                  href={spaceWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#28633c] px-5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-[#1e4d2e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121212] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Consultar para este espacio</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 4. EL TALLER — ARTISANAL STORY & MATERIALS */}
        <section
          id="taller"
          className="border-t border-[#121212]/10 bg-[#f8f6f1] py-20 sm:py-28"
        >
          <div className="container max-w-6xl px-5 sm:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-[28px] border border-[#121212]/10 bg-[#efeae0] aspect-[3/4]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/media/vendors/gaia/taller-artesanal.jpg"
                    alt={`Mesa de trabajo de ${meta.title} con trapillo reciclado, herrajes dorados y mostacilla Miyuki en ${locationLabel}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#121212]/82 via-[#121212]/40 to-transparent p-6 text-white">
                    <div className="flex items-center gap-3">
                      {meta.avatarUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={meta.avatarUrl}
                          alt=""
                          className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-white/40"
                        />
                      )}
                      <div>
                        <p className="flex items-center gap-1.5 text-xs font-medium text-white/95">
                          <MapPin className="h-3.5 w-3.5 text-[#f4c430]" />
                          <span>{locationLabel}</span>
                        </p>
                        <p
                          className="mt-0.5 text-base font-bold tracking-[-0.01em]"
                          style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
                        >
                          {meta.title}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#28633c]">
                  Oficio &amp; Materiales Nobles
                </p>
                <h2
                  className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#121212] uppercase sm:text-4xl lg:leading-[1.02]"
                  style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
                >
                  Objetos táctiles con alma y durabilidad
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#4a4a48] sm:text-base">
                  Cada pieza de Gaia Descubre nace sin prisas en Cali, uniendo la firmeza del trapillo de algodón recuperado con la precisión del tejido Miyuki japonés y herrajes dorados pensados para acompañarte a diario.
                </p>

                <div className="mt-9 divide-y divide-[#121212]/10 border-t border-b border-[#121212]/10">
                  {CRAFT_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <div key={pillar.title} className="flex gap-4 py-5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#28633c]/10 text-[#28633c]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-[#121212]">{pillar.title}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-[#4a4a48]">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. ESTUDIO A MEDIDA — INTERACTIVE CUSTOM QUOTE & DIRECT CHANNELS */}
        <section
          id="medidas"
          className="relative overflow-hidden bg-[#192820] py-20 text-[#f8f6f1] sm:py-28"
        >
          <div className="container max-w-6xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#a3d49c]">
                  Pedidos Personalizados · Taller en Cali
                </p>
                <h2
                  className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white uppercase sm:text-4xl lg:text-[42px] lg:leading-[1]"
                  style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
                >
                  ¿Necesitas una canastilla con medidas exactas?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#d7dfd7] sm:text-base">
                  Mide tu estantería, mueble de baño o cajón y compártenos las dimensiones. Tejemos tu cesto o bolso a medida en la gama de colores que mejor combine con tu decoración.
                </p>

                {/* Direct Contact Channels */}
                <div className="mt-10 grid gap-4 border-t border-white/12 pt-8 sm:grid-cols-2">
                  <a
                    href={`https://instagram.com/${instagramClean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-3.5 transition-colors hover:border-white/35 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4c430]"
                  >
                    <span className="flex items-center gap-3">
                      <Instagram className="h-4 w-4 text-[#f4c430]" />
                      <span>
                        <span className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#c7d4c7]">
                          Instagram
                        </span>
                        <span className="text-sm font-medium text-white">{instagramHandle}</span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </a>

                  {meta.email && (
                    <a
                      href={`mailto:${meta.email}`}
                      className="group flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-3.5 transition-colors hover:border-white/35 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4c430]"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Mail className="h-4 w-4 shrink-0 text-[#f4c430]" />
                        <span className="min-w-0">
                          <span className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#c7d4c7]">
                            Correo del taller
                          </span>
                          <span className="block truncate text-sm font-medium text-white">
                            {meta.email}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </a>
                  )}
                </div>
              </div>

              {/* Interactive Custom Quote Builder — Self-Contained with Space, Color & Synced Dimensions */}
              <div className="rounded-[28px] border border-white/12 bg-[#f8f6f1] p-6 text-[#121212] sm:p-8 lg:col-span-6">
                <div className="flex items-center justify-between border-b border-[#121212]/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <Ruler className="h-4 w-4 text-[#d24b3e]" />
                    <h3
                      className="text-base font-bold uppercase tracking-[-0.01em]"
                      style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
                    >
                      Configura tu pedido a medida
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-[#4a4a48]">Cotización directa</span>
                </div>

                {/* Step 1: Space Selector directly inside configurator */}
                <div className="mt-5">
                  <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#4a4a48]">
                    1. ¿Para qué espacio es tu pieza?
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {CUSTOM_SPACE_OPTIONS.map((opt) => {
                      const active = customSpaceId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectCustomSpace(opt.id)}
                          aria-pressed={active}
                          className={cn(
                            'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28633c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f6f1]',
                            active
                              ? 'border-[#28633c] bg-[#28633c] text-white'
                              : 'border-[#121212]/15 bg-white text-[#121212] hover:border-[#28633c]/60'
                          )}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Color Palette Swatches */}
                <div className="mt-6">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#4a4a48]">
                      2. Elige la gama de color
                    </span>
                    <span className="text-xs font-bold text-[#121212]">{selectedColor}</span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {STUDIO_SWATCHES.map((swatch) => {
                      const active = selectedColor === swatch.name;
                      return (
                        <button
                          key={swatch.id}
                          type="button"
                          onClick={() => setSelectedColor(swatch.name)}
                          aria-pressed={active}
                          className={cn(
                            'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d24b3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f6f1]',
                            active
                              ? 'border-[#121212] bg-[#121212] text-white'
                              : 'border-[#121212]/15 bg-white text-[#121212] hover:border-[#121212]/45'
                          )}
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-black/20"
                            style={{ backgroundColor: swatch.hex }}
                            aria-hidden
                          />
                          <span>{swatch.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Dimensions with inline cm units + toggle */}
                <div className="mt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#4a4a48]">
                      3. Medidas aproximadas
                    </span>
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#4a4a48]">
                      <input
                        type="checkbox"
                        checked={unknownDimensions}
                        onChange={(e) => setUnknownDimensions(e.target.checked)}
                        className="h-4 w-4 rounded border-[#121212]/30 accent-[#28633c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28633c]"
                      />
                      <span>Aún no tengo las medidas</span>
                    </label>
                  </div>

                  {!unknownDimensions && (
                    <div className="mt-3 grid grid-cols-3 gap-3">
                      {[
                        { label: 'Ancho', val: customWidth, set: setCustomWidth, min: 5, max: 100 },
                        { label: 'Fondo', val: customDepth, set: setCustomDepth, min: 5, max: 100 },
                        { label: 'Alto', val: customHeight, set: setCustomHeight, min: 5, max: 100 },
                      ].map((field) => (
                        <label key={field.label} className="block">
                          <span className="text-[11px] font-medium text-[#4a4a48]">
                            {field.label}
                          </span>
                          <div className="relative mt-1">
                            <input
                              type="number"
                              inputMode="numeric"
                              min={field.min}
                              max={field.max}
                              value={field.val}
                              onChange={(e) => field.set(e.target.value)}
                              className="h-10 w-full rounded-xl border border-[#121212]/18 bg-white pl-3 pr-9 text-sm font-semibold tabular-nums text-[#121212] focus:border-[#28633c] focus:outline-none focus:ring-2 focus:ring-[#28633c]/25"
                            />
                            <span
                              aria-hidden
                              className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-[#4a4a48]"
                            >
                              cm
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  )}

                  {dimensionError && (
                    <p
                      role="alert"
                      className="mt-2.5 text-xs font-medium text-[#b93f33]"
                    >
                      {dimensionError}
                    </p>
                  )}
                </div>

                {/* Live Summary + CTA */}
                <div className="mt-6 rounded-2xl bg-[#efeae0]/85 p-4 text-xs leading-relaxed text-[#4a4a48]">
                  Resumen: pieza para{' '}
                  <strong className="text-[#121212]">{activeCustomSpaceLabel}</strong> en tono{' '}
                  <strong className="text-[#121212]">{selectedColor}</strong> (
                  {unknownDimensions
                    ? 'medidas por definir con asesoría'
                    : `${customWidth || '—'} × ${customDepth || '—'} × ${customHeight || '—'} cm`}
                  ).
                </div>

                {dimensionError ? (
                  <button
                    type="button"
                    disabled
                    className="mt-5 flex h-12 w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-full bg-[#121212]/20 px-6 text-sm font-semibold text-[#121212]/50"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>Completa las medidas para cotizar</span>
                  </button>
                ) : (
                  <a
                    href={customOrderWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#d24b3e] px-6 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#b93f33] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121212] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f6f1]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>Cotizar medidas por WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCT QUICK-VIEW MODAL WITH TEXTURE ZOOM & TONE SELECTOR */}
        {quickViewProduct && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-view-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/65 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => {
              setQuickViewProduct(null);
              setQuickViewZoomed(false);
            }}
          >
            <div
              className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-[#121212]/12 bg-[#f8f6f1] text-[#121212] shadow-2xl md:grid-cols-12 md:overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => {
                  setQuickViewProduct(null);
                  setQuickViewZoomed(false);
                }}
                aria-label="Cerrar vista rápida"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#121212] shadow-sm ring-1 ring-[#121212]/10 transition-colors hover:bg-[#d24b3e] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d24b3e]"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Left: Zoomable Product Photo */}
              <div className="relative flex flex-col bg-[#efeae0] md:col-span-6">
                <div className="relative aspect-square w-full overflow-hidden md:h-full md:aspect-auto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      quickViewProduct.photos?.[0]?.url ||
                      meta.avatarUrl ||
                      '/media/vendors/gaia/canastilla-trapillo.webp'
                    }
                    alt={quickViewProduct.title}
                    onClick={() => setQuickViewZoomed((z) => !z)}
                    className={cn(
                      'h-full w-full object-cover transition-transform duration-500 ease-out cursor-zoom-in',
                      quickViewZoomed && 'scale-[1.6] cursor-zoom-out'
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setQuickViewZoomed((z) => !z)}
                    className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#121212]/80 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-[#121212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4c430]"
                  >
                    {quickViewZoomed ? (
                      <>
                        <ZoomOut className="h-3.5 w-3.5" />
                        <span>Alejar vista</span>
                      </>
                    ) : (
                      <>
                        <ZoomIn className="h-3.5 w-3.5" />
                        <span>Acercar textura</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right: Details, Care Notes, Tone Choice & WhatsApp Order */}
              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6 md:max-h-[88vh] md:overflow-y-auto">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#28633c]">
                    {getProductMaterialLabel(quickViewProduct)}
                  </p>
                  <h3
                    id="quick-view-title"
                    className="mt-2 pr-8 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#121212]"
                    style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
                  >
                    {quickViewProduct.title}
                  </h3>

                  <p className="mt-3 text-2xl font-extrabold tabular-nums text-[#28633c]">
                    {formatProductPriceCOP(quickViewProduct.priceCents)}{' '}
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#4a4a48]">
                      COP
                    </span>
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#4a4a48]">
                    {getProductSubtitle(quickViewProduct)}
                  </p>

                  {/* Tone / Finish selector */}
                  <div className="mt-5 border-t border-[#121212]/10 pt-5">
                    <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#4a4a48]">
                      {isMiyukiProduct(quickViewProduct)
                        ? 'Preferencia de tono'
                        : 'Personalizar tono (opcional)'}
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {(isMiyukiProduct(quickViewProduct)
                        ? [
                            { name: 'Diseño original', hex: '#D49A3A' },
                            { name: 'Tonos tierra', hex: '#C95B44' },
                            { name: 'Tonos botánicos', hex: '#4D7C5E' },
                          ]
                        : STUDIO_SWATCHES
                      ).map((opt) => {
                        const active = quickViewTone === opt.name;
                        return (
                          <button
                            key={opt.name}
                            type="button"
                            onClick={() => setQuickViewTone(opt.name)}
                            aria-pressed={active}
                            className={cn(
                              'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d24b3e]',
                              active
                                ? 'border-[#121212] bg-[#121212] text-white'
                                : 'border-[#121212]/15 bg-white text-[#121212] hover:border-[#121212]/45'
                            )}
                          >
                            <span
                              className="h-3 w-3 rounded-full border border-black/15"
                              style={{ backgroundColor: opt.hex }}
                              aria-hidden
                            />
                            <span>{opt.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Craftsmanship & Care */}
                  <div className="mt-5 border-t border-[#121212]/10 pt-5">
                    <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#4a4a48]">
                      Detalles &amp; cuidados del tejido
                    </span>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#4a4a48]">
                      {getProductCareNotes(quickViewProduct).map((note) => (
                        <li key={note} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#28633c]" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Cali logistics trust strip */}
                  <div className="mt-5 flex flex-wrap gap-4 border-t border-[#121212]/10 pt-4 text-xs text-[#4a4a48]">
                    <span className="inline-flex items-center gap-1.5">
                      <Truck className="h-3.5 w-3.5 text-[#28633c]" />
                      <span>Domicilios en Cali y envíos nacionales</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#28633c]" />
                      <span>Hecho a mano en {locationLabel}</span>
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4">
                  <a
                    href={
                      whatsappLinkFor(meta, {
                        customMessage: `¡Hola Gaia Descubre! Quiero encargar "${quickViewProduct.title}" (${formatProductPriceCOP(quickViewProduct.priceCents)} COP) en tono/estilo: ${quickViewTone}.`,
                      }) || '#'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#d24b3e] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#b93f33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121212] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f6f1]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>Pedir esta pieza por WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </TenantShell>
  );
}
