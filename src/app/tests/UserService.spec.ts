import { afterEach, expect, test, vi } from "vitest";
import { connectWallet } from "@/app/services/UserService/UserService";

const kit = vi.hoisted(() => ({ init: vi.fn(), authModal: vi.fn() }));
const wc = vi.hoisted(() => ({
  WalletConnectModule: vi.fn(),
  WalletConnectTargetChain: { PUBLIC: "stellar:pubnet", TESTNET: "stellar:testnet" },
}));

vi.mock("@creit.tech/stellar-wallets-kit", () => ({ StellarWalletsKit: kit }));
vi.mock("@creit.tech/stellar-wallets-kit/modules/utils", () => ({
  defaultModules: () => [],
}));
vi.mock("@creit.tech/stellar-wallets-kit/modules/wallet-connect", () => wc);

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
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

// LOBSTR's phone app is only reachable over WalletConnect, which needs a project id
test("adds WalletConnect for the app's network when a project id is set", async () => {
  vi.stubEnv("NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID", "test-project");
  vi.resetModules(); // the id and the kit init are read once per module load
  const fresh = await import("@/app/services/UserService/UserService");
  kit.authModal.mockRejectedValue({ code: -1, message: "The user closed the modal." });

  await fresh.connectWallet(vi.fn(), vi.fn());

  expect(wc.WalletConnectModule).toHaveBeenCalledWith(
    expect.objectContaining({ projectId: "test-project", allowedChains: ["stellar:pubnet"] }),
  );
});
