import { afterEach, expect, test, vi } from "vitest";
import { connectWallet } from "@/app/services/UserService/UserService";

const kit = vi.hoisted(() => ({ init: vi.fn(), authModal: vi.fn() }));

vi.mock("@creit.tech/stellar-wallets-kit", () => ({ StellarWalletsKit: kit }));
vi.mock("@creit.tech/stellar-wallets-kit/modules/utils", () => ({
  defaultModules: () => [],
}));

afterEach(() => {
  vi.restoreAllMocks();
});

// The kit's parseError gives every string rejection code -1, the same code as closing the modal
test("logs a wallet error that shares the modal-close code (LOBSTR)", async () => {
  const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
  kit.authModal.mockRejectedValue({ code: -1, message: "User declined access" });
  const onClosed = vi.fn();

  await connectWallet(vi.fn(), onClosed);

  expect(consoleError).toHaveBeenCalled();
  expect(onClosed).toHaveBeenCalled();
});

test("stays quiet when the user closes the modal", async () => {
  const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
  kit.authModal.mockRejectedValue({ code: -1, message: "The user closed the modal." });

  await connectWallet(vi.fn(), vi.fn());

  expect(consoleError).not.toHaveBeenCalled();
});
