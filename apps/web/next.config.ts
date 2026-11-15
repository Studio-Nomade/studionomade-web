import type { NextConfig } from "next";
import { buildStaticContentSecurityPolicy, SECURITY_HEADERS } from "@studionomade/config/security";

import { OFFICIAL_HOST_PATTERN } from "./lib/site/official-host";

const isProduction = process.env.VERCEL_ENV === "production";

/**
 * El CSP del sitio público se sirve desde aquí y no desde un middleware.
 *
 * El middleware solo tenía sentido para generar un nonce por petición, y un
 * nonce es incompatible con el prerender: el HTML se genera en build, sale sin
 * nonce, y la cabecera llega con uno distinto en cada respuesta. Sin nonce no
 * hay nada que variar por petición, así que la cabecera es estática y va con el
 * resto — una invocación de edge menos en cada visita.
 *
 * `NEXT_PUBLIC_SUPABASE_URL` se resuelve en build, que es cuando se necesita.
 */
const supabaseOrigin = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin
  : undefined;

/**
 * El CSP solo abre los orígenes de Meta si hay un ID de píxel válido; sin él el
 * píxel no se carga y la política queda como antes. Misma validación que
 * `normalizeMetaPixelId` (lib/analytics/meta-pixel.ts).
 */
const metaPixelEnabled = /^\d{5,20}$/.test(process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "");

/** Igual criterio para Google Ads (`normalizeGoogleAdsId`, lib/analytics/google-ads.ts). */
const googleAdsEnabled = /^AW-\d{6,15}$/i.test(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() ?? "");

/**
 * `optimizePackageImports` ahorra ~4 kB de JS compartido reescribiendo el barrel
 * de @studionomade/ui a imports directos, pero su caché de desarrollo se queda
 * obsoleta cada vez que ese barrel cambia y la página revienta con
 * "Element type is invalid". Se mantiene en build y se desactiva en `next dev`.
 */
const isDevelopment = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  experimental: isDevelopment ? {} : { optimizePackageImports: ["@studionomade/ui"] },
  transpilePackages: [
    "@studionomade/analytics",
    "@studionomade/design-system",
    "@studionomade/ui",
    "@studionomade/types",
    "@studionomade/validation"
  ],
  async headers() {
    const headers = [
      ...SECURITY_HEADERS,
      {
        key: "Content-Security-Policy",
        value: buildStaticContentSecurityPolicy(supabaseOrigin, {
          metaPixel: metaPixelEnabled,
          googleAds: googleAdsEnabled,
          allowDevEval: isDevelopment
        })
      }
    ];
    const noindex = { key: "X-Robots-Tag", value: "noindex, nofollow" };
    return [
      {
        source: "/:path*",
        headers: isProduction ? headers : [...headers, noindex]
      },
      /**
       * Production de Vercel también se sirve en `studionomade-web.vercel.app`, y
       * ahí `VERCEL_ENV` es "production": sin esta regla, esa copia le dice a Google
       * que la indexe. Fuera del dominio oficial va siempre `noindex`.
       *
       * Es una cabecera y no `robots.txt`: si se bloqueara el rastreo, Google no
       * llegaría a leer el `noindex` y podría indexar la URL igual. La meta
       * `robots` del HTML sigue diciendo `index` en Production; ante señales
       * contradictorias Google aplica la más restrictiva.
       */
      {
        source: "/:path*",
        missing: [{ type: "host", value: OFFICIAL_HOST_PATTERN }],
        headers: [noindex]
      }
    ];
  }
};

export default nextConfig;
