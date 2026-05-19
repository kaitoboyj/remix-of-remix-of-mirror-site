import { Link } from "@tanstack/react-router";
import { Send } from "lucide-react";
import logo from "@/assets/logo.jpg";

const TG = "https://t.me/OpenVerseannouncement";

export function Footer() {
  return (
    <footer className="relative border-t border-border/40 mt-24 overflow-hidden">
      <div className="orb animate-blob" style={{ width: 400, height: 400, left: -100, top: -100, background: "var(--primary)" }} />
      <div className="orb animate-blob" style={{ width: 350, height: 350, right: -80, bottom: -80, background: "var(--accent-cyan)", animationDelay: "4s" }} />
      <div className="relative mx-auto max-w-7xl px-5 py-16 grid gap-12 lg:grid-cols-3">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <img src={logo} alt="OVT OpenVerse logo" className="h-10 w-10 rounded-lg object-cover" />
            <span className="font-display text-lg font-semibold">OVT OpenVerse</span>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">
            Native multi-chain composability from day one. The invisible glue across all of DeFi.
          </p>
          <div className="mt-6 flex gap-3">
            <a href={TG} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm hover:border-primary hover:text-primary-glow transition-colors">
              <Send className="h-4 w-4" /> Telegram
            </a>
          </div>
        </div>

        <div className="text-sm">
          <p className="font-display text-foreground mb-3">Get in touch</p>
          <p className="text-muted-foreground">
            Join the official OpenVerse community for announcements, support, and presale info.
          </p>
          <a href={TG} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-primary via-accent-pink to-primary-glow px-5 py-2.5 text-sm font-medium text-primary-foreground shine-btn">
            <Send className="h-4 w-4" /> @OpenVerseannouncement
          </a>
        </div>

        <div className="text-sm">
          <p className="font-display text-foreground mb-3">Resources</p>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/staking" className="hover:text-foreground">Staking</Link></li>
            <li><Link to="/claim" className="hover:text-foreground">Claim</Link></li>
            <li><a href="/docs/OVT_TOKENOMICS.pdf" target="_blank" rel="noreferrer" className="hover:text-foreground">Tokenomics PDF</a></li>
            <li><a href="/docs/OVT_ROADMAP.pdf" target="_blank" rel="noreferrer" className="hover:text-foreground">Roadmap PDF</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/40 py-6 text-center text-xs text-muted-foreground">
        © 2026 OpenVerse Protocol. All rights reserved.
      </div>
    </footer>
  );
}
