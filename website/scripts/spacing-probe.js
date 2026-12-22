// Run through `capture-pages.mjs --eval-file=scripts/spacing-probe.js`: finds independent boxes that nearly touch or overlap by accident.
// A "box" is something with its own surface (card, notice, button, table, code line, device frame, capture). Two boxes closer than MIN px (but
// not nested, and not parts of one control group such as the tab pills, the carousel controls or the collage) are reported.
(() => {
  const MIN = 8;
  const SEL = ".card, .note, .btn, .dl-win, .dl-chip, .dl-btn, .code-line, .table-wrap, .web-row, .verify, .callout, .device, .faq details, .badge, .eco-row, .strip, .link-card";
  const SKIP = ".site-header, .tour-tabs, .mv-tabs, .collage, .car-ui, .pills, .footer-grid, .eco-list, .state, .theme-switcher, [data-joined], [data-allow-overlap], .tab-row, .faq, .rel-row, .release-gallery, .cat-nav";
  const vis = (e) => { if (e.closest("details:not([open])") && !e.matches("summary")) return false; const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 20 && r.height > 20 && cs.visibility !== "hidden" && cs.display !== "none" && +cs.opacity > 0 && !e.closest("[hidden]"); };
  const boxes = [...document.querySelectorAll(SEL)].filter((e) => vis(e) && !e.closest(SKIP) && !(e.matches(".badge") ));
  const rects = boxes.map((e) => ({ e, r: e.getBoundingClientRect() }));
  const out = [];
  const name = (e) => e.tagName.toLowerCase() + "." + String(e.className).split(" ").filter(Boolean).slice(0, 2).join(".") + ":" + (e.textContent || "").trim().replace(/\s+/g, " ").slice(0, 22);
  for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
    const a = rects[i], b = rects[j];
    if (a.e.contains(b.e) || b.e.contains(a.e)) continue;
    const ox = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
    const oy = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    // gap along one axis while overlapping on the other; negative on both = real overlap
    const gapX = -ox, gapY = -oy;
    if (ox > 4 && gapY < MIN && gapY > -MIN * 20 && oy > -MIN) { if (gapY < MIN) out.push([Math.round(gapY), name(a.e), name(b.e)]); }
    else if (oy > 4 && gapX < MIN && ox > -MIN) out.push([Math.round(gapX), name(a.e), name(b.e)]);
  }
  return out.filter(([g]) => g < MIN).slice(0, 12);
})()
