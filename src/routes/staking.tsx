import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { FramedCard, SectionTag } from "@/components/site/Framed";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/staking")({
  head: () => ({
    meta: [
      { title: "Staking — Earn rewards by staking $OVT | OpenVerse" },
      { name: "description", content: "Stake $OVT to support the OpenVerse protocol and earn rewards. Estimated 100% APR." },
    ],
  }),
  component: StakingPage,
});

function StakingPage() {
  return (
    <SiteShell>
      <section className="bg-radial-hero">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:py-24 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <h1 className="font-display text-4xl lg:text-6xl text-gradient leading-[1.05]">
              Earn Rewards<br />By Staking $OVT
            </h1>
            <div className="mt-10 grid grid-cols-2 gap-5">
              <FramedCard className="p-7 text-center">
                <p className="font-display text-4xl lg:text-5xl text-primary-glow">100%</p>
                <p className="mt-2 text-sm text-primary-glow/80">Estimated APR</p>
              </FramedCard>
              <FramedCard className="p-7 text-center">
                <p className="font-display text-4xl lg:text-5xl">228.57M</p>
                <p className="mt-2 text-sm text-muted-foreground">Total $OVT Staked</p>
              </FramedCard>
            </div>
          </div>

          <FramedCard className="p-8">
            <SectionTag>OpenVerse Staking</SectionTag>
            <p className="mt-5 text-sm text-muted-foreground text-center max-w-md mx-auto">
              Staking rewards are now claimable according to the{" "}
              <a href="/docs/OVT_TOKENOMICS.pdf" target="_blank" rel="noreferrer" className="text-primary-glow underline">vesting schedule.</a>{" "}
              Your staked principal is already unlocked and can be withdrawn from the{" "}
              <a href="/claim" className="text-primary-glow underline">Allocation page</a>, along with the rest of your $OVT balance.
            </p>
            <a href="https://pegswap.xyz/ovt" target="_blank" rel="noreferrer" className="mt-7 block text-center w-full rounded-lg bg-gradient-to-r from-primary to-primary-glow py-3.5 text-sm font-medium text-primary-foreground btn-glow">
              Claim
            </a>
          </FramedCard>
        </div>
      </section>

      <Calculator />
      <Leaderboard />
    </SiteShell>
  );
}

function Calculator() {
  const [amount, setAmount] = useState("1000");
  const [days, setDays] = useState(180);
  const earnings = useMemo(() => {
    const a = parseFloat(amount) || 0;
    return ((a * 1.0 * days) / 365).toFixed(2);
  }, [amount, days]);

  const months = ["AUG","SEP","OCT","NOV","DEC","JAN","FEB","MAR","APR","MAY","JUN"];
  const years = ["2024","2024","2024","2024","2024","2025","2025","2025","2025","2025","2025"];
  const heights = [115, 100, 92, 85, 78, 70, 60, 52, 45, 38, 30];

  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <SectionTag>Staking Calculator</SectionTag>
      <h2 className="mt-4 font-display text-3xl lg:text-5xl text-gradient">Estimate your rewards</h2>

      <FramedCard className="mt-10 p-6 lg:p-8 grid gap-8 lg:grid-cols-2">
        <div>
          <div className="text-center">
            <SectionTag>OpenVerse Staking</SectionTag>
            <p className="mt-3 text-sm text-muted-foreground">
              Staking $OVT helps to secure protocol in exchange for protocol incentives.
            </p>
          </div>
          <div className="mt-6">
            <label className="text-sm text-muted-foreground">Enter Staking $OVT Amount</label>
            <input value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-2 w-full rounded-md bg-surface-2 border border-border px-4 py-3 font-display text-lg focus:border-primary outline-none" />
          </div>
          <div className="mt-6">
            <label className="text-sm text-muted-foreground">Select the staking period</label>
            <input type="range" min={1} max={365} value={days} onChange={(e) => setDays(parseInt(e.target.value))} className="mt-3 w-full accent-[oklch(0.62_0.26_295)]" />
            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
              <span>1d</span><span className="text-primary-glow">{days}d</span><span>1yr</span>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-border p-4">
              <p className="text-xs text-muted-foreground">You Receive</p>
              <p className="mt-1 font-display text-xl text-primary-glow">{earnings}</p>
              <p className="text-xs text-muted-foreground">{days}d Earnings</p>
            </div>
            <div className="rounded-lg border border-border p-4">
              <p className="text-xs text-muted-foreground">Total Staked</p>
              <p className="mt-1 font-display text-xl">{amount || "0"}</p>
              <p className="text-xs text-muted-foreground">$OVT</p>
            </div>
          </div>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
            <span className="h-1.5 w-1.5 rounded-sm bg-primary" /> Total Staked
          </div>
          <div className="relative h-72 grid grid-cols-11 items-end gap-1.5 px-2">
            {heights.map((h, i) => (
              <div key={i} className="relative h-full flex items-end">
                <div className={`w-full rounded-sm ${i === 0 ? "bg-gradient-to-t from-primary to-primary-glow" : "bg-surface-2 border border-border"}`} style={{ height: `${h}%` }} />
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-11 text-[10px] text-muted-foreground text-center">
            {months.map((m, i) => (
              <div key={i}>
                <div>{m}</div>
                <div className="opacity-60">{years[i]}</div>
              </div>
            ))}
          </div>
        </div>
      </FramedCard>
    </section>
  );
}

function Leaderboard() {
  const rows = [
    { i: 1, addr: "3mK5C3...DsqK", amt: "17M OVT", per: "1 year", earn: "20M $OVT" },
    { i: 2, addr: "FXKo7A...HGpi", amt: "10M OVT", per: "1 year", earn: "14M $OVT" },
    { i: 3, addr: "BDV71d...WJGi", amt: "9M OVT", per: "1 year", earn: "13M $OVT" },
    { i: 4, addr: "0x1a98...1a34", amt: "5M OVT", per: "1 year", earn: "8M $OVT" },
    { i: 5, addr: "7oeFXe...rW7C", amt: "3M OVT", per: "1 year", earn: "5M $OVT" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <h2 className="font-display text-3xl lg:text-5xl text-gradient">Staking LeaderBoard</h2>
      <FramedCard className="mt-8 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted-foreground border-b border-border">
              <th className="p-5">#</th>
              <th className="p-5">Address</th>
              <th className="p-5">Staking Amount</th>
              <th className="p-5">Period of Staking</th>
              <th className="p-5">Total Earning</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.i} className="border-b border-border/40 last:border-0">
                <td className="p-5 text-primary-glow font-display">{r.i}</td>
                <td className="p-5 font-mono text-xs">{r.addr}</td>
                <td className="p-5">{r.amt}</td>
                <td className="p-5 text-muted-foreground">{r.per}</td>
                <td className="p-5 text-primary-glow">{r.earn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </FramedCard>
    </section>
  );
}
