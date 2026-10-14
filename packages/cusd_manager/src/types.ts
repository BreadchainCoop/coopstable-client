

    /**
 * Union: DataKey
 */
 export type DataKey =
  { tag: "Owner"; values: void } |
  { tag: "Admin"; values: void } |
  { tag: "Manager"; values: void } |
  { tag: "Cusd"; values: void } |
  { tag: "YieldController"; values: void } |
  { tag: "CusdSupply"; values: void };

/**
 * Error codes for the cusd_manager contract. Common errors are codes that match up with the built-in
 * CUSDManagerError error reporting. CUSDManager specific errors start at 100
 */
export const CUSDManagerError = {
  1 : { message: "InternalError" },
  3 : { message: "AlreadyInitializedError" },
  4 : { message: "UnauthorizedError" },
  8 : { message: "NegativeAmountError" },
  10 : { message: "BalanceError" },
  12 : { message: "OverflowError" }
}
    
    