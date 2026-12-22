import { render } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { STUDIO_AREAS } from "../../content/area-meta";
import { PublicHeader } from "./public-header";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

it("el menú muestra las áreas con su nombre completo, sin siglas (A3.2)", () => {
  const { container } = render(<PublicHeader />);
  for (const area of STUDIO_AREAS) {
    const link = container.querySelector(`a[href="${area.href}"]`);
    expect(link?.textContent).toBe(area.name);
  }
});
