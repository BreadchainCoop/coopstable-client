import {Spec, AssembledTransaction, Client as ContractClient, ClientOptions as ContractClientOptions, MethodOptions, ExternalExecutableRef} from '@stellar/stellar-sdk/contract';
import {Address} from '@stellar/stellar-sdk';

export interface Client {
  upgrade(args: { new_wasm_hash: Uint8Array }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  burn_cusd(args: { from: string | Address; amount: bigint }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  set_admin(args: { new_admin: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  issue_cusd(args: { to: string | Address; amount: bigint }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  get_cusd_id(options?: MethodOptions): Promise<AssembledTransaction<string>>;
  set_cusd_id(args: { new_cusd_id: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  set_cusd_issuer(args: { new_issuer: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  cusd_total_supply(options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  set_yield_controller(args: { new_controller: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
}

export class Client extends ContractClient {
  constructor(public readonly options: ContractClientOptions) {
    super(
      new Spec(["AAAAAgAAAAAAAAAAAAAAB0RhdGFLZXkAAAAABgAAAAAAAAAAAAAABU93bmVyAAAAAAAAAAAAAAAAAAAFQWRtaW4AAAAAAAAAAAAAAAAAAAdNYW5hZ2VyAAAAAAAAAAAAAAAABEN1c2QAAAAAAAAAAAAAAA9ZaWVsZENvbnRyb2xsZXIAAAAAAAAAAAAAAAAKQ3VzZFN1cHBseQAA", "AAAABAAAAK1FcnJvciBjb2RlcyBmb3IgdGhlIGN1c2RfbWFuYWdlciBjb250cmFjdC4gQ29tbW9uIGVycm9ycyBhcmUgY29kZXMgdGhhdCBtYXRjaCB1cCB3aXRoIHRoZSBidWlsdC1pbgpDVVNETWFuYWdlckVycm9yIGVycm9yIHJlcG9ydGluZy4gQ1VTRE1hbmFnZXIgc3BlY2lmaWMgZXJyb3JzIHN0YXJ0IGF0IDEwMAAAAAAAAAAAAAAQQ1VTRE1hbmFnZXJFcnJvcgAAAAYAAAAAAAAADUludGVybmFsRXJyb3IAAAAAAAABAAAAAAAAABdBbHJlYWR5SW5pdGlhbGl6ZWRFcnJvcgAAAAADAAAAAAAAABFVbmF1dGhvcml6ZWRFcnJvcgAAAAAAAAQAAAAAAAAAE05lZ2F0aXZlQW1vdW50RXJyb3IAAAAACAAAAAAAAAAMQmFsYW5jZUVycm9yAAAACgAAAAAAAAANT3ZlcmZsb3dFcnJvcgAAAAAAAAw=", "AAAAAAAAAAAAAAAHdXBncmFkZQAAAAABAAAAAAAAAA1uZXdfd2FzbV9oYXNoAAAAAAAD7gAAACAAAAAA", "AAAAAAAAAAAAAAAJYnVybl9jdXNkAAAAAAAAAgAAAAAAAAAEZnJvbQAAABMAAAAAAAAABmFtb3VudAAAAAAACwAAAAA=", "AAAAAAAAAAAAAAAJc2V0X2FkbWluAAAAAAAAAQAAAAAAAAAJbmV3X2FkbWluAAAAAAAAEwAAAAA=", "AAAAAAAAAAAAAAAKaXNzdWVfY3VzZAAAAAAAAgAAAAAAAAACdG8AAAAAABMAAAAAAAAABmFtb3VudAAAAAAACwAAAAA=", "AAAAAAAAAAAAAAALZ2V0X2N1c2RfaWQAAAAAAAAAAAEAAAAT", "AAAAAAAAAAAAAAALc2V0X2N1c2RfaWQAAAAAAQAAAAAAAAALbmV3X2N1c2RfaWQAAAAAEwAAAAA=", "AAAAAAAAAAAAAAANX19jb25zdHJ1Y3RvcgAAAAAAAAMAAAAAAAAAB2N1c2RfaWQAAAAAEwAAAAAAAAAFb3duZXIAAAAAAAATAAAAAAAAAAVhZG1pbgAAAAAAABMAAAAA", "AAAAAAAAAAAAAAAPc2V0X2N1c2RfaXNzdWVyAAAAAAEAAAAAAAAACm5ld19pc3N1ZXIAAAAAABMAAAAA", "AAAAAAAAAAAAAAARY3VzZF90b3RhbF9zdXBwbHkAAAAAAAAAAAAAAQAAAAs=", "AAAAAAAAAAAAAAAUc2V0X3lpZWxkX2NvbnRyb2xsZXIAAAABAAAAAAAAAA5uZXdfY29udHJvbGxlcgAAAAAAEwAAAAA="]),
      options
    );
  }

   static deploy<T = Client>(args: { cusd_id: string | Address; owner: string | Address; admin: string | Address }, options: MethodOptions & Omit<ContractClientOptions, 'contractId'> & { salt?: Uint8Array; address?: string; } & ({ wasmHash: Uint8Array | string; format?: "hex" | "base64"; externalRef?: never; } | { externalRef: ExternalExecutableRef; wasmHash?: never; format?: never; })): Promise<AssembledTransaction<T>> {
    return ContractClient.deploy(args, options);
  }
  public readonly fromJson = {
    upgrade : this.txFromJson<void>,  burn_cusd : this.txFromJson<void>,  set_admin : this.txFromJson<void>,  issue_cusd : this.txFromJson<void>,  get_cusd_id : this.txFromJson<string>,  set_cusd_id : this.txFromJson<void>,  set_cusd_issuer : this.txFromJson<void>,  cusd_total_supply : this.txFromJson<bigint>,  set_yield_controller : this.txFromJson<void>
  };

  /** @deprecated Use fromJson instead. */
  public readonly fromJSON = this.fromJson;

}