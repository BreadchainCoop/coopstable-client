import { describe, expect, it, vi } from "vitest";
import type { ModuleInterface } from "@creit.tech/stellar-wallets-kit";
import { stickyAvailability } from "./availability";

const moduleWith = (isAvailable: () => Promise<boolean>) =>
  stickyAvailability({ isAvailable } as unknown as ModuleInterface);

describe("stickyAvailability", () => {
  it("probes a slow wallet once and answers instantly after", async () => {
    const probe = vi.fn(() => new Promise<boolean>((r) => setTimeout(() => r(true), 800)));
    const mod = moduleWith(probe);
    await Promise.all([mod.isAvailable(), mod.isAvailable()]);
    const kitRace = new Promise((r) => setTimeout(() => r(false), 500));
    expect(await Promise.race([kitRace, mod.isAvailable()])).toBe(true);
    expect(probe).toHaveBeenCalledTimes(1);
  });

  it("re-probes after a no", async () => {
    const probe = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
    const mod = moduleWith(probe);
    expect(await mod.isAvailable()).toBe(false);
    expect(await mod.isAvailable()).toBe(true);
    expect(probe).toHaveBeenCalledTimes(2);
  });
});
