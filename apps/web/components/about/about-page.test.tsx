import { render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { STUDIO_AREAS } from "../../content/area-meta";
import { AboutPage } from "./about-page";

vi.mock("next/navigation", () => ({ usePathname: () => "/nosotros" }));

it("presenta las áreas con su nombre completo, sin siglas (A3.2)", () => {
  render(<AboutPage />);
  for (const area of STUDIO_AREAS) {
    const card = screen
      .getAllByRole("link")
      .find((link) => link.getAttribute("href") === area.href && link.closest("main li"));
    expect(card).toBeDefined();
    expect(within(card!).getByText(area.name)).toBeInTheDocument();
    expect(within(card!).queryByText(area.code)).not.toBeInTheDocument();
  }
});
