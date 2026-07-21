import { describe, expect, it } from "vitest";
import { GET } from "@/app/healthz/route";

// Smoke test: the liveness probe answers 200 OK without any dependency.
describe("GET /healthz", () => {
  it("responds 200 OK", async () => {
    const res = GET();
    expect(res.status).toBe(200);
    expect(await res.text()).toBe("OK");
  });
});
