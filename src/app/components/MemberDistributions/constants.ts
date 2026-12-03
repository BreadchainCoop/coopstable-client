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
        name: "Hoops Sagrado",
        description: "A youth leadership program in Washington D.C. and Guatemala using basketball to connect cultures",
        treasury: "GBFIOP2JLGZURM7TUFX5QOC7OACO3ZD473QRJBEJ3JR2X7SJ3O5IHQYB",
        website: "https://hoopssagrado.org/"
    }
]
