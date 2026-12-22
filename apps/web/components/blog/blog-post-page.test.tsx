import { render, screen, within } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";

import BlogPostPage from "../../app/blog/[slug]/page";
import type { BlogPost } from "../../content/blog";
import { getBlogPosts } from "../../lib/blog/source";

vi.mock("next/navigation", () => ({ usePathname: () => "/blog/nota", notFound: vi.fn() }));
vi.mock("../../lib/blog/source", () => ({ getBlogPosts: vi.fn(), getBlogPost: vi.fn() }));

const post = {
  slug: "nota",
  title: "Nota de prueba",
  excerpt: "",
  category: "Web Design",
  area: "web-design",
  tags: [],
  publishedAt: "2025-11-26T12:00:00-03:00",
  body: []
} as unknown as BlogPost;

const renderPost = async (overrides: Partial<BlogPost> = {}) => {
  vi.mocked(getBlogPosts).mockResolvedValue([{ ...post, ...overrides }]);
  render(await BlogPostPage({ params: Promise.resolve({ slug: "nota" }) }));
  return screen.getByRole("heading", { level: 1 }).closest<HTMLElement>("header")!;
};

beforeEach(() => vi.clearAllMocks());

it("muestra el nombre del área una sola vez, sin sigla (A3.2)", async () => {
  const header = await renderPost();
  expect(header.textContent?.match(/Web Design/g)).toHaveLength(1);
  expect(header).not.toHaveTextContent("WD");
  expect(within(header).getByText("Web Design").closest("a")).toHaveAttribute(
    "href",
    "/blog?categoria=Web%20Design"
  );
});

it("agrega la categoría cuando no coincide con el área", async () => {
  const header = await renderPost({ category: "Procesos" });
  expect(header).toHaveTextContent("Procesos");
  expect(header).toHaveTextContent("Web Design");
});
