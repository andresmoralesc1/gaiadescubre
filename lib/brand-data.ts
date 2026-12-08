import type { TenantMeta } from "@/components/tenant-layout";
import type { ProductItem } from "@/components/client-interactions";

export const BRAND_META: TenantMeta = {
  "title": "Gaia Descubre Tus Sentidos",
  "description": "Trapillo de alta resistencia con herrajes dorados y tejido Miyuki japonés",
  "avatarUrl": "/media/vendors/gaia/avatar.webp",
  "whatsappPhone": "+573016502855",
  "email": "gaiadescubre@gatocolectivo.com",
  "ciudad": "San Antonio & Mirador, Cali",
  "subdomain": "gaiadescubre",
  "customDomain": "gaiadescubre.local",
  "briefAnswers": {
    "instagram": "@gaiadescubre"
  }
};

export const BRAND_PRODUCTS: ProductItem[] = [
  {
    "id": "gaiadescubre-1",
    "title": "Juego de Collar y Aretes en Mostacilla Miyuki",
    "priceCents": 11000000,
    "slug": "juego-de-collar-y-aretes-en-mostacilla-miyuki",
    "description": "Juego de Collar y Aretes en Mostacilla Miyuki — $110.000 COP",
    "category": "Bolsos en Trapillo & Delica Miyuki",
    "photos": [
      {
        "url": "/media/vendors/gaia/bisuteria-miyuki.webp"
      }
    ]
  },
  {
    "id": "gaiadescubre-2",
    "title": "Bolso Estructurado en Trapillo con Herrajes de Lujo",
    "priceCents": 9500000,
    "slug": "bolso-estructurado-en-trapillo-con-herrajes-de-lujo",
    "description": "Bolso Estructurado en Trapillo con Herrajes de Lujo — $95.000 COP",
    "category": "Bolsos en Trapillo & Delica Miyuki",
    "photos": [
      {
        "url": "/media/vendors/gaia/bolso-trapillo.webp"
      }
    ]
  },
  {
    "id": "gaiadescubre-3",
    "title": "Canastilla Multiusos en Trapillo con Base de Madera",
    "priceCents": 1500000,
    "slug": "canastilla-multiusos-en-trapillo-con-base-de-madera",
    "description": "Canastilla Multiusos en Trapillo con Base de Madera — $15.000 COP",
    "category": "Bolsos en Trapillo & Delica Miyuki",
    "photos": [
      {
        "url": "/media/vendors/gaia/canastilla-trapillo.webp"
      }
    ]
  }
];
