import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { FramedCard, SectionTag } from "@/components/site/Framed";
import { ArrowRight, Check, ChevronDown, Code2, Cpu, Gauge, Layers, Network, Rocket, Send, Sparkles, Wallet } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { ThreeDScene } from "@/components/site/ThreeDScene";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OpenVerse — Native multi-chain DeFi powered by OVT" },
      { name: "description", content: "OpenVerse is the multi-chain virtual machine uniting Solana, Ethereum and BSC. Trade, stake and build with OVT — one codebase, every chain." },
      { property: "og:title", content: "OpenVerse — Native multi-chain DeFi powered by OVT" },
      { property: "og:description", content: "Multi-chain Virtual Machine. EVM compatibility. 10K+ TPS. Stake & claim OVT today." },
    ],
  }),
  component: HomePage,
});

const TG = "https://t.me/OpenVerseannouncement";
const TOKENOMICS_PDF = "/docs/OVT_TOKENOMICS.pdf";
const ROADMAP_PDF = "/docs/OVT_ROADMAP.pdf";

function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <Marquee />
      <FeaturedMedia />
      <WhatIs />
      <DesignedForDevs />
      <CompetitiveAdvantage />
      <HowToBuy />
      <Tokenomics />
      <UnlockCTA />
      <Whitepaper />
      <Roadmap />
      <FAQ />
    </SiteShell>
  );
}

function ShootingStarsOverlay() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-px w-[100px] bg-gradient-to-r from-transparent via-primary-glow to-transparent"
          initial={{ 
            top: `${Math.random() * 100}%`, 
            left: "-10%", 
            opacity: 0,
            rotate: -45,
            scale: 0
          }}
          animate={{ 
            left: "110%", 
            opacity: [0, 1, 1, 0],
            scale: [0, 1, 1, 0.5]
          }}
          transition={{ 
            duration: 1.5 + Math.random() * 2, 
            repeat: Infinity, 
            delay: i * 2,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-radial-hero">
      <ShootingStarsOverlay />
      <div className="absolute inset-0 grid-noise opacity-20 pointer-events-none" />
      
      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-24 lg:pt-24 lg:pb-32 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/60 backdrop-blur px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-primary-glow"
        >
          <Sparkles className="h-3.5 w-3.5" /> OVT Token Live · LFG
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 font-display text-4xl sm:text-5xl lg:text-8xl font-semibold leading-[1.05] tracking-tight max-w-5xl"
        >
          <span className="text-gradient-rainbow">OpenVerse</span> — One Codebase.
          <br /> Every Chain.
        </motion.h1>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_minmax(0,540px)] lg:items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <p className="text-base lg:text-xl text-muted-foreground max-w-md leading-relaxed">
              The Multi-Chain Virtual Machine uniting Solana, Ethereum and BSC. Native composability, 10K+ TPS, EVM familiarity — powered by <span className="text-foreground font-bold">$OVT</span>.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="https://pegswap.xyz/ovt" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary via-accent-pink to-primary-glow px-8 py-4 text-sm font-bold text-primary-foreground btn-glow shine-btn hover:scale-105 transition-all">
                Claim <ArrowRight className="h-4 w-4" />
              </a>
              <a href={TOKENOMICS_PDF} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2/60 px-8 py-4 text-sm font-medium hover:border-primary hover:bg-surface-3 transition">
                Whitepaper
              </a>
            </div>
            
            <div className="grid grid-cols-3 gap-8 max-w-md pt-8">
              {[
                { v: "8B", l: "Total Supply" },
                { v: "10K+", l: "TPS" },
                { v: "3+", l: "Chains" },
              ].map((s, i) => (
                <motion.div 
                  key={s.l} 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                  className="text-center"
                >
                  <p className="font-display text-3xl text-gradient-rainbow font-bold">{s.v}</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-2">{s.l}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative glow-ring rounded-[var(--radius-xl)]"
          >
            <FramedCard className="relative p-7 lg:p-10 overflow-hidden backdrop-blur-xl bg-surface/40">
              <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-gradient-to-br from-accent-pink to-primary opacity-40 blur-3xl animate-pulse-slow" />
              <div className="absolute -left-8 -bottom-8 h-40 w-40 rounded-full bg-gradient-to-br from-accent-cyan to-primary-glow opacity-40 blur-3xl animate-pulse-slow" />
              <div className="relative text-center">
                <p className="font-display text-xl lg:text-2xl font-bold">TGE Complete – $OVT</p>
                <p className="font-display text-xl lg:text-2xl text-gradient-rainbow font-bold mt-1">Now Live on exchanges</p>
                <p className="mt-6 text-base text-muted-foreground max-w-sm mx-auto">
                  The Token Generation Event was a massive success. Start trading <span className="text-foreground font-bold">$OVT</span> on leading platforms.
                </p>
              </div>
              <div className="mt-8 space-y-4 relative">
                <ExchangeRow name="MEXC Global" href="https://www.mexc.com/" />
                <ExchangeRow name="Raydium" href="https://raydium.io/" />
              </div>
              <a href="https://pegswap.xyz/ovt" target="_blank" rel="noreferrer" className="mt-8 block w-full rounded-lg bg-gradient-to-r from-primary via-accent-pink to-primary-glow px-6 py-4 text-center text-sm font-bold text-primary-foreground btn-glow shine-btn hover:scale-[1.02] transition-all">
                Claim Now
              </a>
            </FramedCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ExchangeRow({ name, href }: { name: string; href: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="flex items-center justify-center rounded-lg border border-border bg-surface/60 py-4 hover:border-primary hover:bg-surface-2 transition hover-lift">
      <span className="font-display text-base tracking-wider">{name}</span>
    </a>
  );
}

function Marquee() {
  const items = ["LFG", "WAGMI", "1000X LOADING", "GM SER", "TO THE MOON", "NGMI IF YOU MISS THIS", "ONE CODEBASE · EVERY CHAIN", "OVT · OPENVERSE"];
  const repeat = [...items, ...items, ...items];
  return (
    <div className="border-y border-border/40 bg-surface/40 py-4">
      <div className="marquee">
        <div className="marquee-track font-display text-sm uppercase tracking-[0.3em] text-muted-foreground">
          {repeat.map((it, i) => (
            <span key={i} className="flex items-center gap-3">
              <Sparkles className="h-3.5 w-3.5 text-primary-glow" /> {it}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function FeaturedMedia() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mx-auto max-w-7xl px-5 py-16"
    >
      <FramedCard className="p-8 lg:p-12 hover-lift">
        <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:items-center">
          <Link to="/staking" className="group">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="surface-card p-6 lg:p-8 max-w-xs hover:border-primary/40 transition"
            >
              <h3 className="font-display text-2xl text-gradient-rainbow">Staking</h3>
              <p className="mt-3 text-sm text-muted-foreground">
                $OVT holders contribute their tokens to secure the protocol and earn yields, while retaining full ownership.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm text-primary-glow group-hover:gap-3 transition-all">
                Go Staking <ArrowRight className="h-4 w-4" />
              </span>
            </motion.div>
          </Link>
          <div className="lg:pl-10">
            <SectionTag>Built different</SectionTag>
            <h3 className="mt-4 font-display text-2xl lg:text-3xl text-gradient max-w-2xl">
              OpenVerse is bringing native multi-chain composability to DeFi
            </h3>
            <p className="mt-4 text-muted-foreground max-w-2xl">
              No more bridges. No more fragmented liquidity. The OpenVerse MVM delivers EVM familiarity with parallel-execution speed across Solana, Ethereum and BSC.
            </p>
          </div>
        </div>
      </FramedCard>
    </motion.section>
  );
}

function WhatIs() {
  return (
    <motion.section 
      id="about" 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="mx-auto max-w-7xl px-5 py-16"
    >
      <SectionTag>What is OpenVerse?</SectionTag>
      <h2 className="mt-4 font-display text-3xl lg:text-5xl text-gradient max-w-4xl">
        Your gateway to a fully composable multi-chain environment
      </h2>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <p className="text-muted-foreground leading-relaxed text-lg">
          OpenVerse unlocks the potential for Solidity-, Vyper- and Rust-based dApps to harness the advantages of native multi-chain execution. The Multi-Chain Virtual Machine (MVM) brings together the strongest features of leading L1s in a single, developer-friendly runtime.
        </p>
        <p className="text-muted-foreground leading-relaxed text-lg">
          At the heart of OpenVerse is parallel transaction execution combined with full Ethereum RPC parity — capable of processing thousands of transactions per second at negligible cost. Build once, deploy everywhere.
        </p>
      </div>
    </motion.section>
  );
}

function DesignedForDevs() {
  const items = [
    { icon: Code2, title: "Familiar languages", desc: "Solidity, Vyper, Rust" },
    { icon: Network, title: "Ethereum RPC", desc: "Full API compatibility" },
    { icon: Cpu, title: "Parallel execution", desc: "of transactions" },
    { icon: Gauge, title: "High transaction speed", desc: "10,000+ tps" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <SectionTag>Designed for developers</SectionTag>
      <h2 className="mt-4 font-display text-3xl lg:text-5xl text-gradient max-w-4xl">
        An innovative breakthrough for scaling multi-chain dApps
      </h2>
      <p className="mt-5 text-muted-foreground max-w-3xl">
        OpenVerse MVM is architected as a multi-threaded runtime, uniquely designed to process transactions in parallel across all available cores while remaining fully EVM-compatible.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <FramedCard key={it.title} className="p-6 hover-lift animate-fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
            <it.icon className="h-7 w-7 text-primary-glow" />
            <p className="mt-4 font-display text-lg">{it.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{it.desc}</p>
          </FramedCard>
        ))}
      </div>
    </section>
  );
}

function CompetitiveAdvantage() {
  const cols = ["Ethereum L2s", "Solana", "Sei Network", "OpenVerse"];
  const rows = [
    { label: "Native multi-chain (no bridges)", values: [false, false, false, true] },
    { label: "EVM familiarity", values: [true, false, false, true] },
    { label: "TPS", values: ["~2,000", "1,500", "5,000", "10,000+"] },
    { label: "Transaction Fee", values: ["$0.10", ">$0.01", ">$0.01", ">$0.01"] },
    { label: "Live infrastructure", values: [true, true, true, true] },
  ];
  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <SectionTag>Why OVT Wins</SectionTag>
      <h2 className="mt-4 font-display text-3xl lg:text-5xl text-gradient">Compare the field</h2>
      <FramedCard className="mt-10 overflow-x-auto hover-lift">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-5 font-display font-medium text-muted-foreground"></th>
              {cols.map((c, i) => (
                <th key={c} className={`p-5 text-center font-display font-medium ${i === 3 ? "text-gradient-rainbow" : "text-foreground"}`}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={r.label} className={ri !== rows.length - 1 ? "border-b border-border/60" : ""}>
                <td className="p-5 text-muted-foreground">{r.label}</td>
                {r.values.map((v, i) => (
                  <td key={i} className={`p-5 text-center ${i === 3 ? "text-primary-glow font-medium" : ""}`}>
                    {typeof v === "boolean" ? (
                      v ? <Check className="inline h-5 w-5 text-primary-glow" /> : <span className="text-muted-foreground">—</span>
                    ) : v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </FramedCard>
    </section>
  );
}

function HowToBuy() {
  const steps = [
    { title: "Create a Wallet", desc: "Download Phantom or your preferred Solana wallet. Add SOL to your balance to cover transaction fees." },
    { title: "Connect to DEX", desc: "Head over to MEXC or Raydium and connect your wallet to the platform." },
    { title: "Swap for $OVT", desc: "Enter the amount of SOL you'd like to swap for $OVT. Confirm the transaction in your wallet." },
    { title: "Stake & Earn", desc: "Bring your $OVT to the OpenVerse Staking dashboard to start earning 100% APR rewards." },
  ];
  return (
    <motion.section 
      id="how-to-buy" 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="mx-auto max-w-7xl px-5 py-16"
    >
      <SectionTag>Step-by-step guide</SectionTag>
      <h2 className="mt-4 font-display text-3xl lg:text-5xl text-gradient">How to buy $OVT</h2>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <FramedCard className="h-full p-6 hover-lift">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-2 font-display text-lg text-primary-glow border border-border">
                {i + 1}
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </FramedCard>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

function Tokenomics() {
  const stats = [
    { label: "Token Name", value: "OpenVerse" },
    { label: "Ticker", value: "$OVT" },
    { label: "Total Supply", value: "8,000,000,000" },
    { label: "Initial APR", value: "100%" },
  ];
  return (
    <motion.section 
      id="tokenomics" 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="mx-auto max-w-7xl px-5 py-16"
    >
      <FramedCard className="relative overflow-hidden p-8 lg:p-16">
        <div className="absolute inset-0 bg-radial-hero opacity-20" />
        <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionTag>The Engine</SectionTag>
            <h2 className="mt-4 font-display text-3xl lg:text-5xl text-gradient">Tokenomics</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              $OVT is the native utility token of the OpenVerse protocol. It's used for securing the network through staking, participating in governance, and as the primary medium for cross-chain value transfer within the MVM.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.label}</p>
                  <p className="mt-1 font-display text-xl text-primary-glow">{s.value}</p>
                </div>
              ))}
            </div>
            <a href={TOKENOMICS_PDF} target="_blank" rel="noreferrer" className="mt-10 inline-flex items-center gap-2 rounded-lg bg-surface-2 border border-border px-6 py-3 text-sm font-medium hover:border-primary transition">
              Download Tokenomics PDF <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="relative aspect-square max-w-md mx-auto w-full flex items-center justify-center">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-primary/20 border-dashed" 
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-8 rounded-full border border-accent-pink/20 border-dashed" 
            />
            <div className="relative z-10 text-center p-10 rounded-full bg-surface/80 backdrop-blur-xl border border-border shadow-2xl btn-glow">
              <p className="font-display text-5xl lg:text-7xl text-gradient-rainbow font-black">OVT</p>
              <p className="mt-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">Protocol Token</p>
            </div>
          </div>
        </div>
      </FramedCard>
    </motion.section>
  );
}

function UnlockCTA() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <div className="relative glow-ring rounded-[var(--radius-xl)]">
        <FramedCard className="relative overflow-hidden p-10 lg:p-14 text-center">
          <div className="absolute -left-10 -top-10 h-60 w-60 rounded-full bg-gradient-to-br from-primary to-accent-pink opacity-30 blur-3xl animate-pulse-slow" />
          <div className="absolute -right-10 -bottom-10 h-60 w-60 rounded-full bg-gradient-to-br from-accent-cyan to-primary-glow opacity-30 blur-3xl animate-pulse-slow" />
          <h3 className="relative font-display text-2xl lg:text-4xl text-gradient-rainbow max-w-3xl mx-auto">
            Unlock exclusive benefits
          </h3>
          <p className="relative mt-4 text-muted-foreground max-w-2xl mx-auto">
            Seize this opportunity to be at the forefront of OpenVerse's growth and gain access to unique privileges.
          </p>
          <Link to="/claim" className="relative mt-8 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary via-accent-pink to-primary-glow px-7 py-3.5 text-sm font-medium text-primary-foreground btn-glow shine-btn">
            Get $OVT
          </Link>
        </FramedCard>
      </div>
    </section>
  );
}

function Whitepaper() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <FramedCard className="p-8 lg:p-12 hover-lift relative overflow-hidden">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gradient-to-br from-accent-cyan to-primary opacity-20 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionTag>Documentation</SectionTag>
            <h3 className="mt-4 font-display text-3xl lg:text-4xl text-gradient">Explore Whitepaper</h3>
            <p className="mt-4 text-muted-foreground max-w-xl">
              Details of OpenVerse functionality, tokenomics breakdown, and the full multi-chain roadmap. Read both documents to learn how OVT powers the next era of DeFi.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 lg:justify-end">
            <a
              href={TOKENOMICS_PDF}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary via-accent-pink to-primary-glow px-6 py-3.5 text-sm font-medium text-primary-foreground btn-glow shine-btn"
            >
              Read Tokenomics <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={ROADMAP_PDF}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface-2/60 px-6 py-3.5 text-sm font-medium hover:border-primary transition"
            >
              Read Roadmap <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </FramedCard>
    </section>
  );
}

function Roadmap() {
  const phases = [
    {
      period: "Phase 1 · In Progress", step: "Foundation", items: [
        "Multi-Chain Virtual Machine (MVM) architecture design",
        "EVM compatibility layer — Ethereum RPC parity",
        "Core developer tooling & SDK v0.1",
        "Smart contract language support (Solidity, Rust)",
        "Internal testnet launch & stress testing",
        "OVT token generation event (TGE)",
      ],
    },
    {
      period: "Phase 2 · Upcoming", step: "Testnet", items: [
        "Public testnet — open to developers & validators",
        "VRC10 token standard finalized",
        "Cross-chain messaging (Solana ↔ ETH ↔ BSC)",
        "Parallel transaction execution benchmarks",
        "Bug bounty program launch",
        "Developer grants — $2M allocated",
      ],
    },
    {
      period: "Phase 3 · Upcoming", step: "Mainnet", items: [
        "Mainnet v1.0 launch — battle-tested & audited",
        "VRC12 advanced token standard",
        "CEX listings & deep liquidity",
        "DEX pools — Uniswap, Raydium, PancakeSwap",
        "Native staking platform",
        "Security audit by Certik / Trail of Bits",
      ],
    },
    {
      period: "Phase 4 · Horizon", step: "Growth", items: [
        "100+ dApps deployed on OpenVerse MVM",
        "Governance v1 — OVT holders shape upgrades",
        "Institutional partnerships & TVL milestones",
        "Cross-chain yield aggregation products",
        "OpenVerse App Store — curated marketplace",
        "Ecosystem fund deployments",
      ],
    },
    {
      period: "Phase 5 · Vision", step: "Scale", items: [
        "OpenVerse 2.0 — next-gen parallel engine",
        "Mobile SDK for native dApp development",
        "AI-native smart contract tooling",
        "Decentralized sequencer network",
        "Interoperability with 10+ additional chains",
        "OpenVerse Foundation — fully community governed",
      ],
    },
  ];
  return (
    <section id="roadmap" className="mx-auto max-w-7xl px-5 py-16">
      <SectionTag>Explore our Roadmap</SectionTag>
      <h2 className="mt-4 font-display text-3xl lg:text-5xl text-gradient">The journey ahead</h2>
      <div className="mt-12 relative">
        <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary-glow/40 to-transparent" />
        <div className="space-y-10">
          {phases.map((p, i) => (
            <div key={p.period} className={`relative md:grid md:grid-cols-2 md:gap-12 ${i % 2 ? "" : "md:[&>*:first-child]:order-2"}`}>
              <div className="absolute left-[8px] md:left-1/2 -translate-x-1/2 mt-2 h-4 w-4 rounded-full bg-gradient-to-br from-primary via-accent-pink to-primary-glow btn-glow ring-4 ring-background" />
              <div className="pl-10 md:pl-0 md:text-right">
                <p className="text-xs uppercase tracking-[0.3em] text-primary-glow">{p.step}</p>
                <p className="mt-2 font-display text-2xl">{p.period}</p>
              </div>
              <FramedCard className="ml-10 md:ml-0 mt-3 md:mt-0 p-6 hover-lift">
                <ul className="space-y-2 text-sm">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-2"><Check className="h-4 w-4 text-primary-glow shrink-0 mt-0.5" />{it}</li>
                  ))}
                </ul>
              </FramedCard>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-10">
        <a href={ROADMAP_PDF} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2/60 px-6 py-3 text-sm font-medium hover:border-primary transition">
          View full roadmap PDF <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    { q: "How many $OVT tokens were sold during the presale, and at what price?", a: "Details about the presale allocation, raised amount, and tier pricing are available in our tokenomics PDF and on this page." },
    { q: "How does OpenVerse technology work?", a: "OpenVerse provides a Multi-Chain Virtual Machine (MVM) with full EVM compatibility, allowing Solidity, Vyper and Rust contracts to run across Solana, Ethereum and BSC with parallel execution." },
    { q: "What is the uniqueness of OpenVerse?", a: "It's the first protocol to deliver native multi-chain composability — no bridges required — combining Ethereum's developer ecosystem with Solana-class speed and low fees." },
    { q: "Why is OpenVerse good for dApps?", a: "Developers can deploy existing EVM dApps with minimal changes while gaining access to 10,000+ TPS, sub-cent fees, and unified liquidity across chains." },
    { q: "Where can I find the OpenVerse Whitepaper and technical documentation?", a: "Both the Tokenomics and Roadmap PDFs are linked from the Whitepaper section on this page." },
    { q: "How can I join the OpenVerse community?", a: "Join our official Telegram channel — the link is in the header, footer and contact section." },
    { q: "Where can I find the smart contract address?", a: "Verified contract addresses are published in our documentation and shared by the official Telegram announcements channel." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <SectionTag>FAQ</SectionTag>
      <h2 className="mt-4 font-display text-3xl lg:text-5xl text-gradient">Frequently Asked Questions</h2>
      <div className="mt-10 space-y-3">
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <FramedCard key={it.q} className="overflow-hidden hover-lift">
              <button onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center justify-between gap-4 p-5 text-left">
                <span className="font-display text-base lg:text-lg">{it.q}</span>
                <ChevronDown className={`h-5 w-5 text-primary-glow transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && <div className="px-5 pb-5 text-sm text-muted-foreground animate-fade-up">{it.a}</div>}
            </FramedCard>
          );
        })}
      </div>
    </section>
  );
}
