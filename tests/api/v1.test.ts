import { describe, it, expect } from "vitest";
import { setup, $fetch } from "@nuxt/test-utils";

await setup({
  server: true,
});

// forbidden top level content_types endpoint
describe("GET /api/v1/content_types", () => {
  it("returns a 403 status", async () => {
    await expect(() => $fetch("/api/v1/content_types")).rejects.toMatchObject({
      status: 403,
    });
  });
});

// forbidden top level assets endpoint
describe("GET /api/v1/assets", () => {
  it("returns a 403 status", async () => {
    await expect(() => $fetch("/api/v1/assets")).rejects.toMatchObject({
      status: 403,
    });
  });
});

// hillsgovhub_wrapper entries
describe("GET /api/v1/content_types/hillsgovhub_wrapper/entries", () => {
  it("returns hillsgovhub_wrapper entries", async () => {
    const res = await $fetch<{ entries: any[] } | null>(
      "/api/v1/content_types/hillsgovhub_wrapper/entries"
    );

    expect(Array.isArray(res?.entries)).toBe(true);
  });
});

// communications_staff entries
describe("GET /api/v1/content_types/communications_staff/entries", () => {
  it("returns communications_staff entries", async () => {
    const res = await $fetch<{ entries: any[] } | null>(
      "/api/v1/content_types/communications_staff/entries"
    );

    expect(Array.isArray(res?.entries)).toBe(true);
  });
});
