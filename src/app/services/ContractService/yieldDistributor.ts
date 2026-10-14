import { DEFAULT_NETWORK, Network, NetworkConfig, getNetworkConfig } from '@/app/config';
import { getYieldDistributorClient } from '@/app/contracts'; 
import { IYieldDistributorService } from './types';

export class YieldDistributorService implements IYieldDistributorService {
    private readonly config: NetworkConfig;
    private readonly walletAddress: string | undefined;
    constructor(
      network?: Network,
      walletAddress?: string,
    ) {
      this.walletAddress = walletAddress;
      this.config = getNetworkConfig(network ?? DEFAULT_NETWORK);
      this.isDistributionAvailable = this.isDistributionAvailable.bind(this);
      this.getDistributionPeriod = this.getDistributionPeriod.bind(this);
      this.getNextDistributionTime = this.getNextDistributionTime.bind(this);
      this.getMembers = this.getMembers.bind(this);
      this.getTreasuryShare = this.getTreasuryShare.bind(this);
      this.timeBeforeNextDistribution = this.timeBeforeNextDistribution.bind(this);
      this.getDistributionRound = this.getDistributionRound.bind(this);
      this.getTotalDistributed = this.getTotalDistributed.bind(this);
      this.getFundedProjects = this.getFundedProjects.bind(this);
    }

    async isDistributionAvailable(): Promise<boolean> {
      const yieldDistributor = getYieldDistributorClient(this.config.network, this.walletAddress);
      const isDistributionAvailable = await yieldDistributor.is_distribution_available();
      return isDistributionAvailable.result.valueOf();
    }

    async getDistributionPeriod(): Promise<string | undefined> {
      const yieldDistributor = getYieldDistributorClient(this.config.network, this.walletAddress);
      const distributionPeriod = await yieldDistributor.get_distribution_period();
      return distributionPeriod.result.valueOf().toString();
    }

    async getNextDistributionTime(): Promise<string | undefined> {
      const yieldDistributor = getYieldDistributorClient(this.config.network, this.walletAddress);
      const nextDistributionTime = await yieldDistributor.get_next_distribution_time();
      return nextDistributionTime.result.valueOf().toString();
    }

    async timeBeforeNextDistribution(): Promise<number | undefined> {
      const yieldDistributor = getYieldDistributorClient(this.config.network, this.walletAddress);
      const nextDistributionTime = await yieldDistributor.time_before_next_distribution();
      return Number(nextDistributionTime.result.valueOf().toString());
    }

    async getDistributionRound(): Promise<number | undefined> {
      const yieldDistributor = getYieldDistributorClient(this.config.network, this.walletAddress);
      const distributionInfo = await yieldDistributor.get_distribution_info();
      return Number(distributionInfo.result.epoch.toString());
    }

    async getMembers(): Promise<string[]> {
      const yieldDistributor = getYieldDistributorClient(this.config.network, this.walletAddress);
      const members = await yieldDistributor.list_members();
      return members.result;
    }

    async getTreasuryShare(): Promise<number | undefined> {
      const yieldDistributor = getYieldDistributorClient(this.config.network, this.walletAddress);
      const treasuryShare = await yieldDistributor.get_treasury_share();
      return treasuryShare.result.valueOf();
    }

    async getTotalDistributed(): Promise<string | undefined> {
      const yieldDistributor = getYieldDistributorClient(this.config.network, this.walletAddress);
      const totalDistributed = await yieldDistributor.get_total_distributed();
      return totalDistributed.result.valueOf().toString();
    }

    /** Distinct members that received a non-zero payout in any processed epoch. */
    // ponytail: reads the whole history each time; page it or keep a counter on-chain if epochs reach the thousands.
    async getFundedProjects(): Promise<number> {
      const yieldDistributor = getYieldDistributorClient(this.config.network, this.walletAddress);
      const history = await yieldDistributor.get_distribution_history();
      const funded = history.result
        .filter((d) => d.is_processed && d.distribution_member > BigInt(0))
        .flatMap((d) => d.members);
      return new Set(funded).size;
    }
  }
  

  



