'use client';
import { ReactNode } from "react";
import { cn, pageWrapClasses, truncateAddress } from "@/app/utils";
import { FormattedCUSD } from "@/app/components/FormattedCUSD";
import { DistributionProgressBar } from "./components/DistributionProgressBar";
import { MEMBER_INFO } from "./constants";
import { MemberInfoCard } from "./components/MemberInfoCard";
import { DEFAULT_NETWORK, Network } from "@/app/config";
import { useGetMembers, useYieldData } from "@/app/context/ContractContext/hooks";
import { SUBMIT_PROJECT_URL } from "@/app/components/Account/components/SubmitProjectLink";

function MemberDistributions() {
    const { data: members } = useGetMembers();
    const { memberYieldPercentage, cohortYield } = useYieldData();
    return (
        <section className={cn(pageWrapClasses, 'space-y-6 y-2')}>
            <DistributionProgressBar />
            {members && (
                <MemberList
                    members={members}
                    network={DEFAULT_NETWORK}
                    percentageOfYield={Number.parseFloat((memberYieldPercentage ?? 0).toString()).toFixed(2)}
                    shareOfYield={<FormattedCUSD stroops={cohortYield} />}
                />
            )}
        </section>
    );
}

/** One card per on-chain member; names come from MEMBER_INFO when the treasury is known. */
export function MemberList({ members, network, percentageOfYield, shareOfYield }: Readonly<{
    members: string[];
    network: Network;
    percentageOfYield: string;
    shareOfYield: ReactNode;
}>) {
    if (members.length === 0) return <NoMembers />;
    return (
        <div className="flex flex-col gap-3">
            {members.map((treasury) => {
                const known = MEMBER_INFO.find((m) => m.treasury === treasury);
                const member = { name: truncateAddress(treasury), description: "", ...known, treasury, percentageOfYield, shareOfYield };
                return <MemberInfoCard key={treasury} member={member} network={network} />;
            })}
        </div>
    );
}

function NoMembers() {
    return (
        <div className="bg-theme-grey-1 border-1 border-theme-grey-7 p-8 flex flex-col items-center gap-3 text-center">
            <h2 className="font-extrabold text-2xl text-theme-grey-8 font-theme-3 italic">No projects registered yet</h2>
            <p className="text-[16px] text-theme-grey-6 font-theme-1 max-w-xl">
                Yield keeps accruing. Once projects join the cohort, each receives an equal share of it every distribution.
            </p>
            <a
                href={SUBMIT_PROJECT_URL}
                target="_blank"
                className="mt-2 font-theme-2 px-6 py-3 text-[20px] text-theme-black bg-theme-grey-3 font-bold uppercase"
            >Submit Project</a>
        </div>
    );
}

export default MemberDistributions;
