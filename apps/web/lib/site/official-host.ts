/**
 * El dominio oficial del sitio. Solo ahí se indexa y solo ahí se mide.
 *
 * Mientras el rediseño no esté publicado, el mismo código se sirve desde
 * `testing.studionomade.cl` (preview) y desde `studionomade-web.vercel.app`
 * (Production de Vercel), y `studionomade.cl` sigue mostrando el aviso de sitio en
 * desarrollo desde SiteGround. Ninguna de esas copias debe:
 *
 * - aparecer en Google: competiría con el dominio real el día del lanzamiento;
 * - medir: no hay campañas apuntando allí, así que solo mediría al equipo y
 *   ensuciaría las audiencias de remarketing y las conversiones de Google Ads.
 *
 * Por eso la decisión depende del **dominio de la petición** y no de
 * `VERCEL_ENV`: la Production de Vercel también vive en `vercel.app`. El día que
 * `studionomade.cl` apunte a Vercel, indexación y medición se activan solas.
 */
export const OFFICIAL_HOSTS = ["studionomade.cl", "www.studionomade.cl"] as const;

/** Mismo criterio para `has`/`missing` de `next.config.ts`, que compara con regex. */
export const OFFICIAL_HOST_PATTERN = "(www\\.)?studionomade\\.cl";

export function isOfficialHost(hostname: string | undefined | null): boolean {
  if (!hostname) return false;
  const host = hostname.trim().toLowerCase().replace(/\.$/, "");
  return (OFFICIAL_HOSTS as readonly string[]).includes(host);
}
