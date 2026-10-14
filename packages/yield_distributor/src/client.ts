import {Distribution} from './types';
import {Spec, AssembledTransaction, Client as ContractClient, ClientOptions as ContractClientOptions, MethodOptions, ExternalExecutableRef} from '@stellar/stellar-sdk/contract';
import {Address} from '@stellar/stellar-sdk';

export interface Client {
  upgrade(args: { new_wasm_hash: Uint8Array }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  set_admin(args: { new_admin: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  add_member(args: { member: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  get_treasury(options?: MethodOptions): Promise<AssembledTransaction<string>>;
  list_members(options?: MethodOptions): Promise<AssembledTransaction<Array<string>>>;
  set_treasury(args: { treasury: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  advance_epoch(options?: MethodOptions): Promise<AssembledTransaction<void>>;
  remove_member(args: { member: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  distribute_yield(args: { token: string | Address; amount: bigint }, options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  get_current_epoch(options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  get_treasury_share(options?: MethodOptions): Promise<AssembledTransaction<number>>;
  set_treasury_share(args: { share_bps: number }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  get_yield_controller(options?: MethodOptions): Promise<AssembledTransaction<string>>;
  set_yield_controller(args: { yield_controller: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  get_distribution_info(options?: MethodOptions): Promise<AssembledTransaction<Distribution>>;
  get_total_distributed(options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  get_distribution_period(options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  set_distribution_period(args: { period: bigint }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  get_distribution_history(options?: MethodOptions): Promise<AssembledTransaction<Array<Distribution>>>;
  is_distribution_available(options?: MethodOptions): Promise<AssembledTransaction<boolean>>;
  get_next_distribution_time(options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  time_before_next_distribution(options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
}

export class Client extends ContractClient {
  constructor(public readonly options: ContractClientOptions) {
    super(
      new Spec(["AAAAAQAAAAAAAAAAAAAABk1lbWJlcgAAAAAAAwAAAAAAAAAGYWN0aXZlAAAAAAABAAAAAAAAAAdhZGRyZXNzAAAAABMAAAAAAAAACWpvaW5lZF9hdAAAAAAAAAY=", "AAAAAgAAAAAAAAAAAAAAB0RhdGFLZXkAAAAADAAAAAAAAAAAAAAABUFkbWluAAAAAAAAAAAAAAAAAAAFT3duZXIAAAAAAAAAAAAAAAAAAA9ZaWVsZENvbnRyb2xsZXIAAAAAAAAAAAAAAAAIVHJlYXN1cnkAAAABAAAAAAAAAAZNZW1iZXIAAAAAAAEAAAATAAAAAAAAAAAAAAAHTWVtYmVycwAAAAAAAAAAAAAAAA1EaXN0cmlidXRpb25zAAAAAAAAAQAAAAAAAAAMRGlzdHJpYnV0aW9uAAAAAQAAAAYAAAAAAAAAAAAAABJEaXN0cmlidXRpb25Db25maWcAAAAAAAEAAAAAAAAABUVwb2NoAAAAAAAAAQAAAAYAAAABAAAAAAAAABNFcG9jaFN0YXJ0VGltZXN0YW1wAAAAAAEAAAAGAAAAAAAAAAAAAAAQVG90YWxEaXN0cmlidXRlZA==", "AAAAAQAAAAAAAAAAAAAADERpc3RyaWJ1dGlvbgAAAAgAAAAAAAAAGmRpc3RyaWJ1dGlvbl9lbmRfdGltZXN0YW1wAAAAAAAGAAAAAAAAABNkaXN0cmlidXRpb25fbWVtYmVyAAAAAAsAAAAAAAAAHGRpc3RyaWJ1dGlvbl9zdGFydF90aW1lc3RhbXAAAAAGAAAAAAAAABJkaXN0cmlidXRpb25fdG90YWwAAAAAAAsAAAAAAAAAFWRpc3RyaWJ1dGlvbl90cmVhc3VyeQAAAAAAAAsAAAAAAAAABWVwb2NoAAAAAAAABgAAAAAAAAAMaXNfcHJvY2Vzc2VkAAAAAQAAAAAAAAAHbWVtYmVycwAAAAPqAAAAEw==", "AAAAAQAAAAAAAAAAAAAAEkRpc3RyaWJ1dGlvbkNvbmZpZwAAAAAAAgAAAAAAAAATZGlzdHJpYnV0aW9uX3BlcmlvZAAAAAAGAAAAAAAAABJ0cmVhc3VyeV9zaGFyZV9icHMAAAAAAAQ=", "AAAABAAAALdFcnJvciBjb2RlcyBmb3IgdGhlIGN1c2RfbWFuYWdlciBjb250cmFjdC4gQ29tbW9uIGVycm9ycyBhcmUgY29kZXMgdGhhdCBtYXRjaCB1cCB3aXRoIHRoZSBidWlsdC1pbgpZaWVsZERpc3RyaWJ1dG9yRXJyb3IgZXJyb3IgcmVwb3J0aW5nLiBZaWVsZERpc3RyaWJ1dG9yIHNwZWNpZmljIGVycm9ycyBzdGFydCBhdCA0MDAAAAAAAAAAABVZaWVsZERpc3RyaWJ1dG9yRXJyb3IAAAAAAAAIAAAAAAAAAA1JbnRlcm5hbEVycm9yAAAAAAAAAQAAAAAAAAAXQWxyZWFkeUluaXRpYWxpemVkRXJyb3IAAAAAAwAAAAAAAAARVW5hdXRob3JpemVkRXJyb3IAAAAAAAAEAAAAAAAAABNOZWdhdGl2ZUFtb3VudEVycm9yAAAAAAgAAAAAAAAADEJhbGFuY2VFcnJvcgAAAAoAAAAAAAAADU92ZXJmbG93RXJyb3IAAAAAAAAMAAAAAAAAABNNZW1iZXJBbHJlYWR5RXhpc3RzAAAABLAAAAAAAAAAEk1lbWJlckRvZXNOb3RFeGlzdAAAAAAEsQ==", "AAAAAAAAAAAAAAAHdXBncmFkZQAAAAABAAAAAAAAAA1uZXdfd2FzbV9oYXNoAAAAAAAD7gAAACAAAAAA", "AAAAAAAAAAAAAAAJc2V0X2FkbWluAAAAAAAAAQAAAAAAAAAJbmV3X2FkbWluAAAAAAAAEwAAAAA=", "AAAAAAAAAAAAAAAKYWRkX21lbWJlcgAAAAAAAQAAAAAAAAAGbWVtYmVyAAAAAAATAAAAAA==", "AAAAAAAAAAAAAAAMZ2V0X3RyZWFzdXJ5AAAAAAAAAAEAAAAT", "AAAAAAAAAAAAAAAMbGlzdF9tZW1iZXJzAAAAAAAAAAEAAAPqAAAAEw==", "AAAAAAAAAAAAAAAMc2V0X3RyZWFzdXJ5AAAAAQAAAAAAAAAIdHJlYXN1cnkAAAATAAAAAA==", "AAAAAAAAAAAAAAANX19jb25zdHJ1Y3RvcgAAAAAAAAYAAAAAAAAACHRyZWFzdXJ5AAAAEwAAAAAAAAASdHJlYXN1cnlfc2hhcmVfYnBzAAAAAAAEAAAAAAAAABB5aWVsZF9jb250cm9sbGVyAAAAEwAAAAAAAAATZGlzdHJpYnV0aW9uX3BlcmlvZAAAAAAGAAAAAAAAAAVvd25lcgAAAAAAABMAAAAAAAAABWFkbWluAAAAAAAAEwAAAAA=", "AAAAAAAAAAAAAAANYWR2YW5jZV9lcG9jaAAAAAAAAAAAAAAA", "AAAAAAAAAAAAAAANcmVtb3ZlX21lbWJlcgAAAAAAAAEAAAAAAAAABm1lbWJlcgAAAAAAEwAAAAA=", "AAAAAAAAAAAAAAAQZGlzdHJpYnV0ZV95aWVsZAAAAAIAAAAAAAAABXRva2VuAAAAAAAAEwAAAAAAAAAGYW1vdW50AAAAAAALAAAAAQAAAAs=", "AAAAAAAAAAAAAAARZ2V0X2N1cnJlbnRfZXBvY2gAAAAAAAAAAAAAAQAAAAY=", "AAAAAAAAAAAAAAASZ2V0X3RyZWFzdXJ5X3NoYXJlAAAAAAAAAAAAAQAAAAQ=", "AAAAAAAAAAAAAAASc2V0X3RyZWFzdXJ5X3NoYXJlAAAAAAABAAAAAAAAAAlzaGFyZV9icHMAAAAAAAAEAAAAAA==", "AAAAAAAAAAAAAAAUZ2V0X3lpZWxkX2NvbnRyb2xsZXIAAAAAAAAAAQAAABM=", "AAAAAAAAAAAAAAAUc2V0X3lpZWxkX2NvbnRyb2xsZXIAAAABAAAAAAAAABB5aWVsZF9jb250cm9sbGVyAAAAEwAAAAA=", "AAAAAAAAAAAAAAAVZ2V0X2Rpc3RyaWJ1dGlvbl9pbmZvAAAAAAAAAAAAAAEAAAfQAAAADERpc3RyaWJ1dGlvbg==", "AAAAAAAAAAAAAAAVZ2V0X3RvdGFsX2Rpc3RyaWJ1dGVkAAAAAAAAAAAAAAEAAAAL", "AAAAAAAAAAAAAAAXZ2V0X2Rpc3RyaWJ1dGlvbl9wZXJpb2QAAAAAAAAAAAEAAAAG", "AAAAAAAAAAAAAAAXc2V0X2Rpc3RyaWJ1dGlvbl9wZXJpb2QAAAAAAQAAAAAAAAAGcGVyaW9kAAAAAAAGAAAAAA==", "AAAAAAAAAAAAAAAYZ2V0X2Rpc3RyaWJ1dGlvbl9oaXN0b3J5AAAAAAAAAAEAAAPqAAAH0AAAAAxEaXN0cmlidXRpb24=", "AAAAAAAAAAAAAAAZaXNfZGlzdHJpYnV0aW9uX2F2YWlsYWJsZQAAAAAAAAAAAAABAAAAAQ==", "AAAAAAAAAAAAAAAaZ2V0X25leHRfZGlzdHJpYnV0aW9uX3RpbWUAAAAAAAAAAAABAAAABg==", "AAAAAAAAAAAAAAAddGltZV9iZWZvcmVfbmV4dF9kaXN0cmlidXRpb24AAAAAAAAAAAAAAQAAAAY="]),
      options
    );
  }

   static deploy<T = Client>(args: { treasury: string | Address; treasury_share_bps: number; yield_controller: string | Address; distribution_period: bigint; owner: string | Address; admin: string | Address }, options: MethodOptions & Omit<ContractClientOptions, 'contractId'> & { salt?: Uint8Array; address?: string; } & ({ wasmHash: Uint8Array | string; format?: "hex" | "base64"; externalRef?: never; } | { externalRef: ExternalExecutableRef; wasmHash?: never; format?: never; })): Promise<AssembledTransaction<T>> {
    return ContractClient.deploy(args, options);
  }
  public readonly fromJson = {
    upgrade : this.txFromJson<void>,  set_admin : this.txFromJson<void>,  add_member : this.txFromJson<void>,  get_treasury : this.txFromJson<string>,  list_members : this.txFromJson<Array<string>>,  set_treasury : this.txFromJson<void>,  advance_epoch : this.txFromJson<void>,  remove_member : this.txFromJson<void>,  distribute_yield : this.txFromJson<bigint>,  get_current_epoch : this.txFromJson<bigint>,  get_treasury_share : this.txFromJson<number>,  set_treasury_share : this.txFromJson<void>,  get_yield_controller : this.txFromJson<string>,  set_yield_controller : this.txFromJson<void>,  get_distribution_info : this.txFromJson<Distribution>,  get_total_distributed : this.txFromJson<bigint>,  get_distribution_period : this.txFromJson<bigint>,  set_distribution_period : this.txFromJson<void>,  get_distribution_history : this.txFromJson<Array<Distribution>>,  is_distribution_available : this.txFromJson<boolean>,  get_next_distribution_time : this.txFromJson<bigint>,  time_before_next_distribution : this.txFromJson<bigint>
  };

  /** @deprecated Use fromJson instead. */
  public readonly fromJSON = this.fromJson;

}