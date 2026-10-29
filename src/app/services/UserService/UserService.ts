import { Networks, StellarWalletsKit } from "@creit.tech/stellar-wallets-kit";
import { defaultModules } from "@creit.tech/stellar-wallets-kit/modules/utils";
import {
  WalletConnectModule,
  WalletConnectTargetChain,
} from "@creit.tech/stellar-wallets-kit/modules/wallet-connect";
import { NetworkString } from "./types";
import { DEFAULT_NETWORK, getNetworkConfig } from "@/app/config";

/** The app talks to one network; the wallet must sign for it, so the user is always on DEFAULT_NETWORK. */
const network: NetworkString = DEFAULT_NETWORK;
const wcProjectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID;

let initialized = false;

/** Browser-only: the kit reads its saved address and wallet from localStorage. */
function initKit() {
  if (initialized) return;
  initialized = true;
  StellarWalletsKit.init({
    modules: [
      ...defaultModules(),
      // The LOBSTR module is desktop-extension only; its phone app (and Freighter Mobile) connect over WalletConnect
      ...(wcProjectId
        ? [
            new WalletConnectModule({
              projectId: wcProjectId,
              metadata: {
                name: "CoopStable",
                description: "Crowdstaking for public goods funding on Stellar",
                url: location.origin,
                icons: [`${location.origin}/logo.png`],
              },
              // Without this the module only offers pubnet
              allowedChains: [
                network === "PUBLIC"
                  ? WalletConnectTargetChain.PUBLIC
                  : WalletConnectTargetChain.TESTNET,
              ],
            }),
          ]
        : []),
    ],
    network: getNetworkConfig(network).networkPassphrase as Networks,
  });
}

/** The kit keeps the connected address until disconnect, so this never prompts the wallet. */
export async function restoreConnection(
  onConnected: (account: string, network: NetworkString) => void,
): Promise<boolean> {
  initKit();
  try {
    const { address } = await StellarWalletsKit.getAddress();
    onConnected(address, network);
    return true;
  } catch {
    return false; // nothing connected yet
  }
}

export async function connectWallet(
  onConnected: (account: string, network: NetworkString) => void,
  onClosed?: () => void,
) {
  initKit();
  try {
    const { address } = await StellarWalletsKit.authModal();
    onConnected(address, network);
  } catch (error) {
    // Closing the modal rejects with this message; the kit also gives code -1 to any wallet error
    // without its own code (e.g. LOBSTR's "User declined access"), so the code alone can't tell them apart.
    if ((error as { message?: string })?.message !== "The user closed the modal.") {
      console.error("Wallet connection failed:", error);
    }
    onClosed?.();
  }
}

export async function disconnectWallet() {
  initKit();
  await StellarWalletsKit.disconnect();
}

async function signTransaction(
  xdr: string,
  opts?: {
    networkPassphrase?: string;
    address?: string;
    path?: string;
    submit?: boolean;
    submitUrl?: string;
  },
): Promise<{
  signedTxXdr: string;
  signerAddress?: string;
}> {
  initKit();
  return StellarWalletsKit.signTransaction(xdr, opts);
}

/** The wallet signs, collects any co-signatures (LOBSTR Vault) and submits. Only WalletConnect modules support it. */
export async function signAndSubmitTransaction(xdr: string) {
  initKit();
  return StellarWalletsKit.signAndSubmitTransaction(xdr);
}

export const userService = {
  connectWallet,
  disconnectWallet,
  signTransaction,
  restoreConnection,
};
