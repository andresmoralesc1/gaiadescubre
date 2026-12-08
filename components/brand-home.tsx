'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Home,
  Layers,
  Recycle,
  Heart,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn, formatCOP } from '@/lib/utils';
import {
  TenantShell,
  whatsappLinkFor,
  type TenantMeta,
} from './tenant-layout';
import { type ProductItem } from './client-interactions';

interface GaiaDescubreBespokeHomeProps {
  meta: TenantMeta;
  products?: ProductItem[];
}

const HOME_SPACES = [
  {
    id: 'spa',
    title: 'Baño & Spa Personal',
    item: 'Canastillas Organizadoras en Trapillo',
    vibe: 'Ideal para toallas faciales enrolladas, frascos de sérum y cosmética sólida.',
    tip: 'La base de madera tratada aísla la humedad de la encimera.',
  },
  {
    id: 'sala',
    title: 'Sala & Rincón de Lectura',
    item: 'Cestos XL con Asas de Cuero',
    vibe: 'Perfecto para organizar mantas ligeras, revistas de diseño o el tejido en curso.',
    tip: 'Punto tupido que mantiene la forma sin deformarse.',
  },
  {
    id: 'noche',
    title: 'Mesa de Noche & Entrada',
    item: 'Bandejas Nido & Vaciabolsillos',
    vibe: 'Tu refugio para llaves, anillos y gafas al llegar a casa.',
    tip: 'Tacto suave que protege las pantallas y las joyas de arañazos.',
  },
];

export function GaiaDescubreBespokeHome({ meta, products = [] }: GaiaDescubreBespokeHomeProps) {
  const [selectedSpace, setSelectedSpace] = useState(HOME_SPACES[0]);
  const basePath = meta.customDomain ? '' : `/${meta.subdomain}`;

  const ctaWaUrl = whatsappLinkFor(meta, {
    customMessage: `¡Hola! Me encantaron tus tejidos en trapillo de Gaia Descubre. Quisiera consultar sobre piezas para ${selectedSpace.title}.`,
  });

  return (
    <TenantShell meta={meta} currentPath={basePath || '/'}>
      {/* 1. SENSORY CROCHET HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F7F3EB] via-[#F2EDE1] to-[#FAF7F2] text-stone-900 pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-stone-200/90">
        <div className="container max-w-5xl px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/10 border border-emerald-800/20 text-emerald-900 text-xs font-mono uppercase tracking-widest mb-6">
            <Recycle className="h-3.5 w-3.5 text-emerald-700" />
            <span>Santiago de Cali · Trapillo Reciclado & Fibras Nobles</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-stone-950 max-w-3xl mx-auto leading-tight">
            Descubre tus sentidos a través de la{' '}
            <span className="italic font-normal text-amber-900">textura artesanal.</span>
          </h1>

          <p className="mt-6 text-sm sm:text-base text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Tejemos a mano canastillas, bolsos y piezas de decoración utilizando trapillo recuperado de la industria textil colombiana. Objetos táctiles que aportan calidez, orden y alma a tus espacios.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              className="bg-emerald-700 hover:bg-emerald-600 text-white rounded-full min-h-[46px] px-7 text-xs font-bold gap-2 shadow-sm"
            >
              <a href={ctaWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                <span>Escribir al taller en WhatsApp</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-stone-300 bg-white/80 text-stone-800 hover:bg-white rounded-full min-h-[46px] px-6 text-xs font-semibold"
            >
              <Link href="#espacios">Inspiración para tu hogar</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. SPACES OF THE HOME GUIDE */}
      <section id="espacios" className="py-16 sm:py-24 bg-white border-b border-stone-200/80">
        <div className="container max-w-5xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono tracking-widest uppercase text-amber-800 font-semibold block mb-2">
              Guía de Ambientes
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-950">
              ¿Dónde colocar tus piezas tejidas?
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
              El trapillo no solo decora: amortigua sonidos, aporta textura suave al tacto y resuelve el desorden visual en cada rincón.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {HOME_SPACES.map((space) => {
              const isSelected = selectedSpace.id === space.id;
              return (
                <div
                  key={space.id}
                  onClick={() => setSelectedSpace(space)}
                  className={cn(
                    'cursor-pointer rounded-3xl p-6 sm:p-7 border transition-all flex flex-col justify-between',
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/50 shadow-md ring-2 ring-emerald-600/20'
                      : 'border-stone-200 bg-[#FAF7F2] hover:border-emerald-400'
                  )}
                >
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-800 font-bold block mb-2">
                      {space.title}
                    </span>
                    <h3 className="font-display text-lg font-bold text-stone-950 mb-2">
                      {space.item}
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed mb-4">
                      {space.vibe}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-stone-200/70 text-[11px] text-stone-500 italic">
                    💡 {space.tip}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SHOWCASE */}
      <section id="catalogo" className="py-16 sm:py-24 bg-[#FAF7F2] border-b border-stone-200/80">
        <div className="container max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono tracking-widest uppercase text-emerald-800 font-semibold block mb-1">
                Creaciones Disponibles
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-stone-950">
                Canastillas, Bolsos & Bisutería Miyuki
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Piezas tejidas con algodón reciclado de alta resistencia y herrajes metálicos de larga vida.
              </p>
            </div>
            <Link
              href={`${basePath}/catalogo`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-900 transition-colors"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 6).map((prod) => {
              const photo = prod.photos?.[0]?.url || meta.avatarUrl || '/media/vendors/gaia/canastilla-trapillo.webp';
              const prodWaUrl = whatsappLinkFor(meta, {
                customMessage: `¡Hola! Me gustaría encargar la pieza "${prod.title}" de Gaia Descubre.`,
              });

              return (
                <div
                  key={prod.id}
                  className="rounded-3xl border border-stone-200/90 bg-white overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-square overflow-hidden bg-stone-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo}
                      alt={prod.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-white text-[11px] font-mono px-2.5 py-1 rounded-full">
                      Tejido en Trapillo
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <h3 className="font-display font-bold text-base text-stone-950">
                          {prod.title}
                        </h3>
                        <span className="font-mono font-bold text-sm text-emerald-800 shrink-0">
                          {formatCOP(prod.priceCents)}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                        {prod.description || 'Tejido artesanal en trapillo con base de madera y acabados limpios.'}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-stone-100">
                      <Button
                        asChild
                        size="sm"
                        className="w-full bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-semibold min-h-[40px] gap-1.5"
                      >
                        <a href={prodWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Pedir por WhatsApp</span>
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CUSTOM MEASUREMENTS STUDIO */}
      <section className="py-16 sm:py-20 bg-stone-900 text-stone-100">
        <div className="container max-w-4xl px-4 sm:px-6 text-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center mx-auto mb-4">
            <Layers className="h-6 w-6" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            ¿Necesitas una canastilla con medidas exactas?
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-stone-300 max-w-xl mx-auto leading-relaxed">
            Mide tu estantería o cajón y escríbenos las dimensiones. Tejemos tu cesto a medida en la gama de colores que mejor combine con tu decoración (crudo, terracota, verde salvia, mostaza o gris carbón).
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-full min-h-[44px] px-6 text-xs font-bold gap-2"
            >
              <a
                href={
                  whatsappLinkFor(meta, {
                    customMessage: '¡Hola Gaia Descubre! Quiero cotizar una canastilla tejida en trapillo con medidas personalizadas.',
                  }) || '#'
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Cotizar medidas a medida</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-stone-700 bg-stone-800 text-stone-200 hover:bg-stone-700 rounded-full min-h-[44px] px-6 text-xs"
            >
              <Link href={`${basePath}/contacto`}>Canales de atención</Link>
            </Button>
          </div>
        </div>
      </section>
    </TenantShell>
  );
}
