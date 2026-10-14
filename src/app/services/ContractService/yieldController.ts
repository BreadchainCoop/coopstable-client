import { DEFAULT_NETWORK, Network, NetworkConfig, getNetworkConfig } from '@/app/config';
import { getYieldControllerClient } from '@/app/contracts';
import { rpc } from '@/packages/lending_yield_controller/src/index'; 
import { IYieldControllerService, SupportedProtocols } from './types';
import { SignTransaction } from '@stellar/stellar-sdk/contract';
import { toBigInt } from '@/app/utils/tokenFormatting';

/**
 * A warm mint or burn simulates at ~0.015 XLM. When the protocol's contracts have expired, the network folds
 * their restore (~60 XLM, 120 days of rent for everyone) into the member's fee. Refuse to prompt the wallet
 * above this and let the claimer's keep-alive job warm the contracts instead.
 */
const COLD_FEE_STROOPS = 5_000_000;
export const COLD_PROTOCOL_MESSAGE = 'The protocol is warming up, please try again in a few minutes.';

function assertWarm(simulation: rpc.Api.SimulateTransactionSuccessResponse) {
  if (Number(simulation.minResourceFee) > COLD_FEE_STROOPS) {
    throw new Error(COLD_PROTOCOL_MESSAGE);
  }
}

export class YieldControllerService implements IYieldControllerService {
    private readonly network: Network;
    private readonly config: NetworkConfig;
    private readonly walletAddress?: string;
    private readonly signTransaction?: SignTransaction;

    constructor(
      network?: Network,
      walletAddress?: string,
      signTransaction?: SignTransaction,
    ) {
      this.network = network ?? DEFAULT_NETWORK;
      this.config = getNetworkConfig(this.network);
      this.walletAddress = walletAddress;
      this.signTransaction = signTransaction;
      this.mintCUSD = this.mintCUSD.bind(this);
      this.burnCUSD = this.burnCUSD.bind(this);
      this.getYield = this.getYield.bind(this);
      this.getTotalAPY = this.getTotalAPY.bind(this);
    }
    
    async mintCUSD(amount: number): Promise<string | undefined> {
      if (!this.walletAddress || !this.signTransaction) {
        throw new Error('Wallet connection required for mint operation');
      }
      const yieldController = getYieldControllerClient(this.network, this.walletAddress);
      const depositOp = await yieldController.deposit_collateral({
        protocol: SupportedProtocols.BlendProtocol,
        user: this.walletAddress,
        asset: this.config.usdc.contractId,
        amount: toBigInt(amount),
      }, {
        simulate: true
      });
      
      const simulation = depositOp.simulation;
      if (!simulation) return undefined;
      if (rpc.Api.isSimulationError(simulation)) {
        throw new Error(simulation.error);
      }
      assertWarm(simulation);
      const response = await depositOp.signAndSend({ signTransaction: this.signTransaction });
      return response.sendTransactionResponse?.hash;
    }
  
    async burnCUSD(amount: number): Promise<string | undefined> { 
      if (!this.walletAddress || !this.signTransaction) {
        throw new Error('Wallet connection required for burn operation');
      }
      const yieldController = getYieldControllerClient(this.network, this.walletAddress);
      const withdrawOp = await yieldController.withdraw_collateral({
        protocol: SupportedProtocols.BlendProtocol,
        user: this.walletAddress,
        asset: this.config.usdc.contractId,
        amount: toBigInt(amount),
      }, {
        simulate: true
      });
      
      const simulation = withdrawOp.simulation;
      if (!simulation) return undefined;
      if (rpc.Api.isSimulationError(simulation)) {
        throw new Error(simulation.error);
      }
      assertWarm(simulation);
      const response = await withdrawOp.signAndSend({ signTransaction: this.signTransaction });
      return response.sendTransactionResponse?.hash;
    }

    async getYield(): Promise<string | undefined> {      
        const yieldController = getYieldControllerClient(this.network);
        const lendingYield = await yieldController.get_yield({
          protocol: SupportedProtocols.BlendProtocol,
          asset: this.config.usdc.contractId,
        });
        const result = lendingYield.result.valueOf().toString();
        return result;
    }

    async getTotalAPY(): Promise<number | undefined> {
      const yieldController = getYieldControllerClient(this.network);
      const apy = await yieldController.get_apy({
        protocol: SupportedProtocols.BlendProtocol,
        asset: this.config.usdc.contractId,
      });
      return (apy.result.valueOf() / 10000) * 100; 
    }
}
