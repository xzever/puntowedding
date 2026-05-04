/**
 * Smooth scroll to a section by href ("#sectionId") WITHOUT updating
 * the URL hash. Browser history stays clean — no "back" navigation
 * traps, no #section fragments in the address bar.
 */
export function scrollToHref(href: string) {
  if (typeof document === "undefined") return;
  const id = href.startsWith("#") ? href.slice(1) : href;
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * Returns an onClick handler that prevents default anchor navigation
 * and scrolls programmatically. Use on <a href="#foo"> elements.
 */
export function makeAnchorClick(href: string) {
  return (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToHref(href);
  };
}
