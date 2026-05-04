"use client";

import * as React from "react";
import Link from "next/link";
import { Img } from "./Img";

export interface HighlightItem {
  /** Reel id (1-7) — /hikayeler#reel-{id} hedefi */
  reelId: string;
  l: string;
  img: string;
}

const DEFAULT_HIGHLIGHTS: HighlightItem[] = [
  { reelId: "1", l: "ELİF & MERT",   img: "story1"   },
  { reelId: "2", l: "DANTEL",        img: "detail1"  },
  { reelId: "3", l: "İKİNCİ GÜN",    img: "bride6"   },
  { reelId: "4", l: "PROVA",         img: "atelier2" },
  { reelId: "5", l: "ZEYNEP",        img: "bride8"   },
  { reelId: "6", l: "NIGHT VOWS",    img: "bride4"   },
  { reelId: "7", l: "ATÖLYE",        img: "atelier1" },
];

export interface HighlightsProps {
  items?: HighlightItem[];
  transparent?: boolean;
}

export function Highlights({ items = DEFAULT_HIGHLIGHTS, transparent = false }: HighlightsProps) {
  return (
    <div
      className="pw-ig-highlights"
      style={{
        background: transparent ? "transparent" : "var(--paper)",
        padding: "16px 20px 20px",
      }}
    >
      {items.map((h) => (
        <Link
          key={h.reelId}
          href={`/hikayeler#reel-${h.reelId}`}
          className="pw-ig-highlight"
        >
          <div className="pw-ig-highlight-ring">
            <div className="pw-ig-highlight-img">
              <Img seed={h.img} w={120} h={120} />
            </div>
          </div>
          <span className="pw-ig-highlight-label">{h.l}</span>
        </Link>
      ))}
    </div>
  );
}
