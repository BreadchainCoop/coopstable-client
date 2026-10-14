import {Address} from '@stellar/stellar-sdk';

    /**
 * Struct: Member
 */
export interface Member {
  active: boolean;
  address: string;
  joined_at: bigint;
}

/**
 * Union: DataKey
 */
 export type DataKey =
  { tag: "Admin"; values: void } |
  { tag: "Owner"; values: void } |
  { tag: "YieldController"; values: void } |
  { tag: "Treasury"; values: void } |
  { tag: "Member"; values: readonly [string] } |
  { tag: "Members"; values: void } |
  { tag: "Distributions"; values: void } |
  { tag: "Distribution"; values: readonly [bigint] } |
  { tag: "DistributionConfig"; values: void } |
  { tag: "Epoch"; values: readonly [bigint] } |
  { tag: "EpochStartTimestamp"; values: readonly [bigint] } |
  { tag: "TotalDistributed"; values: void };

/**
 * Struct: Distribution
 */
export interface Distribution {
  distribution_end_timestamp: bigint;
  distribution_member: bigint;
  distribution_start_timestamp: bigint;
  distribution_total: bigint;
  distribution_treasury: bigint;
  epoch: bigint;
  is_processed: boolean;
  members: Array<string>;
}

/**
 * Struct: DistributionConfig
 */
export interface DistributionConfig {
  distribution_period: bigint;
  treasury_share_bps: number;
}

/**
 * Error codes for the cusd_manager contract. Common errors are codes that match up with the built-in
 * YieldDistributorError error reporting. YieldDistributor specific errors start at 400
 */
export const YieldDistributorError = {
  1 : { message: "InternalError" },
  3 : { message: "AlreadyInitializedError" },
  4 : { message: "UnauthorizedError" },
  8 : { message: "NegativeAmountError" },
  10 : { message: "BalanceError" },
  12 : { message: "OverflowError" },
  1200 : { message: "MemberAlreadyExists" },
  1201 : { message: "MemberDoesNotExist" }
}
    
    