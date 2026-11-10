import { MemberInfo } from "./types";

/** Display names for known member treasuries; the member list itself comes from the distributor. */
export const MEMBER_INFO: Omit<MemberInfo, "shareOfYield" | "percentageOfYield">[] = [
    {
        name: "AYNI Skate Project",
        description: "A community-driven initiative in Bolivia using skateboarding as a tool for social transformation",
        treasury: "GB3CBOD6SB556HEQ2LSG6LMIICYMRDN7ALAIOCAJDXO3Z433SNBUCQDT",
        website: "https://www.ayniskateproject.org/"
    },
    {
        name: "All In For Sport",
        description: "A coordi-nation for grassroots projects using sport for social change",
        treasury: "GDWQX5FSQXOAX23ISBUKJRA4ZRWA4OEEWZFEWQY6OEBQDZZ6PXMDY5PZ",
        website: "https://allinforsport.org/"
    }
]
