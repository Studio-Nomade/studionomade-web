import { act, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SiteAnalytics } from "./site-analytics";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams()
}));

vi.mock("next/script", () => ({
  default: ({ id, src }: { id: string; src: string }) => <script data-testid={id} data-src={src} />
}));

type TestWindow = Window & { fbq?: unknown; gtag?: unknown; dataLayer?: unknown[] };

describe("SiteAnalytics fuera del dominio oficial", () => {
  /**
   * jsdom corre en `localhost`, que es justo una copia de trabajo: con modo
   * implícito, sin señales de privacidad y con IDs válidos, aquí se mediría todo.
   * No debe cargarse nada.
   */
  it("no carga ni el píxel ni la etiqueta de Google, ni emite eventos", async () => {
    expect(window.location.hostname).toBe("localhost");
    const { container } = render(
      <SiteAnalytics
        metaPixelId="123456"
        googleAdsId="AW-123456789"
        googleAdsLeadLabel="abcDEF123"
        consentMode="implicit"
      />
    );
    await act(async () => {});
    const target = window as TestWindow;
    expect(target.fbq).toBeUndefined();
    expect(target.gtag).toBeUndefined();
    expect(target.dataLayer ?? []).toEqual([]);
    expect(container.querySelector("script")).toBeNull();
  });
});
