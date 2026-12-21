import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AREA_BY_SLUG } from "../../content/area-meta";
import { publicProjects } from "../../content/projects";
import { ProjectIndex } from "./project-index";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />
}));

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {}
  }));
});

describe("ProjectIndex", () => {
  it("lista cada caso con una imagen, sus áreas, nombre, bajada y texto corto", () => {
    render(<ProjectIndex projects={publicProjects} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Proyectos");
    // Solo las tarjetas de caso (las etiquetas de área también son ítems de lista).
    const items = screen
      .getAllByRole("listitem")
      .filter((item) => item.querySelector(":scope > a[href^='/proyectos/']"));
    expect(items).toHaveLength(publicProjects.length);

    publicProjects.forEach((project, index) => {
      const item = items[index];
      const link = within(item).getByRole("link");
      expect(link).toHaveAttribute("href", `/proyectos/${project.slug}`);
      expect(item.querySelectorAll("img")).toHaveLength(1);
      expect(item.querySelector("img")).toHaveAttribute("src", project.cover.src);
      expect(within(item).getByRole("heading", { level: 2 })).toHaveTextContent(
        project.displayName
      );
      expect(within(item).getByText(project.tagline)).toBeInTheDocument();
      expect(within(item).getByText(project.excerpt)).toBeInTheDocument();
      // Etiqueta de color con el nombre completo del área, no la sigla (A3.2).
      expect(within(item).getByRole("list", { name: "Áreas" })).toHaveTextContent(
        AREA_BY_SLUG[project.area].name
      );
    });
  });

  it("explica los colores y ofrece ver más proyectos según el área", () => {
    render(<ProjectIndex projects={publicProjects} />);
    expect(screen.getByText("Cada color es un área del Studio:")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Branding en Behance/ })).toHaveAttribute(
      "href",
      expect.stringContaining("behance.net")
    );
    expect(screen.getByRole("link", { name: /Audiovisual en Vimeo/ })).toHaveAttribute(
      "href",
      expect.stringContaining("vimeo.com")
    );
    expect(screen.getByRole("link", { name: /conversemos/ })).toHaveAttribute("href", "/contacto");
  });

  it("Kumelen lleva las etiquetas de Branding y Web Design", () => {
    const { container } = render(<ProjectIndex projects={publicProjects} />);
    const card = container.querySelector('a[href="/proyectos/kumelen"]')!;
    expect(card).toHaveTextContent("Branding & Design");
    expect(card).toHaveTextContent("Web Design");
  });

  it("muestra la bajada con el formato «Nombre - servicio»", () => {
    render(<ProjectIndex projects={publicProjects} />);
    expect(screen.getByText("Nexa - Desarrollo de marca")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Cinnalove" })).toBeInTheDocument();
  });
});
