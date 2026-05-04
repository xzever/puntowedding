import * as React from "react";
import { SiteShell } from "@/components/SiteShell";
import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/Highlights";

export default function HomePage() {
  return (
    <SiteShell transparentHeader noFooter>
      {/* Story highlights — sadece mobile'da, topbar altı (desktop'ta topbar içinde) */}
      <div
        className="pw-mobile-only"
        style={{
          position: "absolute",
          top: 70,
          left: 0,
          right: 0,
          zIndex: 50,
        }}
      >
        <Highlights transparent />
      </div>

      <Hero />
    </SiteShell>
  );
}
