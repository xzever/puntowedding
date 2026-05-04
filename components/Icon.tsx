import * as React from "react";

export type IconName =
  | "search" | "globe" | "help" | "heart" | "user" | "bag" | "menu"
  | "home" | "dress" | "mail" | "book" | "bookmark"
  | "arrow-r" | "arrow-l" | "chev-d" | "play" | "plus" | "check"
  | "facebook" | "instagram" | "pinterest" | "youtube";

export interface IconProps {
  k: IconName;
  s?: number;
  color?: string;
}

export function Icon({ k, s = 14, color = "currentColor" }: IconProps) {
  const sw = 1.4;
  const props = {
    width: s,
    height: s,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: sw,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (k) {
    case "search":
      return (<svg {...props}><circle cx="11" cy="11" r="6" /><line x1="20" y1="20" x2="15.5" y2="15.5" /></svg>);
    case "globe":
      return (<svg {...props}><circle cx="12" cy="12" r="9" /><line x1="3" y1="12" x2="21" y2="12" /><path d="M12 3 a13 13 0 0 1 0 18 a13 13 0 0 1 0 -18" /></svg>);
    case "help":
      return (<svg {...props}><circle cx="12" cy="12" r="9" /><path d="M9 9 a3 3 0 0 1 6 0 c0 2 -3 2 -3 4" /><circle cx="12" cy="17" r=".5" fill={color} /></svg>);
    case "heart":
      return (<svg {...props}><path d="M12 20 s -8 -5 -8 -11 a4.5 4.5 0 0 1 8 -2.5 a4.5 4.5 0 0 1 8 2.5 c0 6 -8 11 -8 11 z" /></svg>);
    case "user":
      return (<svg {...props}><circle cx="12" cy="8" r="4" /><path d="M4 21 c0 -5 4 -8 8 -8 s8 3 8 8" /></svg>);
    case "bag":
      return (<svg {...props}><path d="M5 8 h14 l-1 13 h-12 z" /><path d="M9 8 a3 3 0 0 1 6 0" /></svg>);
    case "menu":
      return (<svg {...props}><line x1="3" y1="7" x2="21" y2="7" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="17" x2="21" y2="17" /></svg>);
    case "home":
      return (<svg {...props}><path d="M4 11 l8 -7 l8 7 v9 h-5 v-6 h-6 v6 h-5 z" /></svg>);
    case "dress":
      return (<svg {...props}><path d="M9 3 l3 3 l3 -3" /><path d="M9 3 l-2 4 l2 2 l-3 11 h12 l-3 -11 l2 -2 l-2 -4" /></svg>);
    case "mail":
      return (<svg {...props}><rect x="3" y="6" width="18" height="13" /><path d="M3 7 l9 7 l9 -7" /></svg>);
    case "book":
      return (<svg {...props}><path d="M4 4 h7 a3 3 0 0 1 3 3 v14 a3 3 0 0 0 -3 -3 h-7 z" /><path d="M20 4 h-7 a3 3 0 0 0 -3 3 v14 a3 3 0 0 1 3 -3 h7 z" /></svg>);
    case "bookmark":
      return (<svg {...props}><path d="M6 3 h12 v18 l-6 -4 l-6 4 z" /></svg>);
    case "arrow-r":
      return (<svg {...props}><line x1="4" y1="12" x2="20" y2="12" /><path d="M14 6 l6 6 l-6 6" /></svg>);
    case "arrow-l":
      return (<svg {...props}><line x1="20" y1="12" x2="4" y2="12" /><path d="M10 6 l-6 6 l6 6" /></svg>);
    case "chev-d":
      return (<svg {...props}><path d="M6 9 l6 6 l6 -6" /></svg>);
    case "play":
      return (<svg {...props}><path d="M7 5 l12 7 l-12 7 z" /></svg>);
    case "plus":
      return (<svg {...props}><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>);
    case "check":
      return (<svg {...props}><path d="M5 12 l5 5 l9 -10" /></svg>);
    case "facebook":
      return (
        <svg {...props}>
          <path d="M14 7 h2.5 V4 h-2.5 a3.5 3.5 0 0 0 -3.5 3.5 V10 H8 v3 h2.5 v8 h3 v-8 h2.5 l.5 -3 h-3 V8 a1 1 0 0 1 1 -1 z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".7" fill={color} />
        </svg>
      );
    case "pinterest":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M11 8 c2 -1 5 0 5 3 c0 2.5 -2 4.5 -4 4 c-1 -.3 -1 -1 -1 -1 l-1 5" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...props}>
          <rect x="2.5" y="6" width="19" height="12" rx="3" />
          <path d="M10 9.5 l5 2.5 l-5 2.5 z" fill={color} stroke="none" />
        </svg>
      );
    default:
      return null;
  }
}
