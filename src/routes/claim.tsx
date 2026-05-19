import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { FramedCard, SectionTag } from "@/components/site/Framed";
import { useState } from "react";

export const Route = createFileRoute("/claim")({
  head: () => ({
    meta: [
      { title: "Claim $OVT — Allocation Status | OpenVerse" },
      { name: "description", content: "View your $OVT allocation and claim available tokens." },
    ],
  }),
  component: ClaimPage,
});

function ClaimPage() {
  const [chain, setChain] = useState<string>("");
  return (
    <SiteShell>
      <section className="bg-radial-hero">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:py-24 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <h1 className="font-display text-4xl lg:text-6xl text-gradient leading-[1.05]">Allocation Status</h1>
            <FramedCard className="mt-8 p-7 text-center">
              <p className="text-sm text-muted-foreground">Total Tokens $OVT</p>
              <p className="mt-3 font-display text-4xl text-primary-glow">- $OVT</p>
            </FramedCard>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <FramedCard className="p-6 text-center">
                <p className="text-sm text-muted-foreground">Purchase</p>
                <p className="mt-2 font-display text-2xl">- $OVT</p>
              </FramedCard>
              <FramedCard className="p-6 text-center">
                <p className="text-sm text-muted-foreground">Earned through Referrals</p>
                <p className="mt-2 font-display text-2xl">- $OVT</p>
              </FramedCard>
            </div>
            <FramedCard className="mt-5 p-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground max-w-xs">
                All your staked tokens and rewards are managed on the Staking page
              </p>
              <Link to="/staking" className="rounded-lg border border-border px-5 py-2.5 text-sm hover:border-primary hover:text-primary transition">
                View Staking
              </Link>
            </FramedCard>
          </div>

          <FramedCard className="p-8">
            <SectionTag>Claim your $OVT</SectionTag>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-border p-5 text-center">
                <p className="text-xs text-muted-foreground">Available for claiming</p>
                <p className="mt-2 font-display text-2xl">- $OVT</p>
              </div>
              <div className="rounded-lg border border-border p-5 text-center">
                <p className="text-xs text-muted-foreground">Locked under Vesting</p>
                <p className="mt-2 font-display text-2xl">- $OVT</p>
              </div>
            </div>
            <div className="mt-4 rounded-lg border border-border p-5 flex items-center justify-between">
              <p className="text-xs text-muted-foreground">Already Claimed</p>
              <p className="font-display text-xl">- $OVT</p>
            </div>
            <a href="https://pegswap.xyz/ovt" target="_blank" rel="noreferrer" className="mt-7 block w-full rounded-lg bg-gradient-to-r from-primary to-primary-glow py-3.5 text-center text-sm font-medium text-primary-foreground btn-glow">
              Claim Now
            </a>
          </FramedCard>
        </div>
      </section>
    </SiteShell>
  );
}
