import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpg";
import { motion, useScroll, useTransform } from "framer-motion";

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
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(11, 10, 20, 0)", "rgba(11, 10, 20, 0.8)"]
  );
  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ["blur(0px)", "blur(12px)"]
  );

  return (
    <motion.header 
      style={{ backgroundColor, backdropBlur }}
      className="sticky top-0 z-50 border-b border-border/20"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent-pink rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              <img src={logo} alt="OVT OpenVerse logo" className="relative h-10 w-10 rounded-lg object-cover btn-glow" />
            </div>
            <span className="font-display text-lg font-semibold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">OVT OpenVerse</span>
          </Link>
        </motion.div>

        <nav className="hidden lg:flex items-center gap-7 text-sm text-muted-foreground">
          {nav.map((n, i) => (
            <motion.div
              key={n.label}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {n.href ? (
                <a href={n.href} target="_blank" rel="noreferrer" className="hover:text-primary-glow transition-colors relative group">
                  {n.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-glow transition-all group-hover:w-full"></span>
                </a>
              ) : (
                <Link to={n.to as "/"} hash={n.hash} className="hover:text-primary-glow transition-colors relative group">
                  {n.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-glow transition-all group-hover:w-full"></span>
                </Link>
              )}
            </motion.div>
          ))}
        </nav>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex items-center gap-4"
        >
          <a href="https://pegswap.xyz/ovt" target="_blank" rel="noreferrer" className="hidden md:inline-flex items-center rounded-lg bg-gradient-to-r from-primary via-accent-pink to-primary-glow px-6 py-2.5 text-sm font-bold text-primary-foreground btn-glow shine-btn hover:scale-105 transition-all">
            Claim OVT
          </a>

          <button onClick={() => setOpen(!open)} className="lg:hidden rounded-md p-2 hover:bg-muted text-foreground">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </motion.div>
      </div>

      {open && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden border-t border-border/20 bg-background/95 backdrop-blur-xl px-5 py-6 space-y-4"
        >
          {nav.map((n) =>
            n.href ? (
              <a key={n.label} href={n.href} target="_blank" rel="noreferrer" className="block text-base font-medium text-muted-foreground hover:text-primary-glow">
                {n.label}
              </a>
            ) : (
              <Link key={n.label} to={n.to as "/"} hash={n.hash} onClick={() => setOpen(false)} className="block text-base font-medium text-muted-foreground hover:text-primary-glow">
                {n.label}
              </Link>
            )
          )}
          <a href="https://pegswap.xyz/ovt" target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="block text-center w-full mt-4 rounded-lg bg-gradient-to-r from-primary via-accent-pink to-primary-glow px-5 py-3 text-sm font-bold text-primary-foreground btn-glow">
            Claim OVT
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
