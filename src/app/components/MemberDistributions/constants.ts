import { MemberInfo } from "./types";

/** Display names for known member treasuries; the member list itself comes from the distributor. */
export const MEMBER_INFO: Omit<MemberInfo, "shareOfYield" | "percentageOfYield">[] = [
    {
        name: "Phoenix DeFi Hub",
        description: "The bext DEX on Stellar built with Soroban",
        treasury: "GAPRPZYCIV3QPMCTWSRDNY64EJMZNCJFUCTJHQDQNW6RJ66TEVEH5UDU",
        website: "https://www.phoenix-hub.io/"
    }
]
