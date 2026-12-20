import { existsSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { ABOUT } from "./about";
import { STUDIO_AREAS } from "./area-meta";
import { TEAM, teamSocial } from "./team";

const publicFile = (src: string) => resolve(__dirname, "../public", src.replace(/^\//, ""));

describe("contenido de /nosotros", () => {
  it("usa imágenes que existen en public/", () => {
    for (const image of [ABOUT.hero.image, ...ABOUT.foundation.images]) {
      expect(existsSync(publicFile(image.src)), image.src).toBe(true);
      expect(image.alt.length).toBeGreaterThan(10);
    }
  });

  it("lista una hora por país (Santiago, Madrid, Lisboa) con zonas válidas", () => {
    expect(ABOUT.locations.items.map((location) => location.city)).toEqual([
      "Santiago",
      "Madrid",
      "Lisboa"
    ]);
    for (const { timeZone } of ABOUT.locations.items) {
      expect(() => new Intl.DateTimeFormat("es-CL", { timeZone })).not.toThrow();
    }
  });

  it("describe las cuatro áreas y numera cuatro pasos de método", () => {
    for (const area of STUDIO_AREAS) expect(ABOUT.areas.descriptions[area.slug]).toBeTruthy();
    expect(ABOUT.method.steps.map((step) => step.title)).toEqual([
      "Descubrir",
      "Estrategia",
      "Diseño y desarrollo",
      "Implementación y acompañamiento"
    ]);
  });
});

describe("equipo centralizado", () => {
  it("el equipo principal son 5 personas, cada una una vez", () => {
    expect(new Set(TEAM.map((member) => member.id)).size).toBe(TEAM.length);
    expect(TEAM.map((member) => member.name)).toEqual([
      "Anna Sanhueza",
      "Sebastián Robles",
      "Catalina Torres",
      "Javiera Díaz",
      "Carlos Bahamonde"
    ]);
  });

  it("cada persona tiene Instagram y LinkedIn (o, en maqueta, los del Studio)", () => {
    for (const member of TEAM) {
      const social = teamSocial(member);
      expect(social.instagram).toMatch(/^https:\/\/www\.instagram\.com\//);
      expect(social.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\//);
    }
  });
});
