"use client";

import * as React from "react";
import { TopBar } from "./TopBar";
import { MTopBar, MBottomBar } from "./MobileBars";

export interface SiteShellProps {
  children: React.ReactNode;
  transparentHeader?: boolean;
  noFooter?: boolean;
}

/**
 * Sayfa kilitli (100dvh, akmaz). Üstte şeffaf overlay header — scroll'da gizlenir.
 * Altta sabit (fixed) nav bar — her sayfada her ekranda görünür.
 */
export function SiteShell({ children }: SiteShellProps) {
  const mainRef = React.useRef<HTMLElement>(null);
  const [hideHeader, setHideHeader] = React.useState(false);

  React.useEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    let lastY = 0;
    const onScroll = () => {
      const y = main.scrollTop;
      if (y < 24) setHideHeader(false);
      else if (y > lastY + 8) setHideHeader(true);
      else if (y < lastY - 8) setHideHeader(false);
      lastY = y;
    };
    main.addEventListener("scroll", onScroll, { passive: true });
    return () => main.removeEventListener("scroll", onScroll);
  }, []);

  const headerStyle: React.CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    transform: hideHeader ? "translateY(-100%)" : "translateY(0)",
    transition: "transform .35s cubic-bezier(.4,0,.2,1)",
    willChange: "transform",
  };

  return (
    <div
      className="pw"
      style={{
        background: "var(--paper)",
        width: "100%",
        height: "100dvh",
        minHeight: "100vh",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* DESKTOP TOP — şeffaf overlay */}
      <div className="pw-desktop-only" style={headerStyle}>
        <TopBar transparent overlay />
      </div>

      {/* MOBILE TOP — şeffaf overlay */}
      <div className="pw-mobile-only" style={headerStyle}>
        <MTopBar transparent overlay />
      </div>

      {/* MAIN — viewport'u doldurur, sadece bu scroll eder */}
      <main
        ref={mainRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflowY: "auto",
          overflowX: "hidden",
          paddingBottom: "calc(96px + env(safe-area-inset-bottom))",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {children}
      </main>

      {/* BOTTOM BAR — fixed, her sayfada her ekranda görünür */}
      <div
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 200,
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        <MBottomBar />
      </div>
    </div>
  );
}
