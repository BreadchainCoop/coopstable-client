import { afterEach, expect, test, vi } from "vitest";
import { Account, Keypair, Networks, Operation, TransactionBuilder, rpc } from "@stellar/stellar-sdk";
import { NEEDS_WALLETCONNECT_MESSAGE, needsCosigners, submitViaWallet } from "@/app/services/multisig";

const wallet = vi.hoisted(() => ({ signAndSubmitTransaction: vi.fn() }));
vi.mock("@/app/services/UserService/UserService", () => wallet);

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

const me = Keypair.random().publicKey();
const tx = new TransactionBuilder(new Account(me, "1"), { fee: "100", networkPassphrase: Networks.TESTNET })
  .addOperation(Operation.bumpSequence({ bumpTo: "2" }))
  .setTimeout(60)
  .build();

test("a LOBSTR Vault 2-of-2 needs co-signers, a plain account doesn't", () => {
  const vault = Keypair.random().publicKey();
  expect(
    needsCosigners(
      {
        signers: [{ key: me, weight: 10, type: "ed25519_public_key" }, { key: vault, weight: 10, type: "ed25519_public_key" }],
        thresholds: { low_threshold: 20, med_threshold: 20, high_threshold: 20 },
      },
      me,
    ),
  ).toBe(true);
  expect(
    needsCosigners(
      {
        signers: [{ key: me, weight: 1, type: "ed25519_public_key" }],
        thresholds: { low_threshold: 0, med_threshold: 0, high_threshold: 0 },
      },
      me,
    ),
  ).toBe(false);
});

test("waits out a pending co-signature and returns the hash once it lands", async () => {
  vi.useFakeTimers();
  wallet.signAndSubmitTransaction.mockResolvedValue({ status: "pending" });
  const getTransaction = vi
    .spyOn(rpc.Server.prototype, "getTransaction")
    .mockResolvedValueOnce({ status: rpc.Api.GetTransactionStatus.NOT_FOUND } as rpc.Api.GetTransactionResponse)
    .mockResolvedValueOnce({ status: rpc.Api.GetTransactionStatus.SUCCESS } as rpc.Api.GetTransactionResponse);

  const result = submitViaWallet(tx, "https://soroban-testnet.stellar.org");
  await vi.waitFor(() => expect(getTransaction).toHaveBeenCalledTimes(1));
  await vi.advanceTimersByTimeAsync(5000);

  await expect(result).resolves.toBe(Buffer.from(tx.hash()).toString("hex"));
  expect(getTransaction).toHaveBeenCalledTimes(2);
});

test("a wallet that can't sign-and-submit asks for WalletConnect", async () => {
  wallet.signAndSubmitTransaction.mockRejectedValue({ code: -3, message: "not supported" });

  await expect(submitViaWallet(tx, "https://soroban-testnet.stellar.org")).rejects.toThrow(NEEDS_WALLETCONNECT_MESSAGE);
});
