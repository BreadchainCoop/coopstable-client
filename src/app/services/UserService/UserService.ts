import {
  allowAllModules,
  FREIGHTER_ID,
  ISupportedWallet,
  ModuleInterface,
  StellarWalletsKit,
  WalletNetwork,
} from "@creit.tech/stellar-wallets-kit";
import { NetworkString, WalletConnectionData } from "./types";
import { stickyAvailability } from "./availability";
import { DEFAULT_NETWORK, SUPPORTED_NETWORKS } from "@/app/config";
const WALLET_CONNECTION_KEY = "coop-stable-wallet-connection";
const AVAILABILITY_WAIT_MS = 2500;
const RESTORE_TIMEOUT_MS = 5000;

let kit: StellarWalletsKit | null = null;
let modules: ModuleInterface[] = [];

function getKit(): StellarWalletsKit {
  if (!kit) {
    modules = allowAllModules().map(stickyAvailability);
    kit = new StellarWalletsKit({
      network: DEFAULT_NETWORK === SUPPORTED_NETWORKS.TESTNET ? WalletNetwork.TESTNET : WalletNetwork.PUBLIC,
      selectedWalletId: FREIGHTER_ID,
      modules,
    });
  }
  return kit;
}

/** Let every probe settle before the modal's own 500 ms race reads the cached answers. */
function settleAvailability() {
  const timer = new Promise((resolve) => setTimeout(resolve, AVAILABILITY_WAIT_MS));
  return Promise.race([timer, Promise.all(modules.map((mod) => mod.isAvailable()))]);
}

function isConnectionValid(data: WalletConnectionData): boolean {
  const EXPIRY_TIME = 24 * 60 * 60 * 1000;
  return Date.now() - data.timestamp < EXPIRY_TIME;
}

function saveConnectionInfo(walletId: string) {
  try {
    const data: WalletConnectionData = {
      walletId,
      timestamp: Date.now(),
    };
    sessionStorage.setItem(WALLET_CONNECTION_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Failed to save connection info:", error);
  }
}

function clearConnectionInfo() {
  try {
    sessionStorage.removeItem(WALLET_CONNECTION_KEY);
  } catch (error) {
    console.error("Failed to clear connection info:", error);
  }
}

function getSavedConnectionInfo(): WalletConnectionData | null {
  try {
    const saved = sessionStorage.getItem(WALLET_CONNECTION_KEY);
    if (!saved) return null;
    
    const data = JSON.parse(saved) as WalletConnectionData;
    if (!isConnectionValid(data)) {
      sessionStorage.removeItem(WALLET_CONNECTION_KEY);
      return null;
    }
    
    return data;
  } catch (error) {
    console.error("Failed to get connection info:", error);
    return null;
  }
}

export async function restoreConnection(
  onConnected: (account: string, network: NetworkString) => void,
  onError?: (error: Error) => void
): Promise<boolean> {
  try {
    const savedInfo = getSavedConnectionInfo();
    if (!savedInfo) return false;

    getKit().setWallet(savedInfo.walletId);

    // Silent restore: requestAccess would open the wallet's popup and park the page on "loading" until answered.
    const read = async () => ({
      address: (await getKit().getAddress({ skipRequestAccess: true })).address,
      network: (await getKit().getNetwork()).network,
    });
    const timeout = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Wallet did not respond")), RESTORE_TIMEOUT_MS),
    );
    const { address, network } = await Promise.race([read(), timeout]);

    if (network !== "TESTNET" && network !== "PUBLIC") {
      throw new Error("Invalid network string");
    }

    onConnected(address, network);
    return true;
  } catch (error) {
    clearConnectionInfo();
    onError?.(error as Error);
    return false;
  }
}

export async function connectWallet(
  onConnected: (account: string, network: NetworkString) => void,
  onClosed?: () => void,
) {
  getKit();
  await settleAvailability();
  await getKit().openModal({
    onWalletSelected: async (option: ISupportedWallet) => {
      getKit().setWallet(option.id);
      const account = (await getKit().getAddress()).address;
      const network = (await getKit().getNetwork()).network;
      if (network !== "TESTNET" && network !== "PUBLIC")
        throw new Error("invalid network string");

      saveConnectionInfo(option.id);

      onConnected(account, network);
    },
    onClosed: () => onClosed?.(),
  });
}

export async function disconnectWallet() {
  await getKit().disconnect();
  clearConnectionInfo();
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
  return getKit().signTransaction(xdr, opts);
}

export const userService = {
  connectWallet,
  disconnectWallet,
  signTransaction,
  restoreConnection,
};