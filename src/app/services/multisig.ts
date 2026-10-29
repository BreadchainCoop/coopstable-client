import { Horizon, rpc, Transaction } from "@stellar/stellar-sdk";

// ponytail: the transaction's timebound caps how long co-signers have; raise it if Vault approvals take longer.
export const COSIGN_TIMEOUT = 60 * 60;
const POLL_MS = 5000;
export const NEEDS_WALLETCONNECT_MESSAGE =
  "This account needs co-signers. Connect LOBSTR through WalletConnect to approve it with LOBSTR Vault.";

/** Invoke-host-function and change-trust are medium-threshold ops, e.g. a LOBSTR Vault 2-of-2 is weight 10 against 20. */
export function needsCosigners(
  account: Pick<Horizon.AccountResponse, "signers" | "thresholds">,
  address: string,
): boolean {
  const weight = account.signers.find((signer) => signer.key === address)?.weight ?? 0;
  return weight < account.thresholds.med_threshold;
}

export async function loadNeedsCosigners(horizonUrl: string, address: string): Promise<boolean> {
  return needsCosigners(await new Horizon.Server(horizonUrl).loadAccount(address), address);
}

/**
 * One signature from a multisig account is rejected, so the wallet has to collect the rest and submit
 * (it answers "pending" while co-signers approve). Waits until the transaction lands and returns its hash.
 */
export async function submitViaWallet(tx: Transaction, rpcUrl: string): Promise<string> {
  try {
    // Loaded on use: the wallet kit only runs in the browser, and the UI tests inject a fake user service instead
    const { signAndSubmitTransaction } = await import("./UserService/UserService");
    await signAndSubmitTransaction(tx.toXDR());
  } catch (error) {
    // The kit throws code -3 when the selected wallet can't sign-and-submit (browser extensions)
    if ((error as { code?: number })?.code === -3) throw new Error(NEEDS_WALLETCONNECT_MESSAGE);
    throw error;
  }
  // Signatures don't change the hash
  const hash = Array.from(tx.hash(), (byte) => byte.toString(16).padStart(2, "0")).join("");
  const maxTime = Number(tx.timeBounds?.maxTime);
  const server = new rpc.Server(rpcUrl);
  for (;;) {
    const res = await server.getTransaction(hash);
    if (res.status === rpc.Api.GetTransactionStatus.SUCCESS) return hash;
    if (res.status === rpc.Api.GetTransactionStatus.FAILED) throw new Error("Transaction failed");
    // A little slack for the last ledger to close and be indexed
    if (Date.now() / 1000 > maxTime + 30) {
      throw new Error("Co-signers didn't approve before the transaction expired.");
    }
    await new Promise((resolve) => setTimeout(resolve, POLL_MS));
  }
}
