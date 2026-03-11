import { describe, it, expect } from "vitest";
import { setup, $fetch } from "@nuxt/test-utils";

await setup({
  server: true,
});

describe("GET /api/v1/content-types/hillsgovhub_wrapper", () => {
  it("returns hillsgovhub_wrapper entries", async () => {
    const res = await $fetch<{ entries: any[] } | null>(
      "/api/v1/content-types/hillsgovhub_wrapper"
    );

    expect(Array.isArray(res?.entries)).toBe(true);
  });
});
