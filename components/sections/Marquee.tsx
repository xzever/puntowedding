import * as React from "react";

export function Marquee() {
  return (
    <div
      style={{
        borderTop: "1px solid var(--ink)",
        borderBottom: "1px solid var(--ink)",
        marginTop: 48,
        padding: "14px 0",
        overflow: "hidden",
        whiteSpace: "nowrap",
      }}
    >
      <div
        className="pw-mono"
        style={{
          fontSize: 14,
          letterSpacing: ".2em",
          display: "flex",
          gap: 48,
          justifyContent: "space-around",
        }}
      >
        <span>★ EL İŞİ DANTEL</span>
        <span>★ DOĞAL İPEK</span>
        <span>★ ÖLÇÜYE ÖZEL</span>
        <span>★ PROVA · İSTANBUL</span>
        <span>★ DÜNYA ÇAPINDA SEVKİYAT</span>
        <span>★ EL İŞİ DANTEL</span>
      </div>
    </div>
  );
}
