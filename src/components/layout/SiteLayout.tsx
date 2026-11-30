"use client";

import { MotionConfig } from "framer-motion";
import { Toaster } from "react-hot-toast";
import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { ConnectDrawerProvider } from "@/context/ConnectDrawerContext";

interface SiteLayoutProps {
  children: React.ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <ConnectDrawerProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen overflow-x-hidden bg-background">
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <div className="bg-blueprint fixed inset-0 z-0" aria-hidden="true" />
          <Navbar />
          <main
            id="main-content"
            className="relative z-10 flex-1 overflow-x-hidden"
          >
            {children}
          </main>
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "var(--surface)",
                color: "var(--foreground)",
                border: "1px solid var(--border)",
              },
            }}
          />
        </div>
      </MotionConfig>
    </ConnectDrawerProvider>
  );
}
