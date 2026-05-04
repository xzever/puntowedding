import * as React from "react";

export interface TileProps {
  label?: string;
  ratio?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export function Tile({ label, ratio = "3/4", children, style }: TileProps) {
  return (
    <div
      className="pw-slot"
      style={{
        aspectRatio: ratio,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
    >
      {children || (
        <span className="pw-tag" style={{ color: "var(--muted)" }}>{label}</span>
      )}
    </div>
  );
}
