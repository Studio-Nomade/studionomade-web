import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ usePathname: () => "/areas/branding" }));
vi.mock("../../app/actions", () => ({ submitContactLead: vi.fn(async () => null) }));

import { areas } from "../../content/areas";
import { AreaPage } from "./area-page";

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({ ok: false, json: async () => null }))
  );
});

describe("AreaPage", () => {
  it("Branding: secciones en orden, carrusel de mockups y sin equipo", () => {
    const { container } = render(<AreaPage area={areas.branding} />);
    expect(screen.getByRole("heading", { level: 1, name: "Branding" })).toBeTruthy();
    // Revisión de Ana: banner del color del área, servicios en español, firma con
    // el logotipo y «Ver más proyectos» a Behance.
    expect(screen.getByRole("list", { name: "Servicios" })).toHaveTextContent("Identidad");
    expect(container.querySelector("figure [data-logo='lockup']")).toHaveAttribute(
      "aria-label",
      "Studio Nomade"
    );
    expect(screen.getByRole("link", { name: "Ver más proyectos en Behance" })).toHaveAttribute(
      "href",
      expect.stringContaining("behance.net")
    );
    const h2 = [...container.querySelectorAll("main h2")].map((node) => node.textContent);
    expect(h2).toEqual([
      "¿Qué hacemos?",
      "Metodología",
      "¿Qué entregamos?",
      "¿Tienes algún proyecto en mente?",
      "Contáctanos"
    ]);
    const rail = screen.getByRole("region", { name: "Mockups de marcas" });
    expect(within(rail).getAllByRole("group")).toHaveLength(3);
    // El equipo vive solo en /nosotros.
    expect(screen.queryByText("Fa Casol")).toBeNull();
    expect(container.querySelector("#equipo")).toBeNull();
    expect(screen.getByRole("link", { name: /Contáctanos/ })?.getAttribute("href")).toBe(
      "#contacto"
    );
    expect(container.querySelector("#contacto form")).toBeTruthy();
  });

  it("Architecture: imagen sobre banda, pills, +50 y sin equipo", () => {
    const { container } = render(<AreaPage area={areas.architecture} />);
    expect(screen.queryByRole("region", { name: "Mockups de marcas" })).toBeNull();
    expect(container.querySelector("[data-media='banded']")).toBeTruthy();
    expect(screen.getByText("Montaje en terreno")).toBeTruthy();
    expect(container.querySelector("[data-motion='counter']")?.getAttribute("data-to")).toBe("50");
    expect(container.querySelector("#equipo")).toBeNull();
    expect(screen.queryByText("Nicolás Rebolledo")).toBeNull();
    // «¿Qué entregamos?» en español (A0.8).
    expect(screen.getByRole("heading", { level: 3, name: "Entregables claros" })).toBeTruthy();
    expect(screen.queryByText(/Outputs/)).toBeNull();
  });

  it("Audiovisual: reel, Valores y Alcance lado a lado, BTS sin galería y sin equipo", () => {
    const { container } = render(<AreaPage area={areas.audiovisual} />);
    expect(screen.getByRole("heading", { level: 1, name: "Audiovisual" })).toBeTruthy();
    expect(container.querySelector("[data-media='reel']")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Ver el reel en Vimeo" })).toHaveAttribute(
      "href",
      expect.stringContaining("vimeo.com")
    );
    expect(container.querySelector("[data-layout='side-by-side']")).toBeTruthy();
    expect(screen.queryByRole("region", { name: "Galería de proyectos" })).toBeNull();
    expect(screen.getByRole("heading", { level: 2, name: "Detrás de escena" })).toBeTruthy();
    expect(container.querySelector("[data-motion='counter']")).toBeNull();
    expect(screen.getByText("Cobertura de ferias, festivales y activaciones")).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Conoce al equipo principal" })).toBeNull();
    expect(container.querySelector("#contacto form")).toBeTruthy();
  });

  it("Web Design: espacio para la animación, sin carrusel ni mockups, y CTA de contacto", () => {
    const { container } = render(<AreaPage area={areas["web-design"]} />);
    expect(screen.getByRole("heading", { level: 1, name: "Web Design" })).toBeTruthy();
    expect(screen.queryByRole("region", { name: "Sitios en teléfono" })).toBeNull();
    expect(container.querySelector("[data-media='slot']")).toBeTruthy();
    expect(container.querySelectorAll("[data-fit='contain']")).toHaveLength(0);
    expect(
      screen.getByRole("link", { name: "¿Quieres ver más proyectos? Conversemos" })
    ).toHaveAttribute("href", "#contacto");
    expect(screen.getByText("Lanzamiento y soporte")).toBeTruthy();
    expect(screen.getByText("Plataformas y herramientas a medida")).toBeTruthy();
  });
});
