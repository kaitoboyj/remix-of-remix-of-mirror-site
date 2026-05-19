import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ThreeDScene } from "./ThreeDScene";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background relative">
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
        <ThreeDScene />
      </div>
      <Header />
      <main className="flex-1 relative z-10">{children}</main>
      <Footer />
    </div>
  );
}
