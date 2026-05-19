import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpg";

const TG = "https://t.me/OpenVerseannouncement";

const nav = [
  { label: "About OpenVerse", to: "/", hash: "about" },
  { label: "Tokenomics", to: "/", hash: "tokenomics" },
  { label: "How To Buy", to: "/", hash: "how-to-buy" },
  { label: "Roadmap", to: "/", hash: "roadmap" },
  { label: "Claim", to: "/claim" as const },
  { label: "Staking", to: "/staking" as const },
  { label: "Contact", href: TG },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img src={logo} alt="OVT OpenVerse logo" className="h-10 w-10 rounded-lg object-cover btn-glow" />
          <span className="font-display text-lg font-semibold tracking-wide">OVT OpenVerse</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm text-muted-foreground">
          {nav.map((n) =>
            n.href ? (
              <a key={n.label} href={n.href} target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">
                {n.label}
              </a>
            ) : (
              <Link key={n.label} to={n.to as "/"} hash={n.hash} className="hover:text-foreground transition-colors">
                {n.label}
              </Link>
            )
          )}
        </nav>

        <a href="https://pegswap.xyz/ovt" target="_blank" rel="noreferrer" className="hidden md:inline-flex items-center rounded-lg bg-gradient-to-r from-primary via-accent-pink to-primary-glow px-5 py-2.5 text-sm font-medium text-primary-foreground btn-glow shine-btn hover:opacity-95 transition-all">
          Claim
        </a>

        <button onClick={() => setOpen(!open)} className="lg:hidden rounded-md p-2 hover:bg-muted">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background/95 px-5 py-4 space-y-3 animate-fade-up">
          {nav.map((n) =>
            n.href ? (
              <a key={n.label} href={n.href} target="_blank" rel="noreferrer" className="block text-sm text-muted-foreground hover:text-foreground">
                {n.label}
              </a>
            ) : (
              <Link key={n.label} to={n.to as "/"} hash={n.hash} onClick={() => setOpen(false)} className="block text-sm text-muted-foreground hover:text-foreground">
                {n.label}
              </Link>
            )
          )}
          <a href="https://pegswap.xyz/ovt" target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="block text-center w-full mt-2 rounded-lg bg-gradient-to-r from-primary via-accent-pink to-primary-glow px-5 py-2.5 text-sm font-medium text-primary-foreground">
            Claim
          </a>
        </div>
      )}
    </header>
  );
}
