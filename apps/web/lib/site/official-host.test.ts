import { describe, expect, it } from "vitest";

import { isOfficialHost, OFFICIAL_HOST_PATTERN, OFFICIAL_HOSTS } from "./official-host";

describe("isOfficialHost", () => {
  it("acepta el dominio oficial con y sin www", () => {
    expect(isOfficialHost("studionomade.cl")).toBe(true);
    expect(isOfficialHost("www.studionomade.cl")).toBe(true);
    expect(isOfficialHost("WWW.StudioNomade.CL.")).toBe(true);
  });

  it("rechaza las copias de trabajo y cualquier otro dominio", () => {
    for (const host of [
      "testing.studionomade.cl",
      "studionomade-web.vercel.app",
      "studionomade-abc123-studio-nomade.vercel.app",
      "localhost",
      "studionomade.cl.evil.com",
      "noma.studionomade.cl",
      "",
      undefined
    ]) {
      expect(isOfficialHost(host), String(host)).toBe(false);
    }
  });

  it("el patrón de next.config.ts coincide exactamente con la lista", () => {
    const anchored = new RegExp(`^${OFFICIAL_HOST_PATTERN}$`);
    for (const host of OFFICIAL_HOSTS) expect(anchored.test(host)).toBe(true);
    expect(anchored.test("testing.studionomade.cl")).toBe(false);
    expect(anchored.test("studionomade-web.vercel.app")).toBe(false);
  });
});
