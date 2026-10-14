import {Address} from '@stellar/stellar-sdk';

    /**
 * Union: DataKey
 */
 export type DataKey =
  { tag: "Owner"; values: void } |
  { tag: "Admin"; values: void } |
  { tag: "CUSDManager"; values: void } |
  { tag: "AdapterRegistry"; values: void } |
  { tag: "YieldDistributor"; values: void } |
  /**
   * Pending harvest for a specific protocol/asset pair
   */
  { tag: "PendingHarvest"; values: readonly [string, string] };

/**
 * State of a pending harvest operation
 */
export enum HarvestState {
  /**
   * No pending harvest
   */
  None = 0,
  /**
   * Yield has been harvested (withdrawn from protocol)
   */
  Harvested = 1,
  /**
   * Yield has been recompounded (re-deposited to protocol)
   */
  Recompounded = 2
}

/**
 * Pending harvest data stored between multi-stage operations
 */
export interface PendingHarvest {
  amount: bigint;
  asset: string;
  protocol: string;
  state: HarvestState;
}

/**
 * Error codes for the cusd_manager contract. Common errors are codes that match up with the built-in
 * LendingYieldControllerError error reporting. CUSDManager specific errors start at 100
 */
export const LendingYieldControllerError = {
  1 : { message: "InternalError" },
  3 : { message: "AlreadyInitializedError" },
  4 : { message: "UnauthorizedError" },
  8 : { message: "NegativeAmountError" },
  10 : { message: "BalanceError" },
  12 : { message: "OverflowError" },
  1000 : { message: "UnsupportedAsset" },
  1001 : { message: "YieldUnavailable" },
  /**
   * No pending harvest exists for this protocol/asset
   */
  1002 : { message: "NoPendingHarvest" },
  /**
   * A harvest is already in progress for this protocol/asset
   */
  1003 : { message: "HarvestAlreadyInProgress" },
  /**
   * Invalid harvest state for this operation
   */
  1004 : { message: "InvalidHarvestState" },
  /**
   * No yield available to harvest
   */
  1005 : { message: "NoYieldToHarvest" }
}

/**
 * Union: SupportedAdapter
 */
 export type SupportedAdapter =
  { tag: "BlendCapital"; values: void } |
  { tag: "Custom"; values: readonly [string] };

/**
 * Union: SupportedYieldType
 */
 export type SupportedYieldType =
  { tag: "Lending"; values: void } |
  { tag: "Liquidity"; values: void } |
  { tag: "Custom"; values: readonly [string] };
    
    