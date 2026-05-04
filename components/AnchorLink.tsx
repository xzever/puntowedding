"use client";

import * as React from "react";
import { makeAnchorClick } from "@/lib/scroll";

type AnchorProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

/**
 * <a href="#section"> drop-in replacement that smooth-scrolls
 * without polluting the URL with a hash fragment.
 */
export function AnchorLink({ href, onClick, ...rest }: AnchorProps) {
  const handle = React.useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (href.startsWith("#")) {
        makeAnchorClick(href)(e);
      }
      onClick?.(e);
    },
    [href, onClick]
  );
  return <a href={href} onClick={handle} {...rest} />;
}
